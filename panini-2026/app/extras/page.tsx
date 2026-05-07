'use client';

import { useState } from 'react';
import { useCollectionStore } from '@/store/collectionStore';
import { getStickersByCountry, getExtras } from '@/lib/queries';
import StickerCard from '@/components/StickerCard';
import ProgressBar from '@/components/ProgressBar';

export default function ExtrasPage() {
  const owned = useCollectionStore(s => s.owned);
  const markAll = useCollectionStore(s => s.markAll);
  const extras = getExtras();
  const [activeSection, setActiveSection] = useState(extras[0].code);

  const ownedSet = new Set(owned);

  const sections = extras.map(section => {
    const stickers = getStickersByCountry(section.code);
    const ownedCount = stickers.filter(s => ownedSet.has(s.id)).length;
    const pct = stickers.length > 0 ? Math.round((ownedCount / stickers.length) * 100) : 0;
    return { section, stickers, ownedCount, pct };
  });

  const active = sections.find(s => s.section.code === activeSection)!;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">⭐ Extras</h1>
        <p className="text-sm text-gray-500">Figurinhas especiais do álbum</p>
      </div>

      <div className="flex gap-2">
        {sections.map(({ section, ownedCount, stickers }) => (
          <button
            key={section.code}
            onClick={() => setActiveSection(section.code)}
            className={`flex-1 rounded-xl border-2 p-3 text-center transition-all ${
              activeSection === section.code
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <p className="text-2xl mb-1">{section.flag}</p>
            <p className={`text-xs font-bold ${activeSection === section.code ? 'text-blue-700' : 'text-gray-600'}`}>
              {section.namePT}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{ownedCount}/{stickers.length}</p>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{active.section.flag}</span>
          <div className="flex-1">
            <h2 className="font-bold text-gray-900">{active.section.namePT}</h2>
            <p className="text-sm text-gray-500">{active.ownedCount}/{active.stickers.length} figurinhas</p>
          </div>
          <span className={`text-lg font-black px-3 py-1 rounded-full ${
            active.pct === 100 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {active.pct}%
          </span>
        </div>
        <ProgressBar pct={active.pct} />
        {active.ownedCount < active.stickers.length && (
          <button
            onClick={() => markAll(active.stickers.map(s => s.id))}
            className="mt-3 w-full text-sm text-blue-600 hover:text-blue-800 font-medium py-1 transition-colors"
          >
            Marcar todas como tenho
          </button>
        )}
      </div>

      <div className="space-y-2">
        {active.stickers.map(s => (
          <StickerCard key={s.id} sticker={s} />
        ))}
      </div>
    </div>
  );
}
