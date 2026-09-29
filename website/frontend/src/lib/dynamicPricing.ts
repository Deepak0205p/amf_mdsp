import { getCountryByCode } from './locationValidation';

export interface PricingTier {
  range: string;
  label: string;
  description: string;
}

export interface DynamicPricingConfig {
  currencyCode: string;
  currencySymbol: string;
  formatPrice: (amount: number) => string;
  budgetRanges: PricingTier[];
  customMin: number;
  customMax: number;
  customStep: number;
  customDefault: number;
  sliderLabels: {
    min: string;
    mid: string;
    max: string;
  };
  locationBadgeText: string;
}

// Indian Metro / Tier-1 District Set (case-insensitive)
const INDIA_TIER1_DISTRICTS = new Set([
  'mumbai',
  'mumbai suburban',
  'bengaluru urban',
  'bengaluru rural',
  'bengaluru',
  'bangalore',
  'south delhi',
  'new delhi',
  'central delhi',
  'north delhi',
  'north west delhi',
  'west delhi',
  'south west delhi',
  'south east delhi',
  'east delhi',
  'shahdara',
  'delhi',
  'hyderabad',
  'chennai',
  'pune',
  'gurugram',
  'gurgaon',
  'gautam buddha nagar',
  'noida',
  'kolkata',
  'ahmedabad',
  'thane',
  'rangareddy',
]);

// Indian Tier-2 District Set (case-insensitive)
const INDIA_TIER2_DISTRICTS = new Set([
  'jabalpur',
  'bhopal',
  'indore',
  'gwalior',
  'ujjain',
  'lucknow',
  'kanpur nagar',
  'kanpur',
  'varanasi',
  'prayagraj',
  'allahabad',
  'agra',
  'meerut',
  'ghaziabad',
  'faridabad',
  'jaipur',
  'jodhpur',
  'udaipur',
  'kota',
  'nagpur',
  'nashik',
  'aurangabad',
  'chhatrapati sambhajinagar',
  'vadodara',
  'surat',
  'rajkot',
  'patna',
  'ranchi',
  'jamshedpur',
  'bhubaneswar',
  'cuttack',
  'coimbatore',
  'madurai',
  'kochi',
  'thiruvananthapuram',
  'kozhikode',
  'visakhapatnam',
  'vijayawada',
  'guntur',
  'ludhiana',
  'amritsar',
  'jalandhar',
  'chandigarh',
  'dehradun',
  'guwahati',
  'raipur',
  'bilaspur',
]);

// US High Cost Metro Counties / Cities
const US_TIER1_AREAS = new Set([
  'manhattan',
  'new york county',
  'kings county',
  'brooklyn',
  'queens county',
  'san francisco',
  'san mateo',
  'santa clara',
  'alameda',
  'los angeles county',
  'orange county',
  'seattle',
  'king county',
  'boston',
  'suffolk county',
  'district of columbia',
  'austin',
  'travis county',
  'chicago',
  'cook county',
  'miami-dade county',
]);

// Regional Currency Formatters
export function formatINR(val: number): string {
  if (val >= 100000) {
    const lakhs = (val / 100000).toFixed(val % 100000 === 0 ? 0 : 1);
    return `₹${val.toLocaleString('en-IN')} (~${lakhs} Lakh${Number(lakhs) > 1 ? 's' : ''})`;
  }
  return `₹${val.toLocaleString('en-IN')}`;
}

export function formatUSD(val: number): string {
  return `$${val.toLocaleString('en-US')}`;
}

export function formatGBP(val: number): string {
  return `£${val.toLocaleString('en-GB')}`;
}

export function formatEUR(val: number): string {
  return `€${val.toLocaleString('de-DE')}`;
}

export function formatAED(val: number): string {
  return `AED ${val.toLocaleString('en-US')}`;
}

export function formatSAR(val: number): string {
  return `SAR ${val.toLocaleString('en-US')}`;
}

export function formatQAR(val: number): string {
  return `QAR ${val.toLocaleString('en-US')}`;
}

export function formatKWD(val: number): string {
  return `KWD ${val.toLocaleString('en-US')}`;
}

export function formatBHD(val: number): string {
  return `BHD ${val.toLocaleString('en-US')}`;
}

export function formatOMR(val: number): string {
  return `OMR ${val.toLocaleString('en-US')}`;
}

export function formatAUD(val: number): string {
  return `A$${val.toLocaleString('en-AU')}`;
}

export function formatCAD(val: number): string {
  return `CA$${val.toLocaleString('en-CA')}`;
}

export function formatSGD(val: number): string {
  return `S$${val.toLocaleString('en-SG')}`;
}

export function formatJPY(val: number): string {
  if (val >= 10000) {
    const man = (val / 10000).toFixed(0);
    return `¥${val.toLocaleString('ja-JP')} (${man}万)`;
  }
  return `¥${val.toLocaleString('ja-JP')}`;
}

export function formatKRW(val: number): string {
  if (val >= 10000) {
    const man = (val / 10000).toFixed(0);
    return `₩${val.toLocaleString('ko-KR')} (${man}만)`;
  }
  return `₩${val.toLocaleString('ko-KR')}`;
}

export function formatCNY(val: number): string {
  return `¥${val.toLocaleString('zh-CN')}`;
}

export function formatBRL(val: number): string {
  return `R$ ${val.toLocaleString('pt-BR')}`;
}

export function formatMXN(val: number): string {
  return `MX$ ${val.toLocaleString('es-MX')}`;
}

export function formatZAR(val: number): string {
  return `R ${val.toLocaleString('en-ZA')}`;
}

export function formatNGN(val: number): string {
  return `₦${val.toLocaleString('en-NG')}`;
}

export function formatPKR(val: number): string {
  return `PKR ${val.toLocaleString('en-PK')}`;
}

export function formatBDT(val: number): string {
  return `৳${val.toLocaleString('en-BD')}`;
}

export function formatLKR(val: number): string {
  return `Rs ${val.toLocaleString('en-LK')}`;
}

export function formatNPR(val: number): string {
  return `NPR ${val.toLocaleString('en-NP')}`;
}

export function formatMYR(val: number): string {
  return `RM ${val.toLocaleString('en-MY')}`;
}

export function formatTHB(val: number): string {
  return `฿${val.toLocaleString('th-TH')}`;
}

export function formatPHP(val: number): string {
  return `₱${val.toLocaleString('en-PH')}`;
}

export function formatVND(val: number): string {
  return `₫${val.toLocaleString('vi-VN')}`;
}

export function formatILS(val: number): string {
  return `₪${val.toLocaleString('he-IL')}`;
}

export function formatTRY(val: number): string {
  return `₺${val.toLocaleString('tr-TR')}`;
}

export function formatEGP(val: number): string {
  return `EGP ${val.toLocaleString('en-EG')}`;
}

