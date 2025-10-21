// src/utils/countryToFlag.ts
export function countryNameToEmojiFlag(countryName: string): string {
  const countryCodeMap: Record<string, string> = {
    'India': 'IN',
    'United States': 'US',
    'United Kingdom': 'GB',
    'Germany': 'DE',
    'France': 'FR',
    'Canada': 'CA',
    'Australia': 'AU',
    'Japan': 'JP',
    'China': 'CN',
    'Brazil': 'BR',
    'Russia': 'RU',
    'Italy': 'IT',
    'Spain': 'ES',
    'Netherlands': 'NL',
    'South Korea': 'KR',
    'Bangladesh': 'BD',
    'United Arab Emirates': 'AE',
    'Saudi Arabia': 'SA',
    'Nepal':'NP',
    'Sri Lanka':'SL'
    // ➕ Add more countries as needed
  };

  const code = countryCodeMap[countryName];
  if (!code) return ''; // Unknown country

  return code
    .toUpperCase()
    .replace(/./g, char =>
      String.fromCodePoint(0x1f1e6 + char.charCodeAt(0) - 65)
    );
}
