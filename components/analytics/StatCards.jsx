'use client';
// components/analytics/StatCards.jsx
import { inrCompact } from '@/lib/utils';

export default function StatCards({ history, tenants, year }) {
  const totalIncome  = history.reduce((s, h) => s + (h.total       || 0), 0);
  const totalRent    = history.reduce((s, h) => s + (h.rent        || 0), 0);
  const totalElec    = history.reduce((s, h) => s + (h.electricity || 0), 0);
  const months       = new Set(history.map(h => new Date(h.createdAt).getMonth())).size;
  const avgMonthly   = months ? totalIncome / months : 0;

  // Best month
  const perMonth = Array(12).fill(0);
  history.forEach(h => { perMonth[new Date(h.createdAt).getMonth()] += h.total || 0; });
  const maxVal = Math.max(...perMonth);
  const maxIdx = perMonth.indexOf(maxVal);
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const bestMonth = maxVal > 0 ? `${MONTHS[maxIdx]} (${inrCompact(maxVal)})` : '—';

  const cards = [
    { icon: '💰', label: 'Total Income',   value: inrCompact(totalIncome), sub: `${year} total` },
    { icon: '🏠', label: 'Rent Collected', value: inrCompact(totalRent),   sub: 'Flat rent only' },
    { icon: '⚡', label: 'Electricity',    value: inrCompact(totalElec),   sub: 'Charges collected' },
    { icon: '📅', label: 'Avg / Month',    value: inrCompact(avgMonthly),  sub: `${months} active months` },
    { icon: '📋', label: 'Invoices',       value: history.length,          sub: 'Generated this year' },
    { icon: '🏆', label: 'Best Month',     value: bestMonth,               sub: 'Highest income', small: true },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-7">
      {cards.map((c, i) => (
        <div key={i} className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-5
          hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden group">
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r
            from-[#C8571B] to-[#E8A87C] opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="text-[22px] mb-2 block">{c.icon}</span>
          <div className="text-[11px] uppercase tracking-wider text-[#8C8679] font-semibold mb-1">{c.label}</div>
          <div className={`font-serif text-[#1A1611] leading-tight ${c.small ? 'text-[16px]' : 'text-[28px]'}`}>
            {c.value}
          </div>
          <div className="text-[12px] text-[#8C8679] mt-1">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}
