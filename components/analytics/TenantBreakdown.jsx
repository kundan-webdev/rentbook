'use client';
// components/analytics/TenantBreakdown.jsx
import { inr } from '@/lib/utils';

export default function TenantBreakdown({ history, tenants }) {
  const grandTotal = history.reduce((s, h) => s + (h.total || 0), 0) || 1;

  const sorted = [...tenants]
    .map(t => ({
      ...t,
      income:  history.filter(h => h.tenantId === t._id).reduce((s, h) => s + (h.total || 0), 0),
      count:   history.filter(h => h.tenantId === t._id).length,
    }))
    .sort((a, b) => b.income - a.income);

  if (!sorted.length) {
    return (
      <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-10 text-center text-[#8C8679]">
        No data for this year
      </div>
    );
  }

  return (
    <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl overflow-hidden">
      <div className="bg-[#EDE8DC] px-5 py-3 font-semibold text-[15px] text-[#1A1611] border-b border-[#D4CEC2]">
        🏢 Tenant-wise Breakdown
      </div>
      {sorted.map(t => {
        const pct = Math.round((t.income / grandTotal) * 100);
        return (
          <div key={t._id} className="flex items-center gap-4 px-5 py-4 border-b border-[#EDE8DC] last:border-b-0
            hover:bg-[#F5F0E8] transition-colors flex-wrap md:flex-nowrap">
            <div className="min-w-[140px]">
              <div className="font-semibold text-[14px] text-[#1A1611]">{t.name}</div>
              <div className="text-[12px] text-[#8C8679]">Flat {t.flat} · {t.count} invoice{t.count !== 1 ? 's' : ''}</div>
            </div>
            <div className="flex-1 w-full md:w-auto h-[7px] bg-[#EDE8DC] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#C8571B] to-[#E8A87C] rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="min-w-[110px] text-right">
              <div className="font-bold text-[14px] text-[#1A1611]">{inr(t.income)}</div>
              <div className="text-[11px] text-[#8C8679]">{pct}% of total</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
