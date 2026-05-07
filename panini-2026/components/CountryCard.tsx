'use client';

import Link from 'next/link';
import ProgressBar from './ProgressBar';
import type { CountryProgress } from '@/types';

interface Props {
  progress: CountryProgress;
}

export default function CountryCard({ progress }: Props) {
  const { country, total, owned, pct } = progress;

  return (
    <Link
      href={`/selecoes/${country.code}`}
      className="block rounded-xl border border-gray-200 bg-white p-4 hover:shadow-md transition-shadow active:scale-95"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{country.flag}</span>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-gray-800 truncate">{country.namePT}</p>
          <p className="text-xs text-gray-500">{owned}/{total} figurinhas</p>
        </div>
        <span
          className={`text-sm font-bold px-2 py-1 rounded-full shrink-0 ${
            pct === 100
              ? 'bg-green-100 text-green-700'
              : pct >= 50
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {pct}%
        </span>
      </div>
      <ProgressBar pct={pct} size="sm" />
    </Link>
  );
}
