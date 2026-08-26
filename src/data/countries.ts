export interface Country {
  code: string;      // ISO code (BJ, FR, SN...)
  name: string;      // French name
  dialCode: string;  // +229, +33, +221...
  flag: string;      // emoji flag
  format: string;    // placeholder format like XX XX XX XX
}

export const COUNTRIES: Country[] = [
  { code: 'BJ', name: 'Bénin', dialCode: '+229', flag: '🇧🇯', format: 'XX XX XX XX' },
  { code: 'TG', name: 'Togo', dialCode: '+228', flag: '🇹🇬', format: 'XX XX XX XX' },
  { code: 'NE', name: 'Niger', dialCode: '+227', flag: '🇳🇪', format: 'XX XX XX XX' },
  { code: 'BF', name: 'Burkina Faso', dialCode: '+226', flag: '🇧🇫', format: 'XX XX XX XX' },
  { code: 'CI', name: "Côte d'Ivoire", dialCode: '+225', flag: '🇨🇮', format: 'XX XX XX XX XX' },
  { code: 'SN', name: 'Sénégal', dialCode: '+221', flag: '🇸🇳', format: 'XX XXX XX XX' },
  { code: 'ML', name: 'Mali', dialCode: '+223', flag: '🇲🇱', format: 'XX XX XX XX' },
  { code: 'CM', name: 'Cameroun', dialCode: '+237', flag: '🇨🇲', format: 'XX XXX XXXX' },
  { code: 'GA', name: 'Gabon', dialCode: '+241', flag: '🇬🇦', format: 'XX XX XX XX' },
  { code: 'CG', name: 'Congo', dialCode: '+242', flag: '🇨🇬', format: 'XX XXX XXXX' },
  { code: 'CD', name: 'RDC', dialCode: '+243', flag: '🇨🇩', format: 'XX XXX XXXX' },
  { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬', format: 'XXX XXX XXXX' },
  { code: 'GH', name: 'Ghana', dialCode: '+233', flag: '🇬🇭', format: 'XX XXX XXXX' },
  { code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪', format: 'XXX XXX XXX' },
  { code: 'ZA', name: 'Afrique du Sud', dialCode: '+27', flag: '🇿🇦', format: 'XX XXX XXXX' },
  { code: 'ET', name: 'Éthiopie', dialCode: '+251', flag: '🇪🇹', format: 'XX XXX XXXX' },
  { code: 'MA', name: 'Maroc', dialCode: '+212', flag: '🇲🇦', format: 'XX XXX XXXX' },
  { code: 'TN', name: 'Tunisie', dialCode: '+216', flag: '🇹🇳', format: 'XX XXX XXX' },
  { code: 'DZ', name: 'Algérie', dialCode: '+213', flag: '🇩🇿', format: 'XXX XX XX XX' },
  { code: 'EG', name: 'Égypte', dialCode: '+20', flag: '🇪🇬', format: 'XX XXXX XXXX' },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷', format: 'X XX XX XX XX' },
  { code: 'BE', name: 'Belgique', dialCode: '+32', flag: '🇧🇪', format: 'XXX XX XX XX' },
  { code: 'CH', name: 'Suisse', dialCode: '+41', flag: '🇨🇭', format: 'XX XXX XX XX' },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦', format: 'XXX XXX XXXX' },
  { code: 'US', name: 'États-Unis', dialCode: '+1', flag: '🇺🇸', format: 'XXX XXX XXXX' },
  { code: 'GB', name: 'Royaume-Uni', dialCode: '+44', flag: '🇬🇧', format: 'XXXX XXXXXX' },
  { code: 'DE', name: 'Allemagne', dialCode: '+49', flag: '🇩🇪', format: 'XXXX XXXXXXX' },
  { code: 'IT', name: 'Italie', dialCode: '+39', flag: '🇮🇹', format: 'XXX XXX XXXX' },
  { code: 'ES', name: 'Espagne', dialCode: '+34', flag: '🇪🇸', format: 'XXX XXX XXX' },
  { code: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹', format: 'XXX XXX XXX' },
  { code: 'CN', name: 'Chine', dialCode: '+86', flag: '🇨🇳', format: 'XXX XXXX XXXX' },
  { code: 'IN', name: 'Inde', dialCode: '+91', flag: '🇮🇳', format: 'XXXXX XXXXX' },
  { code: 'BR', name: 'Brésil', dialCode: '+55', flag: '🇧🇷', format: 'XX XXXXX XXXX' },
];

export function getCountryByCode(code: string): Country | undefined {
  return COUNTRIES.find(c => c.code === code);
}

export function getCountryByDial(dialCode: string): Country | undefined {
  return COUNTRIES.find(c => c.dialCode === dialCode);
}

export function formatPhone(value: string): string {
  // Remove all non-digit chars except leading +
  const digits = value.replace(/[^\d]/g, '');
  return digits;
}
