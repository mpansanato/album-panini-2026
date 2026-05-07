'use client';

import { useState } from 'react';
import { useCollectionStore } from '@/store/collectionStore';
import { getCountryProgress } from '@/lib/queries';
import CountryCard from '@/components/CountryCard';

type Sort = 'alpha' | 'pct';

export default function SelecoesPage() {
  const owned = useCollectionStore(s => s.owned);
  const [sort, setSort] = useState<Sort>('alpha');
  const [search, setSearch] = useState('');

  const progress = getCountryProgress(owned);

  const filtered = progress
    .filter(p =>
      p.country.namePT.toLowerCase().includes(search.toLowerCase()) ||
      p.country.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sort === 'alpha'
        ? a.country.namePT.localeCompare(b.country.namePT)
        : b.pct - a.pct
    );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">🌍 Seleções</h1>
        <p className="text-sm text-gray-500">{progress.length} países participantes</p>
      </div>

      <input
        type="search"
        placeholder="Buscar seleção..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
      />

      <div className="flex gap-2">
        <button
          onClick={() => setSort('alpha')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            sort === 'alpha'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          A–Z
        </button>
        <button
          onClick={() => setSort('pct')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            sort === 'pct'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          % Completo
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map(p => (
          <CountryCard key={p.country.code} progress={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 py-8">Nenhuma seleção encontrada.</p>
      )}
    </div>
  );
}
