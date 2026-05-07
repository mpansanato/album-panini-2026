'use client';

import { use } from 'react';
import { useCollectionStore } from '@/store/collectionStore';
import { getStickersByCountry, getCountryByCode } from '@/lib/queries';
import StickerCard from '@/components/StickerCard';
import ProgressBar from '@/components/ProgressBar';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ code: string }>;
}

export default function CountryPage({ params }: Props) {
  const { code } = use(params);
  const owned = useCollectionStore(s => s.owned);
  const markAll = useCollectionStore(s => s.markAll);

  const country = getCountryByCode(code.toUpperCase());
  if (!country) notFound();

  const stickers = getStickersByCountry(code.toUpperCase());
  const ownedSet = new Set(owned);
  const ownedCount = stickers.filter(s => ownedSet.has(s.id)).length;
  const pct = Math.round((ownedCount / stickers.length) * 100);

  function handleMarkAll() {
    markAll(stickers.map(s => s.id));
  }

  return (
    <div className="space-y-4">
      <Link href="/selecoes" className="text-blue-600 text-sm hover:underline">
        ← Seleções
      </Link>

      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-5xl">{country.flag}</span>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{country.namePT}</h1>
            <p className="text-sm text-gray-500">{ownedCount}/{stickers.length} figurinhas</p>
          </div>
          <span
            className={`ml-auto text-lg font-black px-3 py-1 rounded-full ${
              pct === 100
                ? 'bg-green-100 text-green-700'
                : 'bg-blue-100 text-blue-700'
            }`}
          >
            {pct}%
          </span>
        </div>
        <ProgressBar pct={pct} />
        {ownedCount < stickers.length && (
          <button
            onClick={handleMarkAll}
            className="mt-3 w-full text-sm text-blue-600 hover:text-blue-800 font-medium py-1 transition-colors"
          >
            Marcar todas como tenho
          </button>
        )}
      </div>

      <div className="space-y-2">
        {stickers.map(s => (
          <StickerCard key={s.id} sticker={s} />
        ))}
      </div>
    </div>
  );
}
