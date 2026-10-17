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

export interface CountryFieldLabels {
  stateLabel: string;
  statePlaceholder: string;
  districtLabel: string;
  districtPlaceholder: string;
  postalLabel: string;
  postalPlaceholder: string;
  addressLabel: string;
  addressPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
}

/**
 * Returns localized field labels and placeholders based on selected country.
 */
export function getCountryFieldLabels(countryCode: string): CountryFieldLabels {
  const code = (countryCode || '').toUpperCase();

  switch (code) {
    case 'IN':
      return {
        stateLabel: 'State / Union Territory',
        statePlaceholder: 'Select State / Union Territory',
        districtLabel: 'District',
        districtPlaceholder: 'e.g. Jabalpur, Bhopal, South Delhi, Mumbai...',
        postalLabel: 'PIN Code (6 digits)',
        postalPlaceholder: 'e.g. 482001 (6-digit PIN)',
        addressLabel: 'Full Address (House, Street, Locality)',
        addressPlaceholder: 'Flat / House No., Building Name, Street / Road, Area / Colony, Landmark...',
        phoneLabel: 'Mobile Number (WhatsApp)',
        phonePlaceholder: 'e.g. 98XXXX XXXXX (10 digits starting with 6, 7, 8, 9)',
      };

    case 'US':
      return {
        stateLabel: 'State',
        statePlaceholder: 'Select State',
        districtLabel: 'County / City',
        districtPlaceholder: 'e.g. Los Angeles County, Manhattan, Cook County...',
        postalLabel: 'ZIP Code',
        postalPlaceholder: 'e.g. 90210 (5 digits) or 90210-1234',
        addressLabel: 'Street Address',
        addressPlaceholder: 'Street address, Apartment, Suite, Unit, Building, Floor...',
        phoneLabel: 'Direct Mobile Number',
        phonePlaceholder: 'e.g. 415 555 2671 (10-digit mobile)',
      };

    case 'GB':
      return {
        stateLabel: 'Country / Region',
        statePlaceholder: 'Select Country / Region (England, Scotland...)',
        districtLabel: 'Borough / County / City',
        districtPlaceholder: 'e.g. Westminster, Camden, Greater Manchester...',
        postalLabel: 'Postcode',
        postalPlaceholder: 'e.g. SW1A 1AA or EC1A 1BB',
        addressLabel: 'Address Line',
        addressPlaceholder: 'Building name / number, Street, Locality...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 7911 123456 (10 digits starting with 7)',
      };

    case 'CA':
      return {
        stateLabel: 'Province / Territory',
        statePlaceholder: 'Select Province / Territory',
        districtLabel: 'Municipality / City',
        districtPlaceholder: 'e.g. Toronto, Vancouver, Montreal...',
        postalLabel: 'Postal Code',
        postalPlaceholder: 'e.g. K1A 0B1 (A1A 1A1 format)',
        addressLabel: 'Street Address',
        addressPlaceholder: 'Street number and name, Unit, Suite...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 416 555 0199 (10-digit mobile)',
      };

    case 'AU':
      return {
        stateLabel: 'State / Territory',
        statePlaceholder: 'Select State / Territory',
        districtLabel: 'City / Suburb / Local Area',
        districtPlaceholder: 'e.g. City of Sydney, Melbourne, Brisbane...',
        postalLabel: 'Postcode',
        postalPlaceholder: 'e.g. 2000 (4 digits)',
        addressLabel: 'Street Address',
        addressPlaceholder: 'Unit / House number, Street name, Suburb...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 412 345 678 (9 digits starting with 4)',
      };

    case 'AE':
      return {
        stateLabel: 'Emirate',
        statePlaceholder: 'Select Emirate (Dubai, Abu Dhabi...)',
        districtLabel: 'Area / Community / City',
        districtPlaceholder: 'e.g. Downtown Dubai, Business Bay, Marina, Al Reem...',
        postalLabel: 'PO Box / Postal Code',
        postalPlaceholder: 'e.g. 00000 or PO Box number',
        addressLabel: 'Address / Building Name',
        addressPlaceholder: 'Building / Tower, Villa, Street, Community / Area...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 50 123 4567 (9 digits starting with 5)',
      };

    case 'DE':
      return {
        stateLabel: 'Bundesland (State)',
        statePlaceholder: 'Select Bundesland',
        districtLabel: 'Stadt / Landkreis (City / District)',
        districtPlaceholder: 'e.g. Berlin, Munich, Frankfurt, Hamburg...',
        postalLabel: 'Postleitzahl (PLZ)',
        postalPlaceholder: 'e.g. 10115 (5 digits)',
        addressLabel: 'Straße und Hausnummer',
        addressPlaceholder: 'Street name, house number, apartment / floor...',
        phoneLabel: 'Handynummer (Mobile)',
        phonePlaceholder: 'e.g. 151 12345678 (Mobile only)',
      };

    case 'FR':
      return {
        stateLabel: 'Région',
        statePlaceholder: 'Select Region',
        districtLabel: 'Département / Ville (City)',
        districtPlaceholder: 'e.g. Paris, Lyon, Marseille, Bordeaux...',
        postalLabel: 'Code Postal',
        postalPlaceholder: 'e.g. 75001 (5 digits)',
        addressLabel: 'Adresse complète',
        addressPlaceholder: 'Numéro et nom de rue, bâtiment, appartement...',
        phoneLabel: 'Numéro de portable',
        phonePlaceholder: 'e.g. 6 12 34 56 78 (9 digits starting with 6 or 7)',
      };

    case 'JP':
      return {
        stateLabel: 'Prefecture (都道府県)',
        statePlaceholder: 'Select Prefecture',
        districtLabel: 'City / Ward / Town (市区町村)',
        districtPlaceholder: 'e.g. Shinjuku-ku, Shibuya-ku, Chiyoda-ku...',
        postalLabel: 'Postal Code (〒 郵便番号)',
        postalPlaceholder: 'e.g. 100-0001 (7 digits)',
        addressLabel: 'Street Address & Building (番地・建物名)',
        addressPlaceholder: 'Chome, ban, go, building name, room number...',
        phoneLabel: 'Mobile Number (携帯電話)',
        phonePlaceholder: 'e.g. 90 1234 5678 (10 digits starting with 70, 80, 90)',
      };

    case 'SG':
      return {
        stateLabel: 'Region',
        statePlaceholder: 'Singapore',
        districtLabel: 'Planning Area / Town',
        districtPlaceholder: 'e.g. Central, Jurong, Tampines, Orchard...',
        postalLabel: 'Postal Code (6 digits)',
        postalPlaceholder: 'e.g. 238801 (6-digit postal code)',
        addressLabel: 'Full Address',
        addressPlaceholder: 'Block, Street name, Unit / Floor (#00-00)...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 9123 4567 (8 digits starting with 8 or 9)',
      };

    case 'SA':
      return {
        stateLabel: 'Province / Region (المنطقة)',
        statePlaceholder: 'Select Province',
        districtLabel: 'City / Governorate (المدينة)',
        districtPlaceholder: 'e.g. Riyadh, Jeddah, Dammam, Mecca...',
        postalLabel: 'Postal Code (الرمز البريدي)',
        postalPlaceholder: 'e.g. 12211 (5 digits)',
        addressLabel: 'National Address / Building',
        addressPlaceholder: 'Building number, Street name, District, Additional number...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 50 123 4567 (9 digits starting with 5)',
      };

    case 'IT':
      return {
        stateLabel: 'Regione (Region)',
        statePlaceholder: 'Select Regione',
        districtLabel: 'Provincia / Città',
        districtPlaceholder: 'e.g. Roma, Milano, Napoli, Torino...',
        postalLabel: 'CAP (Codice Postale)',
        postalPlaceholder: 'e.g. 00118 (5 digits)',
        addressLabel: 'Indirizzo e Numero Civico',
        addressPlaceholder: 'Via / Piazza, civico, interno, piano...',
        phoneLabel: 'Numero di Cellulare',
        phonePlaceholder: 'e.g. 320 1234567 (10 digits starting with 3)',
      };

    case 'ES':
      return {
        stateLabel: 'Comunidad Autónoma / Provincia',
        statePlaceholder: 'Select Comunidad',
        districtLabel: 'Ciudad / Municipio',
        districtPlaceholder: 'e.g. Madrid, Barcelona, Valencia, Sevilla...',
        postalLabel: 'Código Postal',
        postalPlaceholder: 'e.g. 28001 (5 digits)',
        addressLabel: 'Dirección Completa',
        addressPlaceholder: 'Calle, número, piso, puerta, urbanización...',
        phoneLabel: 'Número de Móvil',
        phonePlaceholder: 'e.g. 612 345 678 (9 digits starting with 6 or 7)',
      };

    case 'NL':
      return {
        stateLabel: 'Provincie',
        statePlaceholder: 'Select Provincie',
        districtLabel: 'Gemeente / Stad',
        districtPlaceholder: 'e.g. Amsterdam, Rotterdam, Den Haag, Utrecht...',
        postalLabel: 'Postcode',
        postalPlaceholder: 'e.g. 1012 AB (4 digits + 2 letters)',
        addressLabel: 'Straat en Huisnummer',
        addressPlaceholder: 'Straatnaam, huisnummer, toevoeging...',
        phoneLabel: 'Mobiel Nummer',
        phonePlaceholder: 'e.g. 6 12345678 (9 digits starting with 6)',
      };

    case 'BR':
      return {
        stateLabel: 'Estado (UF)',
        statePlaceholder: 'Select Estado',
        districtLabel: 'Município / Cidade',
        districtPlaceholder: 'e.g. São Paulo, Rio de Janeiro, Curitiba...',
        postalLabel: 'CEP (Código de Endereçamento)',
        postalPlaceholder: 'e.g. 01310-100 (8 digits)',
        addressLabel: 'Endereço Completo',
        addressPlaceholder: 'Rua / Avenida, número, complemento, bairro...',
        phoneLabel: 'Celular (WhatsApp)',
        phonePlaceholder: 'e.g. 11 98765-4321 (11 digits)',
      };

    case 'MX':
      return {
        stateLabel: 'Estado',
        statePlaceholder: 'Select Estado',
        districtLabel: 'Municipio / Alcaldía',
        districtPlaceholder: 'e.g. Miguel Hidalgo, Guadalajara, Monterrey...',
        postalLabel: 'Código Postal',
        postalPlaceholder: 'e.g. 06000 (5 digits)',
        addressLabel: 'Calle y Número Exterior/Interior',
        addressPlaceholder: 'Calle, número exterior/interior, colonia...',
        phoneLabel: 'Número Celular',
        phonePlaceholder: 'e.g. 55 1234 5678 (10 digits)',
      };

    case 'NZ':
      return {
        stateLabel: 'Region',
        statePlaceholder: 'Select Region',
        districtLabel: 'District / City',
        districtPlaceholder: 'e.g. Auckland, Wellington, Christchurch...',
        postalLabel: 'Postcode',
        postalPlaceholder: 'e.g. 1010 (4 digits)',
        addressLabel: 'Street Address',
        addressPlaceholder: 'Flat / Unit, Street number and name, Suburb...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 21 123 4567 (8-10 digits starting with 2)',
      };

    case 'PK':
      return {
        stateLabel: 'Province',
        statePlaceholder: 'Select Province',
        districtLabel: 'District / City',
        districtPlaceholder: 'e.g. Lahore, Karachi, Islamabad, Rawalpindi...',
        postalLabel: 'Postal / PIN Code',
        postalPlaceholder: 'e.g. 54000 (5 digits)',
        addressLabel: 'Full Street Address',
        addressPlaceholder: 'House / Plot No., Street, Sector / Area, Landmark...',
        phoneLabel: 'Mobile Number (WhatsApp)',
        phonePlaceholder: 'e.g. 300 1234567 (10 digits starting with 3)',
      };

    case 'BD':
      return {
        stateLabel: 'Division',
        statePlaceholder: 'Select Division',
        districtLabel: 'District / Zila',
        districtPlaceholder: 'e.g. Dhaka, Chittagong, Sylhet, Rajshahi...',
        postalLabel: 'Postal Code',
        postalPlaceholder: 'e.g. 1205 (4 digits)',
        addressLabel: 'Full Street Address',
        addressPlaceholder: 'House / Holding No., Road No., Area / Block...',
        phoneLabel: 'Mobile Number (WhatsApp)',
        phonePlaceholder: 'e.g. 1712 345678 (10 digits starting with 1)',
      };

    case 'ZA':
      return {
        stateLabel: 'Province',
        statePlaceholder: 'Select Province',
        districtLabel: 'Municipality / City',
        districtPlaceholder: 'e.g. Johannesburg, Cape Town, Durban, Pretoria...',
        postalLabel: 'Postal Code',
        postalPlaceholder: 'e.g. 2000 (4 digits)',
        addressLabel: 'Physical Address',
        addressPlaceholder: 'Street number and name, Suburb, City...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 82 123 4567 (9 digits starting with 6, 7, or 8)',
      };

    case 'CH':
      return {
        stateLabel: 'Kanton (Canton)',
        statePlaceholder: 'Select Canton',
        districtLabel: 'Bezirk / Ort (City / District)',
        districtPlaceholder: 'e.g. Zurich, Geneva, Basel, Bern, Lausanne...',
        postalLabel: 'PLZ / NPA',
        postalPlaceholder: 'e.g. 8001 (4 digits)',
        addressLabel: 'Strasse und Hausnummer',
        addressPlaceholder: 'Street name, house number, apartment...',
        phoneLabel: 'Handynummer (Mobile)',
        phonePlaceholder: 'e.g. 78 123 45 67 (9 digits starting with 7)',
      };

    case 'IE':
      return {
        stateLabel: 'County',
        statePlaceholder: 'Select County',
        districtLabel: 'City / Town / Area',
        districtPlaceholder: 'e.g. Dublin 2, Cork, Galway, Limerick...',
        postalLabel: 'Eircode (Routing Key + Unique)',
        postalPlaceholder: 'e.g. D02 X285',
        addressLabel: 'Street Address',
        addressPlaceholder: 'Premises name / number, Street, Locality...',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: 'e.g. 87 123 4567 (9 digits starting with 8)',
      };

    default:
      return {
        stateLabel: 'State / Province / Region',
        statePlaceholder: 'Select State / Region',
        districtLabel: 'District / City',
        districtPlaceholder: 'e.g. City or District name',
        postalLabel: 'Postal / ZIP Code',
        postalPlaceholder: 'e.g. Postal or ZIP code',
        addressLabel: 'Full Street Address',
        addressPlaceholder: 'House / Building No., Street name, Locality...',
        phoneLabel: 'Direct Mobile / WhatsApp',
        phonePlaceholder: 'Enter mobile number',
      };
  }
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
