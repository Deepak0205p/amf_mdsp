import { countriesData, CountryData } from '@/data/countries';
import {
  INDIA_POSTAL_DATA,
  US_STATE_POSTAL_MAP,
  CANADA_PROVINCE_POSTAL_MAP,
  AUSTRALIA_STATE_POSTAL_MAP,
} from '@/data/stateDistrictPostalData';

export function getCountryByCode(code: string): CountryData | undefined {
  if (!code) return undefined;
  return countriesData.find((c) => c.code.toUpperCase() === code.toUpperCase());
}

/**
 * Returns a list of districts for the given country and state.
 */
export function getDistrictsForState(countryCode: string, stateName: string): string[] {
  if (!countryCode || !stateName) return [];

  const cCode = countryCode.toUpperCase();
  if (cCode === 'IN') {
    const stateInfo = INDIA_POSTAL_DATA[stateName];
    if (stateInfo && stateInfo.districts) {
      return stateInfo.districts.map((d) => d.name);
    }
  }

  return [];
}

/**
 * Validates postal / PIN / ZIP code strictly:
 * 1. Country-wise format (6 digits for India, 5 for US, etc.)
 * 2. State-wise postal circle (e.g. MP PIN must start with 45-48, Delhi with 11)
 * 3. District-wise sorting circle (e.g. Jabalpur PIN must start with 482, Bhopal with 462)
 */
export function validatePostalCode(
  countryCode: string,
  stateName: string,
  districtName: string,
  postalCode: string
): { isValid: boolean; message: string } {
  const trimmed = (postalCode || '').trim();
  if (!trimmed) {
    return { isValid: false, message: 'Postal / ZIP code is required' };
  }

  const country = getCountryByCode(countryCode);
  if (!country) {
    if (!/^[A-Za-z0-9\s\-]{3,10}$/.test(trimmed)) {
      return { isValid: false, message: 'Please enter a valid postal / ZIP code (3-10 characters)' };
    }
    return { isValid: true, message: '' };
  }

  // ── Level 1: Country-level format verification ──
  const countryRegex = new RegExp(country.postalRegex, 'i');
  if (!countryRegex.test(trimmed)) {
    // If India with specific state/district context
    if (country.code === 'IN') {
      const cleanDistrict = districtName ? ` for ${districtName}` : '';
      const cleanState = stateName ? `, ${stateName}` : '';
      return {
        isValid: false,
        message: `Invalid PIN code${cleanDistrict}${cleanState}. Indian PIN codes must be exactly 6 digits (e.g. 482001).`,
      };
    }

    return {
      isValid: false,
      message: `Invalid postal / PIN code for ${country.name}. Format: ${country.postalHint}`,
    };
  }

  // ── Level 2: State-level postal circle verification ──
  const cCode = country.code.toUpperCase();

  if (cCode === 'IN' && stateName) {
    const stateInfo = INDIA_POSTAL_DATA[stateName];
    if (stateInfo && stateInfo.prefixes && stateInfo.prefixes.length > 0) {
      const pin2 = trimmed.slice(0, 2);
      const matchesState = stateInfo.prefixes.some((p) => p === pin2);
      if (!matchesState) {
        return {
          isValid: false,
          message: `PIN code ${trimmed} does not match ${stateName}. ${stateName} PIN codes start with ${stateInfo.prefixes.join(', ')}.`,
        };
      }
    }
  } else if (cCode === 'US' && stateName) {
    const validPrefixes = US_STATE_POSTAL_MAP[stateName];
    if (validPrefixes && validPrefixes.length > 0) {
      const zip2 = trimmed.slice(0, 2);
      const matchesUSState = validPrefixes.some((p) => p === zip2);
      if (!matchesUSState) {
        return {
          isValid: false,
          message: `ZIP code ${trimmed} does not match ${stateName}. ${stateName} ZIP codes start with ${validPrefixes.join(', ')}.`,
        };
      }
    }
  } else if (cCode === 'CA' && stateName) {
    const validLetters = CANADA_PROVINCE_POSTAL_MAP[stateName];
    if (validLetters && validLetters.length > 0) {
      const firstLetter = trimmed.charAt(0).toUpperCase();
      if (!validLetters.includes(firstLetter)) {
        return {
          isValid: false,
          message: `Postal code ${trimmed} does not match ${stateName}. ${stateName} postal codes start with ${validLetters.join(', ')}.`,
        };
      }
    }
  } else if (cCode === 'AU' && stateName) {
    const validDigits = AUSTRALIA_STATE_POSTAL_MAP[stateName];
    if (validDigits && validDigits.length > 0) {
      const firstDigit = trimmed.charAt(0);
      if (!validDigits.includes(firstDigit)) {
        return {
          isValid: false,
          message: `Postcode ${trimmed} does not match ${stateName}. ${stateName} postcodes start with ${validDigits.join(', ')}.`,
        };
      }
    }
  }

  // ── Level 3: District-level postal sorting code verification ──
  if (cCode === 'IN' && stateName && districtName) {
    const stateInfo = INDIA_POSTAL_DATA[stateName];
    if (stateInfo && stateInfo.districts) {
      // Find district (case-insensitive & handles partial names like "Jabalpur" or "Indore")
      const lowerDist = districtName.toLowerCase().trim();
      const districtInfo = stateInfo.districts.find(
        (d) =>
          d.name.toLowerCase() === lowerDist ||
          lowerDist.includes(d.name.toLowerCase()) ||
          d.name.toLowerCase().includes(lowerDist)
      );

      if (districtInfo && districtInfo.prefixes && districtInfo.prefixes.length > 0) {
        const pin3 = trimmed.slice(0, 3);
        const matchesDistrict = districtInfo.prefixes.some((p) => p === pin3);
        if (!matchesDistrict) {
          return {
            isValid: false,
            message: `PIN code ${trimmed} does not match ${districtInfo.name} district. ${districtInfo.name} PIN codes start with ${districtInfo.prefixes.join(' or ')} (e.g. ${districtInfo.prefixes[0]}001).`,
          };
        }
      }
    }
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
    if (raw.startsWith('+' + isdDigits)) {
      raw = raw.slice(('+' + isdDigits).length);
    } else if (raw.startsWith(isdDigits) && raw.length > country.mobileDigits) {
      raw = raw.slice(isdDigits.length);
    }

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
