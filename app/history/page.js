'use client';
// app/history/page.js
import { useState } from 'react';
import AppShell       from '@/components/layout/AppShell';
import HistoryTable   from '@/components/history/HistoryTable';
import { useTenants } from '@/hooks/useTenants';
import { useInvoices } from '@/hooks/useInvoices';
import { useAppToast } from '@/components/layout/AppShell';
import { inr, fmt }   from '@/lib/utils';

function HistoryContent() {
  const toast = useAppToast();
  const { tenants }    = useTenants();
  const { invoices, loading, deleteInvoice, fetchInvoices } = useInvoices();
  const [tenantFilter, setTenantFilter] = useState('');
  const [monthFilter,  setMonthFilter]  = useState('');

  // Apply filters client-side
  let filtered = invoices;
  if (tenantFilter) filtered = filtered.filter(h => h.tenantId === tenantFilter);
  if (monthFilter) {
    const [fy, fm] = monthFilter.split('-').map(Number);
    filtered = filtered.filter(h => {
      const d = new Date(h.createdAt);
      return d.getFullYear() === fy && d.getMonth() + 1 === fm;
    });
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this invoice?')) return;
    try {
      await deleteInvoice(id);
      toast('🗑️ Invoice deleted');
    } catch (e) { toast('❌ ' + e.message); }
  };

  const handleClearAll = async () => {
    if (!confirm('⚠️ Delete ALL invoice history?')) return;
    try {
      await Promise.all(filtered.map(inv => deleteInvoice(inv._id)));
      toast('🗑️ History cleared');
    } catch (e) { toast('❌ ' + e.message); }
  };

  // Export Excel
  const exportExcel = async () => {
    if (!filtered.length) { toast('❌ No data to export'); return; }
    const XLSX = await import('xlsx');
    const rows = filtered.map(h => ({
      Date: new Date(h.createdAt).toLocaleDateString('en-IN'),
      Tenant: h.name, Flat: h.flat,
      'Period From': h.from ? fmt(h.from) : '—', 'Period To': h.to ? fmt(h.to) : '—',
      'Rent (₹)': h.rent || 0, 'Electricity (₹)': h.electricity || 0,
      'Dues (₹)': h.dues || 0, 'Total (₹)': h.total || 0,
    }));
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Invoice History');
    XLSX.writeFile(wb, `rentbook_history_${new Date().toLocaleDateString('en-IN').replace(/\//g, '-')}.xlsx`);
    toast('⬇️ Excel exported!');
  };

  // Export PDF
  const exportPDF = async () => {
    if (!filtered.length) { toast('❌ No data to export'); return; }
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = 210, P = 14;
    doc.setFillColor(26,22,17); doc.rect(0,0,W,22,'F');
    doc.setTextColor(245,240,232); doc.setFont('helvetica','bold'); doc.setFontSize(13);
    doc.text('RentBook — Invoice History Report', P, 14);
    doc.setFont('helvetica','normal'); doc.setFontSize(7);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}`, W-P, 14, {align:'right'});
    let y = 30;
    const cols = ['Date','Tenant','Flat','Period','Rent','Electricity','Dues','Total'];
    const cw   = [22,38,11,34,20,22,16,22];
    let x = P;
    cols.forEach((c,i) => {
      doc.setFillColor(237,232,220); doc.rect(x,y-5,cw[i],7,'F');
      doc.setTextColor(92,86,73); doc.setFontSize(7); doc.setFont('helvetica','bold');
      doc.text(c,x+1.5,y); x+=cw[i];
    });
    y+=5; doc.setFont('helvetica','normal'); doc.setFontSize(8);
    filtered.forEach((h,idx)=>{
      if(y>272){doc.addPage();y=20;}
      x=P; if(idx%2===0){doc.setFillColor(250,248,241);doc.rect(x,y-4,W-P*2,7,'F');}
      doc.setTextColor(26,22,17);
      [new Date(h.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'2-digit'}),
       h.name,String(h.flat),h.from?fmt(h.from):'—',
       `Rs ${(h.rent||0).toLocaleString('en-IN')}`,`Rs ${(h.electricity||0).toLocaleString('en-IN')}`,
       `Rs ${(h.dues||0).toLocaleString('en-IN')}`,`Rs ${(h.total||0).toLocaleString('en-IN')}`
      ].forEach((v,i)=>{doc.text(String(v),x+1.5,y,{maxWidth:cw[i]-3});x+=cw[i];});
      y+=7;
    });
    const grand = filtered.reduce((s,h)=>s+(h.total||0),0);
    y+=4; doc.setDrawColor(26,22,17); doc.line(P,y,W-P,y); y+=6;
    doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.setTextColor(26,22,17);
    doc.text(`Grand Total: Rs ${grand.toLocaleString('en-IN',{minimumFractionDigits:2})}`,W-P,y,{align:'right'});
    doc.save(`rentbook_report_${new Date().toLocaleDateString('en-IN').replace(/\//g,'-')}.pdf`);
    toast('📄 PDF report exported!');
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-end mb-7 flex-wrap gap-3">
        <div>
          <h1 className="font-serif text-[34px] leading-none text-[#1A1611]">Invoice History</h1>
          <p className="text-[#8C8679] text-sm mt-1.5">View, filter and export all saved invoices</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={exportExcel} className="px-4 py-2 bg-[#25D366] text-white text-sm font-semibold rounded-xl hover:bg-[#1da851] transition-colors">⬇ Excel</button>
          <button onClick={exportPDF}   className="px-4 py-2 bg-[#1877F2] text-white text-sm font-semibold rounded-xl hover:bg-[#145dbf] transition-colors">⬇ PDF</button>
          <button onClick={handleClearAll} className="px-4 py-2 bg-red-50 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-100 transition-colors">🗑 Clear</button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select value={tenantFilter} onChange={e => setTenantFilter(e.target.value)}
          className="px-3 py-2.5 border-[1.5px] border-[#D4CEC2] rounded-xl bg-[#FDFAF4] text-sm text-[#1A1611] outline-none focus:border-[#C8571B] cursor-pointer">
          <option value="">All Tenants</option>
          {tenants.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
        </select>
        <input type="month" value={monthFilter} onChange={e => setMonthFilter(e.target.value)}
          className="px-3 py-2.5 border-[1.5px] border-[#D4CEC2] rounded-xl bg-[#FDFAF4] text-sm text-[#1A1611] outline-none focus:border-[#C8571B] cursor-pointer" />
        <button onClick={() => { setTenantFilter(''); setMonthFilter(''); }}
          className="px-4 py-2.5 bg-[#EDE8DC] text-[#1A1611] text-sm font-semibold rounded-xl hover:bg-[#D4CEC2] transition-colors">
          ↺ Reset
        </button>
      </div>

      {loading
        ? <div className="text-center py-16 text-[#8C8679]">⏳ Loading history…</div>
        : <HistoryTable invoices={filtered} tenants={tenants} onDelete={handleDelete} />
      }
    </>
  );
}

export default function HistoryPage() {
  return (
    <AppShell>
      <HistoryContent />
    </AppShell>
  );
}
