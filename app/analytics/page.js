'use client';
// app/analytics/page.js
import { useState, useMemo } from 'react';
import AppShell        from '@/components/layout/AppShell';
import StatCards       from '@/components/analytics/StatCards';
import AnalyticsCharts from '@/components/analytics/AnalyticsCharts';
import TenantBreakdown from '@/components/analytics/TenantBreakdown';
import { useTenants }  from '@/hooks/useTenants';
import { useInvoices } from '@/hooks/useInvoices';

function AnalyticsContent() {
  const { tenants }  = useTenants();
  const { invoices, loading } = useInvoices();

  // Build year list from invoice data
  const years = useMemo(() => {
    const ys = [...new Set(invoices.map(h => new Date(h.createdAt).getFullYear()))].sort((a,b) => b-a);
    if (!ys.length) ys.push(new Date().getFullYear());
    return ys;
  }, [invoices]);

  const [year, setYear] = useState(() => new Date().getFullYear());

  // Filter invoices by selected year
  const filtered = useMemo(
    () => invoices.filter(h => new Date(h.createdAt).getFullYear() === year),
    [invoices, year]
  );

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-end mb-7 flex-wrap gap-3">
        <div>
          <h1 className="font-serif text-[34px] leading-none text-[#1A1611]">Analytics</h1>
          <p className="text-[#8C8679] text-sm mt-1.5">Income trends, tenant breakdowns and monthly stats</p>
        </div>
        <select
          value={year} onChange={e => setYear(Number(e.target.value))}
          className="px-4 py-2.5 border-[1.5px] border-[#D4CEC2] rounded-xl bg-[#FDFAF4] text-sm
            text-[#1A1611] outline-none focus:border-[#C8571B] cursor-pointer"
        >
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      {loading
        ? <div className="text-center py-20 text-[#8C8679]">⏳ Loading analytics…</div>
        : <>
            <StatCards history={filtered} tenants={tenants} year={year} />
            <AnalyticsCharts history={filtered} tenants={tenants} />
            <TenantBreakdown history={filtered} tenants={tenants} />
          </>
      }
    </>
  );
}

export default function AnalyticsPage() {
  return (
    <AppShell>
      <AnalyticsContent />
    </AppShell>
  );
}
