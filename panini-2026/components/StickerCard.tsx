'use client';

import { useCollectionStore } from '@/store/collectionStore';
import type { Sticker } from '@/types';

interface Props {
  sticker: Sticker;
}

export default function StickerCard({ sticker }: Props) {
  const owned = useCollectionStore(s => s.owned);
  const toggleOwned = useCollectionStore(s => s.toggleOwned);
  const isOwned = owned.includes(sticker.id);

  return (
    <button
      onClick={() => toggleOwned(sticker.id)}
      className={`w-full text-left rounded-xl border-2 p-3 transition-all duration-150 active:scale-95 ${
        isOwned
          ? 'border-green-500 bg-green-50'
          : 'border-gray-200 bg-white hover:border-blue-300'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
            isOwned ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-500'
          }`}
        >
          {sticker.number}
        </div>
        <div className="min-w-0 flex-1">
          <p className={`font-semibold text-sm truncate ${isOwned ? 'text-green-800' : 'text-gray-800'}`}>
            {sticker.playerName}
          </p>
          <p className="text-xs text-gray-400">{sticker.id}</p>
        </div>
        <div className="shrink-0 text-lg">{isOwned ? '✅' : '⬜'}</div>
      </div>
    </button>
  );
}
