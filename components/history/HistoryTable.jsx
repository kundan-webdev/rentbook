'use client';
// components/history/HistoryTable.jsx
import { inr, fmt } from '@/lib/utils';

export default function HistoryTable({ invoices, tenants, onDelete }) {
  if (!invoices.length) {
    return (
      <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl">
        <div className="text-center py-16 text-[#8C8679]">
          <div className="text-5xl mb-4">📭</div>
          <div className="text-base">No invoices found for the selected filters.</div>
        </div>
      </div>
    );
  }

  // Summary totals
  const sumRent  = invoices.reduce((s, h) => s + (h.rent        || 0), 0);
  const sumElec  = invoices.reduce((s, h) => s + (h.electricity || 0), 0);
  const sumTotal = invoices.reduce((s, h) => s + (h.total       || 0), 0);

  return (
    <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#EDE8DC]">
              {['Date','Tenant','Flat','Period','Rent','Electricity','Dues','Total',''].map((h, i) => (
                <th key={i} className="text-[11px] uppercase tracking-wider text-[#5C5649] font-bold
                  px-4 py-3 text-left whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.map((h, idx) => {
              const tn      = tenants.find(t => t._id === h.tenantId?.toString());
              const deleted = !tn;
              return (
                <tr key={h._id} className={`border-b border-[#EDE8DC] hover:bg-[#F5F0E8] transition-colors
                  ${idx % 2 === 0 ? '' : 'bg-[#FDFAF4]/50'}`}>
                  <td className="px-4 py-3.5 text-[13px] text-[#8C8679] whitespace-nowrap">
                    {new Date(h.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-4 py-3.5 text-sm">
                    <span className="font-semibold text-[#1A1611]">{h.name}</span>
                    {deleted && <span className="text-[11px] text-[#8C8679] ml-1">(deleted)</span>}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#5C5649]">{h.flat}</td>
                  <td className="px-4 py-3.5 text-[12px] text-[#5C5649] leading-snug">
                    {h.from ? <>{fmt(h.from)}<br/>{fmt(h.to)}</> : '—'}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#1A1611]">{inr(h.rent)}</td>
                  <td className="px-4 py-3.5 text-sm text-[#1A1611]">{inr(h.electricity)}</td>
                  <td className={`px-4 py-3.5 text-sm ${(h.dues||0)>0 ? 'text-red-600' : 'text-[#8C8679]'}`}>
                    {inr(h.dues)}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-bold text-[#C8571B]">{inr(h.total)}</td>
                  <td className="px-4 py-3.5">
                    <button onClick={() => onDelete(h._id)}
                      className="px-2.5 py-1 bg-red-50 text-red-600 text-xs font-semibold rounded-lg
                        hover:bg-red-100 transition-colors">✕</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary bar */}
      <div className="bg-[#EDE8DC] px-4 py-3 flex gap-8 flex-wrap border-t border-[#D4CEC2]">
        <SumItem label="Invoices"    value={invoices.length} />
        <SumItem label="Total Rent"  value={inr(sumRent)} />
        <SumItem label="Electricity" value={inr(sumElec)} />
        <SumItem label="Grand Total" value={inr(sumTotal)} accent />
      </div>
    </div>
  );
}

function SumItem({ label, value, accent }) {
  return (
    <div className="text-[13px] text-[#5C5649]">
      {label}:{' '}
      <strong className={accent ? 'text-[#C8571B] text-[15px]' : 'text-[#1A1611] text-[14px]'}>
        {value}
      </strong>
    </div>
  );
}
