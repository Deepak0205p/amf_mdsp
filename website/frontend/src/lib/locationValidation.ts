import { countriesData, CountryData } from '@/data/countries';

export function getCountryByCode(code: string): CountryData | undefined {
  if (!code) return undefined;
  return countriesData.find((c) => c.code.toUpperCase() === code.toUpperCase());
}

/**
 * Validates postal / PIN / ZIP code strictly based on selected country.
 */
export function validatePostalCode(
  countryCode: string,
  postalCode: string
): { isValid: boolean; message: string } {
  const trimmed = (postalCode || '').trim();
  if (!trimmed) {
    return { isValid: false, message: 'Postal / ZIP code is required' };
  }

  const country = getCountryByCode(countryCode);
  if (!country) {
    // If no country or unlisted, generic alphanumeric 3-10 chars
    if (!/^[A-Za-z0-9\s\-]{3,10}$/.test(trimmed)) {
      return { isValid: false, message: 'Please enter a valid postal / ZIP code (3-10 characters)' };
    }
    return { isValid: true, message: '' };
  }

  const regex = new RegExp(country.postalRegex, 'i');
  if (!regex.test(trimmed)) {
    return {
      isValid: false,
      message: `Invalid postal / PIN code for ${country.name}. Format: ${country.postalHint}`,
    };
  }

  return { isValid: true, message: '' };
}

/**
 * Strips duplicate ISD prefix (+91, 91), leading zero, and non-digits
 * so the input contains only the local mobile number.
 */
export function cleanMobileInput(countryCode: string, input: string): string {
  let raw = (input || '').replace(/[^\d+]/g, '');
  const country = getCountryByCode(countryCode);

  if (country && country.code !== 'OTHER') {
    const isdDigits = country.isdCode.replace(/\D/g, ''); // e.g. "91"
    // If input starts with +<isd>, strip it
    if (raw.startsWith('+' + isdDigits)) {
      raw = raw.slice(('+' + isdDigits).length);
    } else if (raw.startsWith(isdDigits) && raw.length > country.mobileDigits) {
      // If starts with ISD digits without plus (e.g. 919826123456) and total length > mobileDigits
      raw = raw.slice(isdDigits.length);
    }

    // Strip leading 0 if user enters 0 before mobile (e.g. 09826123456)
    if (raw.startsWith('0') && raw.length > country.mobileDigits) {
      raw = raw.slice(1);
    }
  }

  return raw.replace(/\D/g, '');
}

/**
 * Validates mobile number:
 * 1. Rejects landline / telephone numbers (e.g. Indian numbers starting with 0-5).
 * 2. Rejects fake numbers: all identical digits (888888, 8888888888), sequences (1234567890), alternating (9898989898).
 * 3. Enforces exact country-specific mobile digit count and prefix regex.
 */
export function validateMobileNumber(
  countryCode: string,
  phoneInput: string
): { isValid: boolean; message: string; cleanNumber: string } {
  const raw = (phoneInput || '').trim();
  if (!raw) {
    return { isValid: false, message: 'Mobile number is required', cleanNumber: '' };
  }

  const country = getCountryByCode(countryCode);
  const cleanDigits = cleanMobileInput(countryCode, raw);

  if (!cleanDigits) {
    return { isValid: false, message: 'Please enter a valid mobile number', cleanNumber: '' };
  }

  // 1. Reject identical digits (e.g. "888888", "8888888888", "9999999999", "0000000000")
  if (/^(\d)\1+$/.test(cleanDigits)) {
    return {
      isValid: false,
      message: 'Repeated fake numbers (e.g. ' + cleanDigits.slice(0, 10) + ') are not allowed',
      cleanNumber: cleanDigits,
    };
  }

  // 2. Reject alternating 2-digit patterns (e.g. "9898989898", "9191919191", "1212121212")
  if (cleanDigits.length >= 8 && /^(\d{2})\1+$/.test(cleanDigits)) {
    return {
      isValid: false,
      message: 'Patterned test numbers are not allowed. Please enter a genuine mobile number',
      cleanNumber: cleanDigits,
    };
  }

  // 3. Reject sequential test sequences
  if (
    cleanDigits === '1234567890' ||
    cleanDigits === '0123456789' ||
    cleanDigits === '9876543210' ||
    cleanDigits === '0987654321' ||
    cleanDigits === '123456789' ||
    cleanDigits === '987654321'
  ) {
    return {
      isValid: false,
      message: 'Sequential test numbers are not allowed. Please enter your genuine mobile number',
      cleanNumber: cleanDigits,
    };
  }

  if (country && country.code !== 'OTHER') {
    // 4. Exact digit count check
    if (cleanDigits.length !== country.mobileDigits) {
      if (cleanDigits.length < country.mobileDigits) {
        return {
          isValid: false,
          message: `${country.name} mobile number must be ${country.mobileDigits} digits (entered ${cleanDigits.length}). ${country.mobileHint}`,
          cleanNumber: cleanDigits,
        };
      } else {
        return {
          isValid: false,
          message: `${country.name} mobile number must be exactly ${country.mobileDigits} digits (entered ${cleanDigits.length}).`,
          cleanNumber: cleanDigits,
        };
      }
    }

    // 5. Country-specific mobile regex check (mobile-only prefix, rejects landlines)
    const mobileRegex = new RegExp(country.mobileRegex);
    if (!mobileRegex.test(cleanDigits)) {
      if (country.code === 'IN') {
        if (/^[0-5]/.test(cleanDigits)) {
          return {
            isValid: false,
            message: 'Telephone / landline numbers are not allowed. Indian mobile numbers must start with 6, 7, 8, or 9.',
            cleanNumber: cleanDigits,
          };
        }
      } else if (country.code === 'GB') {
        if (!cleanDigits.startsWith('7')) {
          return {
            isValid: false,
            message: 'Telephone / landline numbers are not allowed. UK mobile numbers start with 7.',
            cleanNumber: cleanDigits,
          };
        }
      } else if (country.code === 'AU') {
        if (!cleanDigits.startsWith('4')) {
          return {
            isValid: false,
            message: 'Landlines not allowed. Australian mobile numbers start with 4.',
            cleanNumber: cleanDigits,
          };
        }
      }

      return {
        isValid: false,
        message: `Only mobile numbers are accepted. ${country.mobileHint}`,
        cleanNumber: cleanDigits,
      };
    }
  } else {
    // Generic international mobile check: between 7 and 15 digits
    if (cleanDigits.length < 7 || cleanDigits.length > 15) {
      return {
        isValid: false,
        message: 'Please enter a valid international mobile number (7 to 15 digits)',
        cleanNumber: cleanDigits,
      };
    }
  }

  return { isValid: true, message: '', cleanNumber: cleanDigits };
}
