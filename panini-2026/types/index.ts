export interface Sticker {
  id: string;
  number: number;
  countryCode: string;
  playerName: string;
}

export interface Country {
  code: string;
  name: string;
  namePT: string;
  flag: string;
}

export interface CountryProgress {
  country: Country;
  total: number;
  owned: number;
  pct: number;
}
