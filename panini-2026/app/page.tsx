'use client';

import { useCollectionStore } from '@/store/collectionStore';
import { getGlobalPct, getTotalOwned, getCountryProgress, TOTAL } from '@/lib/queries';
import ProgressBar from '@/components/ProgressBar';
import CountryCard from '@/components/CountryCard';
import Link from 'next/link';

export default function DashboardPage() {
  const owned = useCollectionStore(s => s.owned);
  const resetAll = useCollectionStore(s => s.resetAll);

  const totalOwned = getTotalOwned(owned);
  const pct = getGlobalPct(owned);
  const countryProgress = getCountryProgress(owned);
  const top5 = [...countryProgress].sort((a, b) => b.pct - a.pct).slice(0, 5);
  const missing = TOTAL - totalOwned;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">🏆 Álbum Panini</h1>
        <p className="text-sm text-gray-500">Copa do Mundo FIFA 2026</p>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-4xl font-black text-blue-600">{pct}%</p>
            <p className="text-sm text-gray-500 mt-0.5">completo</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-800">{totalOwned}</p>
            <p className="text-xs text-gray-500">de {TOTAL} figurinhas</p>
          </div>
        </div>
        <ProgressBar pct={pct} />
        <div className="flex justify-between mt-3 text-xs text-gray-500">
          <span>✅ {totalOwned} tenho</span>
          <span>📋 {missing} faltam</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/faltantes"
          className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-center hover:bg-orange-100 transition-colors"
        >
          <p className="text-2xl mb-1">📋</p>
          <p className="font-semibold text-orange-700 text-sm">Faltantes</p>
          <p className="text-xl font-bold text-orange-600">{missing}</p>
        </Link>
        <Link
          href="/busca"
          className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center hover:bg-blue-100 transition-colors"
        >
          <p className="text-2xl mb-1">🔍</p>
          <p className="font-semibold text-blue-700 text-sm">Buscar número</p>
          <p className="text-xs text-blue-500 mt-1">Digite qualquer nº</p>
        </Link>
      </div>

      {totalOwned > 0 ? (
        <div>
          <h2 className="font-bold text-gray-700 mb-3">🥇 Mais completas</h2>
          <div className="space-y-2">
            {top5.map(p => (
              <CountryCard key={p.country.code} progress={p} />
            ))}
          </div>
          <Link
            href="/selecoes"
            className="block text-center text-blue-600 text-sm mt-3 font-medium hover:underline"
          >
            Ver todas as seleções →
          </Link>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          <p className="text-5xl mb-3">📦</p>
          <p className="font-semibold">Álbum vazio</p>
          <p className="text-sm mt-1">
            Vá em <strong>Seleções</strong> e marque suas figurinhas!
          </p>
        </div>
      )}

      <div className="border-t border-gray-200 pt-4">
        <button
          onClick={() => {
            if (confirm('Zerar toda a coleção? Esta ação não pode ser desfeita.')) {
              resetAll();
            }
          }}
          className="w-full text-sm text-red-400 hover:text-red-600 py-2 transition-colors"
        >
          Zerar coleção
        </button>
      </div>
    </div>
  );
}
