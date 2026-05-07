'use client';

import { useState } from 'react';
import { useCollectionStore } from '@/store/collectionStore';
import { getMissingStickers, getCountries, getExtras } from '@/lib/queries';
import StickerCard from '@/components/StickerCard';

export default function FaltantesPage() {
  const owned = useCollectionStore(s => s.owned);
  const [countryFilter, setCountryFilter] = useState('');

  const countries = getCountries();
  const extras = getExtras();
  const missing = getMissingStickers(owned, countryFilter || undefined);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">📋 Faltantes</h1>
        <p className="text-sm text-gray-500">{missing.length} figurinhas para completar</p>
      </div>

      <select
        value={countryFilter}
        onChange={e => setCountryFilter(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      >
        <option value="">Todas as seleções e extras</option>
        <optgroup label="Seleções">
          {countries.map(c => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.namePT}
            </option>
          ))}
        </optgroup>
        <optgroup label="Extras">
          {extras.map(c => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.namePT}
            </option>
          ))}
        </optgroup>
      </select>

      {missing.length > 0 ? (
        <div className="space-y-2">
          {missing.map(s => (
            <StickerCard key={s.id} sticker={s} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-5xl mb-3">🎉</p>
          <p className="font-bold text-green-700 text-lg">
            {countryFilter ? 'Seção completa!' : 'Álbum completo!'}
          </p>
          <p className="text-sm text-gray-500 mt-1">Parabéns!</p>
        </div>
      )}
    </div>
  );
}
