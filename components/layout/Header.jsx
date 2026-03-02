'use client';
// components/layout/Header.jsx
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/tenants',   label: '👥 Tenants'   },
  { href: '/invoice',   label: '🧾 Invoice'   },
  { href: '/history',   label: '📋 History'   },
  { href: '/analytics', label: '📊 Analytics' },
  { href: '/reminders', label: '🔔 Reminders' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-[#1A1611] text-[#F5F0E8] px-10 py-4 flex items-center justify-between sticky top-0 z-50 shadow-lg">
      {/* Logo */}
      <div>
        <div className="font-serif text-2xl tracking-tight leading-none">
          Rent<span className="text-[#E8A87C]">Book</span>
        </div>
        <div className="text-[10px] text-[#F5F0E8]/40 uppercase tracking-widest mt-0.5 hidden sm:block">
          Rental Invoice System
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-1 flex-wrap" aria-label="Main navigation">
        {NAV_ITEMS.map(({ href, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${active
                  ? 'bg-[#C8571B] text-white'
                  : 'text-[#F5F0E8]/55 hover:bg-white/10 hover:text-[#F5F0E8]/90'
                }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
