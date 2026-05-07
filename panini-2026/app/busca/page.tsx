'use client';

import { useState } from 'react';
import { useCollectionStore } from '@/store/collectionStore';
import { searchById, searchByName, getCountryByCode, TOTAL } from '@/lib/queries';
import StickerCard from '@/components/StickerCard';
import type { Sticker } from '@/types';

export default function BuscaPage() {
  const [input, setInput] = useState('');
  const owned = useCollectionStore(s => s.owned);

  const query = input.trim();
  let results: Sticker[] = [];

  if (query) {
    const byId = searchById(query);
    if (byId) {
      results = [byId];
    } else {
      results = searchByName(query);
    }
  }

  const ownedSet = new Set(owned);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">🔍 Busca</h1>
        <p className="text-sm text-gray-500">{TOTAL} figurinhas no álbum</p>
      </div>

      <input
        type="text"
        placeholder="Ex: BRA-14, Messi, Vinicius..."
        value={input}
        onChange={e => setInput(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-4 text-lg font-medium outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        autoFocus
      />

      {query && results.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p className="text-4xl mb-2">🤷</p>
          <p className="font-medium">Nenhuma figurinha encontrada.</p>
          <p className="text-xs mt-1">Tente: BRA-17, Messi, Haaland</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2">
          {results.map(s => {
            const country = getCountryByCode(s.countryCode);
            const isOwned = ownedSet.has(s.id);
            return (
              <div key={s.id}>
                {country && (
                  <div className="flex items-center gap-2 text-gray-500 text-xs mb-1 px-1">
                    <span>{country.flag}</span>
                    <span>{country.namePT}</span>
                    <span className={`ml-auto font-bold ${isOwned ? 'text-green-600' : 'text-gray-400'}`}>
                      {isOwned ? '✅ Tenho' : '⬜ Não tenho'}
                    </span>
                  </div>
                )}
                <StickerCard sticker={s} />
              </div>
            );
          })}
        </div>
      )}

      {!query && (
        <div className="text-center py-8 text-gray-400">
          <p className="text-5xl mb-3">🎯</p>
          <p className="font-medium">Busque por ID ou nome</p>
          <p className="text-sm mt-1">Ex: BRA-17 → Lionel Messi</p>
        </div>
      )}
    </div>
  );
}