export function formatARS(val: number): string {
  return `AR$ ${val.toLocaleString('es-AR')}`;
}

export function formatCOP(val: number): string {
  return `COL$ ${val.toLocaleString('es-CO')}`;
}

export function formatCLP(val: number): string {
  return `CLP$ ${val.toLocaleString('es-CL')}`;
}

/**
 * Returns complete dynamic pricing configuration for ANY country across the world,
 * further customized down to State, Province, and District / City / Metro area.
 */
export function getDynamicPricingConfig(
  countryCode: string = 'IN',
  stateName: string = '',
  districtName: string = ''
): DynamicPricingConfig {
  const code = (countryCode || 'IN').toUpperCase();
  const stateNorm = (stateName || '').trim().toLowerCase();
  const distNorm = (districtName || '').trim().toLowerCase();
  const countryObj = getCountryByCode(code);
  const countryDisplayName = countryObj ? countryObj.name : code;
  const locDisplay = districtName || stateName || countryDisplayName;

  // 1. INDIA (IN) - Dynamic down to Metro vs Tier 2 vs Emerging
  if (code === 'IN') {
    const isTier1 = INDIA_TIER1_DISTRICTS.has(distNorm);
    const isTier2 = INDIA_TIER2_DISTRICTS.has(distNorm);

    if (isTier1) {
      const locLabel = districtName ? `${districtName} (Metro Hub)` : 'India (Metro Tier 1)';
      return {
        currencyCode: 'INR',
        currencySymbol: '₹',
        formatPrice: formatINR,
        budgetRanges: [
          { range: '₹80,000 - ₹2,00,000', label: 'Starter MVP Sprint', description: 'Fast 2-week launch for growing startups' },
          { range: '₹2,00,000 - ₹5,00,000', label: 'Flagship Digital Build', description: 'Complete custom web app or mobile product' },
          { range: '₹5,00,000 - ₹12,00,000', label: 'Advanced Scale & AI', description: 'Multi-system platform with automations & APIs' },
          { range: '₹12,00,000+', label: 'Enterprise Partnership', description: 'Dedicated engineering & design retainer' },
        ],
        customMin: 50000,
        customMax: 3000000,
        customStep: 50000,
        customDefault: 350000,
        sliderLabels: { min: '₹50,000', mid: '₹15 Lakhs', max: '₹30 Lakhs+' },
        locationBadgeText: `Metro Tier-1 Pricing (${locLabel})`,
      };
    } else if (isTier2) {
      const locLabel = districtName ? `${districtName} (Regional Hub)` : 'India (Tier 2)';
      return {
        currencyCode: 'INR',
        currencySymbol: '₹',
        formatPrice: formatINR,
        budgetRanges: [
          { range: '₹40,000 - ₹1,00,000', label: 'Starter Business Sprint', description: 'Clean modern website or MVP launch' },
          { range: '₹1,00,000 - ₹3,00,000', label: 'Core Product Build', description: 'Custom responsive web app or mobile app' },
          { range: '₹3,00,000 - ₹7,00,000', label: 'Advanced Growth Platform', description: 'Full-stack engineering & custom integrations' },
          { range: '₹7,00,000+', label: 'Enterprise & Scale', description: 'Long-term development & priority support' },
        ],
        customMin: 25000,
        customMax: 2000000,
        customStep: 25000,
        customDefault: 200000,
        sliderLabels: { min: '₹25,000', mid: '₹10 Lakhs', max: '₹20 Lakhs+' },
        locationBadgeText: `Regional Tier-2 Pricing (${locLabel})`,
      };
    } else {
      const locLabel = districtName || stateName || 'India Standard';
      return {
        currencyCode: 'INR',
        currencySymbol: '₹',
        formatPrice: formatINR,
        budgetRanges: [
          { range: '₹30,000 - ₹80,000', label: 'Starter Launch Sprint', description: 'Professional modern web presence' },
          { range: '₹80,000 - ₹2,50,000', label: 'Custom Business Build', description: 'Complete web portal or business automation' },
          { range: '₹2,50,000 - ₹6,00,000', label: 'Advanced Tech Solution', description: 'Custom mobile app, CRM or AI tools' },
          { range: '₹6,00,000+', label: 'Full Scale Solution', description: 'End-to-end custom architecture & support' },
        ],
        customMin: 20000,
        customMax: 1500000,
        customStep: 20000,
        customDefault: 150000,
        sliderLabels: { min: '₹20,000', mid: '₹7.5 Lakhs', max: '₹15 Lakhs+' },
        locationBadgeText: `Domestic Pricing (${locLabel})`,
      };
    }
  }

  // 2. UNITED STATES (US)
  if (code === 'US') {
    const isTier1 = US_TIER1_AREAS.has(distNorm);
    return {
      currencyCode: 'USD',
      currencySymbol: '$',
      formatPrice: formatUSD,
      budgetRanges: isTier1 ? [
        { range: '$4,000 - $8,000', label: 'Starter MVP Sprint', description: 'Fast-track high performance web launch' },
        { range: '$8,000 - $18,000', label: 'Full Digital Product', description: 'Custom Next.js web app or cross-platform mobile app' },
        { range: '$18,000 - $40,000', label: 'Enterprise AI & Scale', description: 'Multi-system architecture, AI agents & cloud infrastructure' },
        { range: '$40,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering & design pod' },
      ] : [
        { range: '$2,500 - $6,000', label: 'Starter Sprint', description: 'Custom marketing website or MVP' },
        { range: '$6,000 - $14,000', label: 'Core Product Build', description: 'Full-stack application or mobile build' },
        { range: '$14,000 - $30,000', label: 'Advanced Platform', description: 'Comprehensive AI & cloud system' },
        { range: '$30,000+', label: 'Custom Enterprise', description: 'Dedicated team sprint & long-term scale' },
      ],
      customMin: isTier1 ? 3000 : 2000,
      customMax: isTier1 ? 80000 : 60000,
      customStep: 1000,
      customDefault: isTier1 ? 12000 : 9000,
      sliderLabels: { min: isTier1 ? '$3,000' : '$2,000', mid: '$35,000', max: isTier1 ? '$80,000+' : '$60,000+' },
      locationBadgeText: isTier1 ? `US Metro Pricing (${locDisplay})` : `United States Pricing (${locDisplay})`,
    };
  }

  // 3. UNITED KINGDOM (GB)
  if (code === 'GB') {
    const isLondon = distNorm.includes('london') || stateNorm.includes('london');
    return {
      currencyCode: 'GBP',
      currencySymbol: '£',
      formatPrice: formatGBP,
      budgetRanges: [
        { range: isLondon ? '£2,500 - £6,000' : '£2,000 - £5,000', label: 'Starter Sprint', description: 'Fast-track high converting website' },
        { range: isLondon ? '£6,000 - £14,000' : '£5,000 - £12,000', label: 'Flagship Build', description: 'Full custom web app or React Native app' },
        { range: isLondon ? '£14,000 - £30,000' : '£12,000 - £25,000', label: 'Enterprise Platform', description: 'End-to-end cloud & AI agent workflows' },
        { range: isLondon ? '£30,000+' : '£25,000+', label: 'Custom Retainer', description: 'Dedicated tech partner team' },
      ],
      customMin: 1500,
      customMax: 50000,
      customStep: 1000,
      customDefault: 8000,
      sliderLabels: { min: '£1,500', mid: '£25,000', max: '£50,000+' },
      locationBadgeText: `UK Regional Pricing (${locDisplay})`,
    };
  }

  // 4. CANADA (CA)
  if (code === 'CA') {
    return {
      currencyCode: 'CAD',
      currencySymbol: 'CA$',
      formatPrice: formatCAD,
      budgetRanges: [
        { range: 'CA$3,000 - CA$7,500', label: 'Starter Sprint', description: 'Modern web presence or MVP' },
        { range: 'CA$7,500 - CA$18,000', label: 'Full Digital Build', description: 'Custom web app or React Native app' },
        { range: 'CA$18,000 - CA$40,000', label: 'Enterprise AI & Automation', description: 'Complete system architecture & tools' },
        { range: 'CA$40,000+', label: 'Custom Retainer', description: 'Dedicated engineering and growth pod' },
      ],
      customMin: 2500,
      customMax: 75000,
      customStep: 1000,
      customDefault: 12000,
      sliderLabels: { min: 'CA$2,500', mid: 'CA$35,000', max: 'CA$75,000+' },
      locationBadgeText: `Canada Regional Pricing (${locDisplay})`,
    };
  }

  // 5. AUSTRALIA & NEW ZEALAND (AU, NZ)
  if (code === 'AU') {
    return {
      currencyCode: 'AUD',
      currencySymbol: 'A$',
      formatPrice: formatAUD,
      budgetRanges: [
        { range: 'A$3,500 - A$8,000', label: 'Starter Sprint', description: 'Fast-track high-converting build' },
        { range: 'A$8,000 - A$20,000', label: 'Full Web / Mobile App', description: 'Custom product & cloud infrastructure' },
        { range: 'A$20,000 - A$45,000', label: 'Enterprise & AI Workflows', description: 'Advanced automations and systems' },
        { range: 'A$45,000+', label: 'Custom Enterprise', description: 'Dedicated engineering pod & support' },
      ],
      customMin: 3000,
      customMax: 80000,
      customStep: 1000,
      customDefault: 12000,
      sliderLabels: { min: 'A$3,000', mid: 'A$40,000', max: 'A$80,000+' },
      locationBadgeText: `Australia Pricing (${locDisplay})`,
    };
  }

  if (code === 'NZ') {
    return {
      currencyCode: 'NZD',
      currencySymbol: 'NZ$',
      formatPrice: (v) => `NZ$${v.toLocaleString('en-NZ')}`,
      budgetRanges: [
        { range: 'NZ$3,800 - NZ$8,500', label: 'Starter Sprint', description: 'Fast-track high converting website' },
        { range: 'NZ$8,500 - NZ$22,000', label: 'Core Product Build', description: 'Custom digital app or website' },
        { range: 'NZ$22,000 - NZ$50,000', label: 'Enterprise AI & Scale', description: 'Enterprise integrations and tools' },
        { range: 'NZ$50,000+', label: 'Custom Retainer', description: 'Dedicated engineering partner' },
      ],
      customMin: 3000,
      customMax: 85000,
      customStep: 1000,
      customDefault: 13000,
      sliderLabels: { min: 'NZ$3,000', mid: 'NZ$45,000', max: 'NZ$85,000+' },
      locationBadgeText: `New Zealand Pricing (${locDisplay})`,
    };
  }

  // 6. EUROPEAN UNION (EUR)
  if (['DE', 'FR', 'NL', 'ES', 'IT', 'BE', 'AT', 'IE', 'PT', 'FI', 'GR'].includes(code)) {
    return {
      currencyCode: 'EUR',
      currencySymbol: '€',
      formatPrice: formatEUR,
      budgetRanges: [
        { range: '€2,500 - €6,000', label: 'Starter MVP', description: 'Rapid custom website launch' },
        { range: '€6,000 - €15,000', label: 'Flagship Web/App', description: 'Modern digital product & backend' },
        { range: '€15,000 - €32,000', label: 'Scale & AI Solution', description: 'Complex system integrations & automation' },
        { range: '€32,000+', label: 'Enterprise Scale', description: 'Continuous product development team' },
      ],
      customMin: 2000,
      customMax: 60000,
      customStep: 1000,
      customDefault: 10000,
      sliderLabels: { min: '€2,000', mid: '€30,000', max: '€60,000+' },
      locationBadgeText: `Europe Regional Pricing (${locDisplay})`,
    };
  }

  // 7. SWITZERLAND (CH)
  if (code === 'CH') {
    return {
      currencyCode: 'CHF',
      currencySymbol: 'CHF',
      formatPrice: (v) => `CHF ${v.toLocaleString('de-CH')}`,
      budgetRanges: [
        { range: 'CHF 3,000 - CHF 7,000', label: 'Starter Sprint', description: 'High precision digital product' },
        { range: 'CHF 7,000 - CHF 18,000', label: 'Flagship Build', description: 'Full custom web app or React Native app' },
        { range: 'CHF 18,000 - CHF 40,000', label: 'Enterprise Platform', description: 'Autonomous AI and scalable architecture' },
        { range: 'CHF 40,000+', label: 'Dedicated Retainer', description: 'Dedicated Swiss/European team' },
      ],
      customMin: 2500,
      customMax: 75000,
      customStep: 1000,
      customDefault: 12000,
      sliderLabels: { min: 'CHF 2,500', mid: 'CHF 35,000', max: 'CHF 75,000+' },
      locationBadgeText: `Switzerland Pricing (${locDisplay})`,
    };
  }

  // 8. NORDIC COUNTRIES (SE, NO, DK)
  if (code === 'SE') {
    return {
      currencyCode: 'SEK',
      currencySymbol: 'kr',
      formatPrice: (v) => `${v.toLocaleString('sv-SE')} kr`,
      budgetRanges: [
        { range: '30,000 kr - 75,000 kr', label: 'Starter Sprint', description: 'Modern web app sprint' },
        { range: '75,000 kr - 180,000 kr', label: 'Full Product Build', description: 'Custom digital product' },
        { range: '180,000 kr - 400,000 kr', label: 'Enterprise AI & Scale', description: 'Integrated automations & systems' },
        { range: '400,000 kr+', label: 'Dedicated Retainer', description: 'Dedicated long-term engineering' },
      ],
      customMin: 25000,
      customMax: 700000,
      customStep: 10000,
      customDefault: 120000,
      sliderLabels: { min: '25k kr', mid: '350k kr', max: '700k kr+' },
      locationBadgeText: `Sweden Pricing (${locDisplay})`,
    };
  }

  if (code === 'NO') {
    return {
      currencyCode: 'NOK',
      currencySymbol: 'kr',
      formatPrice: (v) => `${v.toLocaleString('nb-NO')} kr`,
      budgetRanges: [
        { range: '30,000 kr - 75,000 kr', label: 'Starter Sprint', description: 'Modern web app sprint' },
        { range: '75,000 kr - 180,000 kr', label: 'Full Product Build', description: 'Custom digital product' },
        { range: '180,000 kr - 400,000 kr', label: 'Enterprise AI & Scale', description: 'Integrated automations & systems' },
        { range: '400,000 kr+', label: 'Dedicated Retainer', description: 'Dedicated long-term engineering' },
      ],
      customMin: 25000,
      customMax: 700000,
      customStep: 10000,
      customDefault: 120000,
      sliderLabels: { min: '25k kr', mid: '350k kr', max: '700k kr+' },
      locationBadgeText: `Norway Pricing (${locDisplay})`,
    };
  }

  if (code === 'DK') {
    return {
      currencyCode: 'DKK',
      currencySymbol: 'kr.',
      formatPrice: (v) => `${v.toLocaleString('da-DK')} kr.`,
      budgetRanges: [
        { range: '20,000 kr. - 50,000 kr.', label: 'Starter Sprint', description: 'Fast-track web app sprint' },
        { range: '50,000 kr. - 120,000 kr.', label: 'Full Product Build', description: 'Custom responsive web/mobile build' },
        { range: '120,000 kr. - 280,000 kr.', label: 'Enterprise Platform', description: 'AI agents and automated pipelines' },
        { range: '280,000 kr.+', label: 'Custom Retainer', description: 'Dedicated engineering pod' },
      ],
      customMin: 15000,
      customMax: 500000,
      customStep: 10000,
      customDefault: 80000,
      sliderLabels: { min: '15k kr.', mid: '250k kr.', max: '500k kr.+' },
      locationBadgeText: `Denmark Pricing (${locDisplay})`,
    };
  }

  // 9. MIDDLE EAST (AE, SA, QA, KW, BH, OM)
  if (code === 'AE') {
    return {
      currencyCode: 'AED',
      currencySymbol: 'AED',
      formatPrice: formatAED,
      budgetRanges: [
        { range: 'AED 8,000 - AED 20,000', label: 'Starter Sprint', description: 'High-speed business website or MVP' },
        { range: 'AED 20,000 - AED 45,000', label: 'Full Product Build', description: 'Custom mobile app or web platform' },
        { range: 'AED 45,000 - AED 95,000', label: 'Enterprise AI & Automation', description: 'Comprehensive AI agents & workflows' },
        { range: 'AED 95,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering & priority delivery' },
      ],
      customMin: 6000,
      customMax: 180000,
      customStep: 5000,
      customDefault: 35000,
      sliderLabels: { min: 'AED 6,000', mid: 'AED 90,000', max: 'AED 180,000+' },
      locationBadgeText: `UAE Regional Pricing (${locDisplay})`,
    };
  }

  if (code === 'SA') {
    return {
      currencyCode: 'SAR',
      currencySymbol: 'SAR',
      formatPrice: formatSAR,
      budgetRanges: [
        { range: 'SAR 8,500 - SAR 22,000', label: 'Starter Sprint', description: 'High-speed business website or MVP' },
        { range: 'SAR 22,000 - SAR 50,000', label: 'Full Product Build', description: 'Custom mobile app or web platform' },
        { range: 'SAR 50,000 - SAR 100,000', label: 'Enterprise AI & Automation', description: 'Comprehensive AI agents & workflows' },
        { range: 'SAR 100,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering & priority delivery' },
      ],
      customMin: 6000,
      customMax: 180000,
      customStep: 5000,
      customDefault: 35000,
      sliderLabels: { min: 'SAR 6,000', mid: 'SAR 90,000', max: 'SAR 180,000+' },
      locationBadgeText: `Saudi Arabia Pricing (${locDisplay})`,
    };
  }

  if (code === 'QA') {
    return {
      currencyCode: 'QAR',
      currencySymbol: 'QAR',
      formatPrice: formatQAR,
      budgetRanges: [
        { range: 'QAR 8,000 - QAR 20,000', label: 'Starter Sprint', description: 'High-speed business website or MVP' },
        { range: 'QAR 20,000 - QAR 48,000', label: 'Full Product Build', description: 'Custom mobile app or web platform' },
        { range: 'QAR 48,000 - QAR 95,000', label: 'Enterprise AI Platform', description: 'Comprehensive AI workflows' },
        { range: 'QAR 95,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering team' },
      ],
      customMin: 6000,
      customMax: 180000,
      customStep: 5000,
      customDefault: 35000,
      sliderLabels: { min: 'QAR 6k', mid: 'QAR 90k', max: 'QAR 180k+' },
      locationBadgeText: `Qatar Pricing (${locDisplay})`,
    };
  }

  if (code === 'KW') {
    return {
      currencyCode: 'KWD',
      currencySymbol: 'KWD',
      formatPrice: formatKWD,
      budgetRanges: [
        { range: 'KWD 700 - KWD 1,800', label: 'Starter Sprint', description: 'Modern business website or MVP' },
        { range: 'KWD 1,800 - KWD 4,200', label: 'Full Product Build', description: 'Custom web app or mobile product' },
        { range: 'KWD 4,200 - KWD 8,500', label: 'Enterprise AI & Automation', description: 'Full system architecture & AI' },
        { range: 'KWD 8,500+', label: 'Dedicated Retainer', description: 'Dedicated partner retainer' },
      ],
      customMin: 500,
      customMax: 15000,
      customStep: 500,
      customDefault: 3000,
      sliderLabels: { min: 'KWD 500', mid: 'KWD 7,500', max: 'KWD 15,000+' },
      locationBadgeText: `Kuwait Pricing (${locDisplay})`,
    };
  }

  if (code === 'BH') {
    return {
      currencyCode: 'BHD',
      currencySymbol: 'BHD',
      formatPrice: formatBHD,
      budgetRanges: [
        { range: 'BHD 850 - BHD 2,200', label: 'Starter Sprint', description: 'Modern business presence' },
        { range: 'BHD 2,200 - BHD 5,000', label: 'Full Product Build', description: 'Custom web app or mobile build' },
        { range: 'BHD 5,000 - BHD 10,000', label: 'Enterprise AI Platform', description: 'Automations and cloud tools' },
        { range: 'BHD 10,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering' },
      ],
      customMin: 600,
      customMax: 18000,
      customStep: 500,
      customDefault: 3500,
      sliderLabels: { min: 'BHD 600', mid: 'BHD 9,000', max: 'BHD 18,000+' },
      locationBadgeText: `Bahrain Pricing (${locDisplay})`,
    };
  }

  if (code === 'OM') {
    return {
      currencyCode: 'OMR',
      currencySymbol: 'OMR',
      formatPrice: formatOMR,
      budgetRanges: [
        { range: 'OMR 900 - OMR 2,400', label: 'Starter Sprint', description: 'Modern business website' },
        { range: 'OMR 2,400 - OMR 5,500', label: 'Full Product Build', description: 'Custom digital app build' },
        { range: 'OMR 5,500 - OMR 11,000', label: 'Enterprise Platform', description: 'AI agents and cloud workflows' },
        { range: 'OMR 11,000+', label: 'Dedicated Retainer', description: 'Dedicated partner pod' },
      ],
      customMin: 700,
      customMax: 20000,
      customStep: 500,
      customDefault: 4000,
      sliderLabels: { min: 'OMR 700', mid: 'OMR 10,000', max: 'OMR 20,000+' },
      locationBadgeText: `Oman Pricing (${locDisplay})`,
    };
  }

  // 10. EAST ASIA (JP, KR, CN, SG)
  if (code === 'JP') {
    return {
      currencyCode: 'JPY',
      currencySymbol: '¥',
      formatPrice: formatJPY,
      budgetRanges: [
        { range: '¥350,000 - ¥800,000', label: 'Starter Sprint', description: 'High-speed modern website' },
        { range: '¥800,000 - ¥2,000,000', label: 'Full Product Build', description: 'Custom web app or React Native app' },
        { range: '¥2,000,000 - ¥4,500,000', label: 'Enterprise AI & Cloud', description: 'AI agents, vector search & APIs' },
        { range: '¥4,500,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering team' },
      ],
      customMin: 250000,
      customMax: 8000000,
      customStep: 100000,
      customDefault: 1500000,
      sliderLabels: { min: '¥25万', mid: '¥400万', max: '¥800万+' },
      locationBadgeText: `Japan Regional Pricing (${locDisplay})`,
    };
  }

  if (code === 'KR') {
    return {
      currencyCode: 'KRW',
      currencySymbol: '₩',
      formatPrice: formatKRW,
      budgetRanges: [
        { range: '₩3,500,000 - ₩8,000,000', label: 'Starter Sprint', description: 'Modern web app launch' },
        { range: '₩8,000,000 - ₩20,000,000', label: 'Full Product Build', description: 'Custom mobile app or web platform' },
        { range: '₩20,000,000 - ₩45,000,000', label: 'Enterprise AI Platform', description: 'Automations and AI agents' },
        { range: '₩45,000,000+', label: 'Dedicated Retainer', description: 'Dedicated partner engineering' },
      ],
      customMin: 2500000,
      customMax: 80000000,
      customStep: 1000000,
      customDefault: 15000000,
      sliderLabels: { min: '₩250만', mid: '₩4,000만', max: '₩8,000만+' },
      locationBadgeText: `South Korea Pricing (${locDisplay})`,
    };
  }

  if (code === 'CN') {
    return {
      currencyCode: 'CNY',
      currencySymbol: '¥',
      formatPrice: formatCNY,
      budgetRanges: [
        { range: '¥18,000 - ¥45,000', label: 'Starter Sprint', description: 'High-speed business website' },
        { range: '¥45,000 - ¥100,000', label: 'Full Product Build', description: 'Custom web app or mobile product' },
        { range: '¥100,000 - ¥220,000', label: 'Enterprise AI & Scale', description: 'AI workflows and system integration' },
        { range: '¥220,000+', label: 'Dedicated Retainer', description: 'Continuous product development' },
      ],
      customMin: 12000,
      customMax: 400000,
      customStep: 10000,
      customDefault: 70000,
      sliderLabels: { min: '¥1.2万', mid: '¥20万', max: '¥40万+' },
      locationBadgeText: `China Regional Pricing (${locDisplay})`,
    };
  }

  if (code === 'SG') {
    return {
      currencyCode: 'SGD',
      currencySymbol: 'S$',
      formatPrice: formatSGD,
      budgetRanges: [
        { range: 'S$3,000 - S$7,000', label: 'Starter Sprint', description: 'Fast modern web application' },
        { range: 'S$7,000 - S$16,000', label: 'Core Digital Product', description: 'Custom mobile app or dashboard platform' },
        { range: 'S$16,000 - S$35,000', label: 'Advanced Scale & AI', description: 'Multi-service workflows and AI agents' },
        { range: 'S$35,000+', label: 'Enterprise Partner', description: 'Continuous dedicated development' },
      ],
      customMin: 2500,
      customMax: 70000,
      customStep: 1000,
      customDefault: 10000,
      sliderLabels: { min: 'S$2,500', mid: 'S$35,000', max: 'S$70,000+' },
      locationBadgeText: `Singapore Pricing (${locDisplay})`,
    };
  }

  // 11. SOUTHEAST ASIA (MY, TH, ID, PH, VN)
  if (code === 'MY') {
    return {
      currencyCode: 'MYR',
      currencySymbol: 'RM',
      formatPrice: formatMYR,
      budgetRanges: [
        { range: 'RM 6,000 - RM 15,000', label: 'Starter Sprint', description: 'Modern business website or MVP' },
        { range: 'RM 15,000 - RM 35,000', label: 'Full Product Build', description: 'Custom web app or mobile app' },
        { range: 'RM 35,000 - RM 75,000', label: 'Enterprise AI & Automation', description: 'Automations and scalable APIs' },
        { range: 'RM 75,000+', label: 'Dedicated Retainer', description: 'Continuous product team' },
      ],
      customMin: 4000,
      customMax: 150000,
      customStep: 5000,
      customDefault: 25000,
      sliderLabels: { min: 'RM 4k', mid: 'RM 75k', max: 'RM 150k+' },
      locationBadgeText: `Malaysia Pricing (${locDisplay})`,
    };
  }

  if (code === 'TH') {
    return {
      currencyCode: 'THB',
      currencySymbol: '฿',
      formatPrice: formatTHB,
      budgetRanges: [
        { range: '฿45,000 - ฿120,000', label: 'Starter Sprint', description: 'Fast modern business website' },
        { range: '฿120,000 - ฿280,000', label: 'Full Product Build', description: 'Custom mobile app or web platform' },
        { range: '฿280,000 - ฿600,000', label: 'Enterprise AI & Cloud', description: 'Advanced workflows & AI tools' },
        { range: '฿600,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering pod' },
      ],
      customMin: 35000,
      customMax: 1200000,
      customStep: 25000,
      customDefault: 200000,
      sliderLabels: { min: '฿35k', mid: '฿600k', max: '฿1.2M+' },
      locationBadgeText: `Thailand Pricing (${locDisplay})`,
    };
  }

  if (code === 'ID') {
    return {
      currencyCode: 'IDR',
      currencySymbol: 'Rp',
      formatPrice: (v) => `Rp ${v.toLocaleString('id-ID')}`,
      budgetRanges: [
        { range: 'Rp 20.000.000 - Rp 50.000.000', label: 'Starter Sprint', description: 'Modern business website or MVP' },
        { range: 'Rp 50.000.000 - Rp 120.000.000', label: 'Full Product Build', description: 'Custom mobile app or web app' },
        { range: 'Rp 120.000.000 - Rp 250.000.000', label: 'Enterprise AI & Scale', description: 'Complex integrations & AI agents' },
        { range: 'Rp 250.000.000+', label: 'Dedicated Retainer', description: 'Continuous product development' },
      ],
      customMin: 15000000,
      customMax: 500000000,
      customStep: 10000000,
      customDefault: 80000000,
      sliderLabels: { min: 'Rp 15M', mid: 'Rp 250M', max: 'Rp 500M+' },
      locationBadgeText: `Indonesia Pricing (${locDisplay})`,
    };
  }

  if (code === 'PH') {
    return {
      currencyCode: 'PHP',
      currencySymbol: '₱',
      formatPrice: formatPHP,
      budgetRanges: [
        { range: '₱75,000 - ₱180,000', label: 'Starter Sprint', description: 'Modern business website or MVP' },
        { range: '₱180,000 - ₱420,000', label: 'Full Product Build', description: 'Custom web app or mobile app' },
        { range: '₱420,000 - ₱900,000', label: 'Enterprise AI & Automation', description: 'Full system architecture & tools' },
        { range: '₱900,000+', label: 'Dedicated Retainer', description: 'Dedicated partner retainer' },
      ],
      customMin: 50000,
      customMax: 1800000,
      customStep: 50000,
      customDefault: 300000,
      sliderLabels: { min: '₱50k', mid: '₱900k', max: '₱1.8M+' },
      locationBadgeText: `Philippines Pricing (${locDisplay})`,
    };
  }

  if (code === 'VN') {
    return {
      currencyCode: 'VND',
      currencySymbol: '₫',
      formatPrice: formatVND,
      budgetRanges: [
        { range: '35.000.000₫ - 80.000.000₫', label: 'Starter Sprint', description: 'Modern business website' },
        { range: '80.000.000₫ - 200.000.000₫', label: 'Full Product Build', description: 'Custom digital app build' },
        { range: '200.000.000₫ - 450.000.000₫', label: 'Enterprise Platform', description: 'AI agents and cloud workflows' },
        { range: '450.000.000₫+', label: 'Dedicated Retainer', description: 'Dedicated partner team' },
      ],
      customMin: 25000000,
      customMax: 800000000,
      customStep: 25000000,
      customDefault: 120000000,
      sliderLabels: { min: '25M₫', mid: '400M₫', max: '800M₫+' },
      locationBadgeText: `Vietnam Pricing (${locDisplay})`,
    };
  }

  // 12. SOUTH ASIA (PK, BD, LK, NP)
  if (code === 'PK') {
    return {
      currencyCode: 'PKR',
      currencySymbol: 'PKR',
      formatPrice: formatPKR,
      budgetRanges: [
        { range: 'PKR 150,000 - PKR 400,000', label: 'Starter Sprint', description: 'Modern business website' },
        { range: 'PKR 400,000 - PKR 1,000,000', label: 'Full Product Build', description: 'Custom web app or mobile product' },
        { range: 'PKR 1,000,000 - PKR 2,200,000', label: 'Enterprise AI & Scale', description: 'AI workflows and system integration' },
        { range: 'PKR 2,200,000+', label: 'Dedicated Retainer', description: 'Continuous product development' },
      ],
      customMin: 100000,
      customMax: 4000000,
      customStep: 100000,
      customDefault: 700000,
      sliderLabels: { min: 'PKR 100k', mid: 'PKR 2M', max: 'PKR 4M+' },
      locationBadgeText: `Pakistan Pricing (${locDisplay})`,
    };
  }

  if (code === 'BD') {
    return {
      currencyCode: 'BDT',
      currencySymbol: '৳',
      formatPrice: formatBDT,
      budgetRanges: [
        { range: '৳60,000 - ৳160,000', label: 'Starter Sprint', description: 'Clean modern website' },
        { range: '৳160,000 - ৳400,000', label: 'Full Product Build', description: 'Custom web app or mobile build' },
        { range: '৳400,000 - ৳900,000', label: 'Enterprise AI & Automation', description: 'Custom automations & APIs' },
        { range: '৳900,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering' },
      ],
      customMin: 50000,
      customMax: 1800000,
      customStep: 50000,
      customDefault: 300000,
      sliderLabels: { min: '৳50k', mid: '৳900k', max: '৳1.8M+' },
      locationBadgeText: `Bangladesh Pricing (${locDisplay})`,
    };
  }

  if (code === 'LK') {
    return {
      currencyCode: 'LKR',
      currencySymbol: 'Rs',
      formatPrice: formatLKR,
      budgetRanges: [
        { range: 'Rs 180,000 - Rs 450,000', label: 'Starter Sprint', description: 'Modern business website' },
        { range: 'Rs 450,000 - Rs 1,100,000', label: 'Full Product Build', description: 'Custom web app or mobile product' },
        { range: 'Rs 1,100,000 - Rs 2,500,000', label: 'Enterprise Platform', description: 'AI agents and systems' },
        { range: 'Rs 2,500,000+', label: 'Dedicated Retainer', description: 'Dedicated partner' },
      ],
      customMin: 120000,
      customMax: 5000000,
      customStep: 100000,
      customDefault: 800000,
      sliderLabels: { min: 'Rs 120k', mid: 'Rs 2.5M', max: 'Rs 5M+' },
      locationBadgeText: `Sri Lanka Pricing (${locDisplay})`,
    };
  }

  if (code === 'NP') {
    return {
      currencyCode: 'NPR',
      currencySymbol: 'NPR',
      formatPrice: formatNPR,
      budgetRanges: [
        { range: 'NPR 60,000 - NPR 150,000', label: 'Starter Sprint', description: 'Clean modern website' },
        { range: 'NPR 150,000 - NPR 380,000', label: 'Full Product Build', description: 'Custom responsive web app' },
        { range: 'NPR 380,000 - NPR 850,000', label: 'Enterprise & AI', description: 'Custom integrations & tools' },
        { range: 'NPR 850,000+', label: 'Dedicated Retainer', description: 'Long term support' },
      ],
      customMin: 40000,
      customMax: 1600000,
      customStep: 40000,
      customDefault: 250000,
      sliderLabels: { min: 'NPR 40k', mid: 'NPR 800k', max: 'NPR 1.6M+' },
      locationBadgeText: `Nepal Pricing (${locDisplay})`,
    };
  }

  // 13. LATIN AMERICA (BR, MX, AR, CO, CL)
  if (code === 'BR') {
    return {
      currencyCode: 'BRL',
      currencySymbol: 'R$',
      formatPrice: formatBRL,
      budgetRanges: [
        { range: 'R$ 8.000 - R$ 20.000', label: 'Starter Sprint', description: 'Site de alta performance e conversão' },
        { range: 'R$ 20.000 - R$ 45.000', label: 'Produto Digital Completo', description: 'Aplicativo web ou mobile personalizado' },
        { range: 'R$ 45.000 - R$ 95.000', label: 'Solução IA & Enterprise', description: 'Automações avançadas e agentes IA' },
        { range: 'R$ 95.000+', label: 'Retainer Dedicado', description: 'Equipe dedicada de desenvolvimento' },
      ],
      customMin: 6000,
      customMax: 180000,
      customStep: 5000,
      customDefault: 30000,
      sliderLabels: { min: 'R$ 6k', mid: 'R$ 90k', max: 'R$ 180k+' },
      locationBadgeText: `Brazil Pricing (${locDisplay})`,
    };
  }

  if (code === 'MX') {
    return {
      currencyCode: 'MXN',
      currencySymbol: 'MX$',
      formatPrice: formatMXN,
      budgetRanges: [
        { range: 'MX$ 35,000 - MX$ 90,000', label: 'Starter Sprint', description: 'Sitio web moderno de alta conversión' },
        { range: 'MX$ 90,000 - MX$ 200,000', label: 'Producto Digital Completo', description: 'App móvil o plataforma web a medida' },
        { range: 'MX$ 200,000 - MX$ 450,000', label: 'Solución IA & Escala', description: 'Agentes IA y automatizaciones avanzadas' },
        { range: 'MX$ 450,000+', label: 'Retainer Dedicado', description: 'Equipo técnico dedicado y soporte' },
      ],
      customMin: 25000,
      customMax: 800000,
      customStep: 25000,
      customDefault: 140000,
      sliderLabels: { min: 'MX$ 25k', mid: 'MX$ 400k', max: 'MX$ 800k+' },
      locationBadgeText: `Mexico Pricing (${locDisplay})`,
    };
  }

  if (code === 'AR') {
    return {
      currencyCode: 'ARS',
      currencySymbol: 'AR$',
      formatPrice: formatARS,
      budgetRanges: [
        { range: 'AR$ 1.500.000 - AR$ 3.800.000', label: 'Starter Sprint', description: 'Sitio web moderno y rápido' },
        { range: 'AR$ 3.800.000 - AR$ 8.500.000', label: 'Producto Digital Completo', description: 'App web o móvil personalizada' },
        { range: 'AR$ 8.500.000 - AR$ 18.000.000', label: 'Solución IA & Escala', description: 'Integraciones complejas y flujos IA' },
        { range: 'AR$ 18.000.000+', label: 'Retainer Dedicado', description: 'Desarrollo continuo dedicado' },
      ],
      customMin: 1000000,
      customMax: 35000000,
      customStep: 1000000,
      customDefault: 6000000,
      sliderLabels: { min: 'AR$ 1M', mid: 'AR$ 18M', max: 'AR$ 35M+' },
      locationBadgeText: `Argentina Pricing (${locDisplay})`,
    };
  }

  if (code === 'CO') {
    return {
      currencyCode: 'COP',
      currencySymbol: 'COL$',
      formatPrice: formatCOP,
      budgetRanges: [
        { range: 'COL$ 6.000.000 - COL$ 15.000.000', label: 'Starter Sprint', description: 'Sitio web moderno de alta conversión' },
        { range: 'COL$ 15.000.000 - COL$ 35.000.000', label: 'Producto Digital Completo', description: 'App móvil o web a medida' },
        { range: 'COL$ 35.000.000 - COL$ 80.000.000', label: 'Solución IA & Escala', description: 'Automatización y agentes IA' },
        { range: 'COL$ 80.000.000+', label: 'Retainer Dedicado', description: 'Desarrollo dedicado continuo' },
      ],
      customMin: 4000000,
      customMax: 150000000,
      customStep: 5000000,
      customDefault: 25000000,
      sliderLabels: { min: 'COL$ 4M', mid: 'COL$ 75M', max: 'COL$ 150M+' },
      locationBadgeText: `Colombia Pricing (${locDisplay})`,
    };
  }

  if (code === 'CL') {
    return {
      currencyCode: 'CLP',
      currencySymbol: 'CLP$',
      formatPrice: formatCLP,
      budgetRanges: [
        { range: 'CLP$ 1.800.000 - CLP$ 4.500.000', label: 'Starter Sprint', description: 'Sitio web moderno y rápido' },
        { range: 'CLP$ 4.500.000 - CLP$ 10.000.000', label: 'Producto Digital Completo', description: 'Aplicación web o móvil a medida' },
        { range: 'CLP$ 10.000.000 - CLP$ 22.000.000', label: 'Solución IA & Escala', description: 'Automatizaciones e inteligencia artificial' },
        { range: 'CLP$ 22.000.000+', label: 'Retainer Dedicado', description: 'Equipo técnico dedicado' },
      ],
      customMin: 1200000,
      customMax: 45000000,
      customStep: 1000000,
      customDefault: 7500000,
      sliderLabels: { min: 'CLP$ 1.2M', mid: 'CLP$ 22M', max: 'CLP$ 45M+' },
      locationBadgeText: `Chile Pricing (${locDisplay})`,
    };
  }

  // 14. AFRICA (ZA, NG, KE, EG)
  if (code === 'ZA') {
    return {
      currencyCode: 'ZAR',
      currencySymbol: 'R',
      formatPrice: formatZAR,
      budgetRanges: [
        { range: 'R 25,000 - R 65,000', label: 'Starter Sprint', description: 'Fast-track high performance build' },
        { range: 'R 65,000 - R 150,000', label: 'Full Product Build', description: 'Custom web app or mobile build' },
        { range: 'R 150,000 - R 320,000', label: 'Enterprise AI & Automation', description: 'Enterprise integrations and AI agents' },
        { range: 'R 320,000+', label: 'Dedicated Retainer', description: 'Dedicated partner engineering' },
      ],
      customMin: 20000,
      customMax: 600000,
      customStep: 20000,
      customDefault: 100000,
      sliderLabels: { min: 'R 20k', mid: 'R 300k', max: 'R 600k+' },
      locationBadgeText: `South Africa Pricing (${locDisplay})`,
    };
  }

  if (code === 'NG') {
    return {
      currencyCode: 'NGN',
      currencySymbol: '₦',
      formatPrice: formatNGN,
      budgetRanges: [
        { range: '₦2,000,000 - ₦5,000,000', label: 'Starter Sprint', description: 'Modern business web app' },
        { range: '₦5,000,000 - ₦12,000,000', label: 'Full Product Build', description: 'Custom mobile app or web platform' },
        { range: '₦12,000,000 - ₦28,000,000', label: 'Enterprise AI Platform', description: 'Advanced AI and custom workflows' },
        { range: '₦28,000,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering pod' },
      ],
      customMin: 1500000,
      customMax: 50000000,
      customStep: 1000000,
      customDefault: 8000000,
      sliderLabels: { min: '₦1.5M', mid: '₦25M', max: '₦50M+' },
      locationBadgeText: `Nigeria Pricing (${locDisplay})`,
    };
  }

  if (code === 'KE') {
    return {
      currencyCode: 'KES',
      currencySymbol: 'KSh',
      formatPrice: (v) => `KSh ${v.toLocaleString('en-KE')}`,
      budgetRanges: [
        { range: 'KSh 200,000 - KSh 500,000', label: 'Starter Sprint', description: 'Modern business website or MVP' },
        { range: 'KSh 500,000 - KSh 1,200,000', label: 'Full Product Build', description: 'Custom web app or mobile app' },
        { range: 'KSh 1,200,000 - KSh 2,800,000', label: 'Enterprise AI & Scale', description: 'AI agents and custom automations' },
        { range: 'KSh 2,800,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering partner' },
      ],
      customMin: 150000,
      customMax: 5000000,
      customStep: 100000,
      customDefault: 800000,
      sliderLabels: { min: 'KSh 150k', mid: 'KSh 2.5M', max: 'KSh 5M+' },
      locationBadgeText: `Kenya Pricing (${locDisplay})`,
    };
  }

  if (code === 'EG') {
    return {
      currencyCode: 'EGP',
      currencySymbol: 'EGP',
      formatPrice: formatEGP,
      budgetRanges: [
        { range: 'EGP 60,000 - EGP 150,000', label: 'Starter Sprint', description: 'Modern high-converting website' },
        { range: 'EGP 150,000 - EGP 350,000', label: 'Full Product Build', description: 'Custom web app or mobile product' },
        { range: 'EGP 350,000 - EGP 800,000', label: 'Enterprise AI & Automation', description: 'Advanced AI and cloud workflows' },
        { range: 'EGP 800,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering team' },
      ],
      customMin: 45000,
      customMax: 1500000,
      customStep: 25000,
      customDefault: 250000,
      sliderLabels: { min: 'EGP 45k', mid: 'EGP 750k', max: 'EGP 1.5M+' },
      locationBadgeText: `Egypt Pricing (${locDisplay})`,
    };
  }

  // 15. OTHER EUROPEAN (PL, TR, RU, IL)
  if (code === 'PL') {
    return {
      currencyCode: 'PLN',
      currencySymbol: 'zł',
      formatPrice: (v) => `${v.toLocaleString('pl-PL')} zł`,
      budgetRanges: [
        { range: '10,000 zł - 25,000 zł', label: 'Starter Sprint', description: 'Nowoczesna strona internetowa' },
        { range: '25,000 zł - 60,000 zł', label: 'Pełny Produkt Cyfrowy', description: 'Dedykowana aplikacja webowa lub mobilna' },
        { range: '60,000 zł - 130,000 zł', label: 'Platforma AI i Skala', description: 'Zaawansowane automatyzacje i agenci AI' },
        { range: '130,000 zł+', label: 'Dedykowany Zespół', description: 'Ciągły rozwój i wsparcie techniczne' },
      ],
      customMin: 8000,
      customMax: 250000,
      customStep: 5000,
      customDefault: 40000,
      sliderLabels: { min: '8k zł', mid: '125k zł', max: '250k zł+' },
      locationBadgeText: `Poland Pricing (${locDisplay})`,
    };
  }

  if (code === 'TR') {
    return {
      currencyCode: 'TRY',
      currencySymbol: '₺',
      formatPrice: formatTRY,
      budgetRanges: [
        { range: '₺40,000 - ₺100,000', label: 'Başlangıç Sprint', description: 'Modern ve hızlı web sitesi' },
        { range: '₺100,000 - ₺250,000', label: 'Tam Dijital Ürün', description: 'Özel web veya mobil uygulama' },
        { range: '₺250,000 - ₺600,000', label: 'Kurumsal Yapay Zeka', description: 'Yapay zeka iş akışları ve bulut mimarisi' },
        { range: '₺600,000+', label: 'Özel İş Ortaklığı', description: 'Sürekli özel mühendislik desteği' },
      ],
      customMin: 30000,
      customMax: 1000000,
      customStep: 20000,
      customDefault: 180000,
      sliderLabels: { min: '₺30k', mid: '₺500k', max: '₺1M+' },
      locationBadgeText: `Turkey Pricing (${locDisplay})`,
    };
  }

  if (code === 'IL') {
    return {
      currencyCode: 'ILS',
      currencySymbol: '₪',
      formatPrice: formatILS,
      budgetRanges: [
        { range: '₪12,000 - ₪30,000', label: 'Starter Sprint', description: 'High precision digital product' },
        { range: '₪30,000 - ₪70,000', label: 'Full Product Build', description: 'Custom web app or React Native build' },
        { range: '₪70,000 - ₪160,000', label: 'Enterprise AI & Scale', description: 'Autonomous AI agents and cloud systems' },
        { range: '₪160,000+', label: 'Dedicated Retainer', description: 'Dedicated engineering partner' },
      ],
      customMin: 10000,
      customMax: 300000,
      customStep: 10000,
      customDefault: 50000,
      sliderLabels: { min: '₪10k', mid: '₪150k', max: '₪300k+' },
      locationBadgeText: `Israel Pricing (${locDisplay})`,
    };
  }

  // 16. GLOBAL / WORLDWIDE DEFAULT (USD)
  return {
    currencyCode: 'USD',
    currencySymbol: '$',
    formatPrice: formatUSD,
    budgetRanges: [
      { range: '$2,500 - $6,000', label: 'Starter Sprint', description: 'Fast MVP or custom modern website' },
      { range: '$6,000 - $15,000', label: 'Core Product Build', description: 'Full-stack application or mobile app' },
      { range: '$15,000 - $35,000', label: 'Advanced System & AI', description: 'Comprehensive AI agents & automation' },
      { range: '$35,000+', label: 'Dedicated Scale', description: 'Dedicated engineering & long-term scale' },
    ],
    customMin: 2000,
    customMax: 60000,
    customStep: 1000,
    customDefault: 10000,
    sliderLabels: { min: '$2,000', mid: '$30,000', max: '$60,000+' },
    locationBadgeText: `International Pricing (${locDisplay})`,
  };
}
