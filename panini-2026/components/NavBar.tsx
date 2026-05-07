'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/', label: 'Painel', icon: '📊' },
  { href: '/selecoes', label: 'Seleções', icon: '🌍' },
  { href: '/extras', label: 'Extras', icon: '⭐' },
  { href: '/faltantes', label: 'Faltantes', icon: '📋' },
  { href: '/busca', label: 'Busca', icon: '🔍' },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 safe-area-pb">
      <div className="max-w-2xl mx-auto flex">
        {NAV.map(({ href, label, icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center py-2 gap-0.5 text-xs transition-colors ${
                active ? 'text-blue-600' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <span className="text-xl leading-none">{icon}</span>
              <span className={`font-medium ${active ? 'text-blue-600' : ''}`}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
