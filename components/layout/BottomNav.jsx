'use client';
// components/layout/BottomNav.jsx
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/tenants',   icon: '👥', label: 'Tenants'  },
  { href: '/invoice',   icon: '🧾', label: 'Invoice'  },
  { href: '/history',   icon: '📋', label: 'History'  },
  { href: '/analytics', icon: '📊', label: 'Stats'    },
  { href: '/reminders', icon: '🔔', label: 'Remind'   },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1A1611] z-50 shadow-[0_-2px_20px_rgba(0,0,0,0.22)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Mobile navigation"
    >
      <div className="flex justify-around">
        {NAV_ITEMS.map(({ href, icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[9px] font-semibold tracking-wide transition-colors
                ${active ? 'text-[#E8A87C]' : 'text-[#F5F0E8]/45 hover:text-[#F5F0E8]/70'}`}
            >
              <span className="text-[19px] leading-none">{icon}</span>
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
