import { ALL_STICKERS, TEAM_STICKERS, EXTRA_STICKERS, STICKER_MAP } from '@/data/stickers';
import { COUNTRIES, EXTRAS, COUNTRY_MAP } from '@/data/countries';
import type { CountryProgress, Sticker } from '@/types';

export const TOTAL = ALL_STICKERS.length;
export const TOTAL_TEAMS = TEAM_STICKERS.length;
export const TOTAL_EXTRAS = EXTRA_STICKERS.length;

export function getCountries() {
  return COUNTRIES;
}

export function getExtras() {
  return EXTRAS;
}

export function getStickersByCountry(code: string): Sticker[] {
  return ALL_STICKERS.filter(s => s.countryCode === code);
}

export function getTotalOwned(owned: string[]): number {
  return owned.length;
}

export function getGlobalPct(owned: string[]): number {
  return Math.round((owned.length / TOTAL) * 100);
}

export function getMissingStickers(owned: string[], code?: string): Sticker[] {
  const ownedSet = new Set(owned);
  const source = code ? getStickersByCountry(code) : ALL_STICKERS;
  return source.filter(s => !ownedSet.has(s.id));
}

export function getCountryProgress(owned: string[]): CountryProgress[] {
  const ownedSet = new Set(owned);
  return COUNTRIES.map(country => {
    const stickers = getStickersByCountry(country.code);
    const ownedCount = stickers.filter(s => ownedSet.has(s.id)).length;
    return {
      country,
      total: stickers.length,
      owned: ownedCount,
      pct: stickers.length > 0 ? Math.round((ownedCount / stickers.length) * 100) : 0,
    };
  });
}

export function searchById(id: string): Sticker | undefined {
  return STICKER_MAP.get(id.toUpperCase());
}

export function searchByName(query: string): Sticker[] {
  const q = query.toLowerCase();
  return ALL_STICKERS.filter(s => s.playerName.toLowerCase().includes(q));
}

export function getCountryByCode(code: string) {
  return COUNTRY_MAP.get(code);
}
