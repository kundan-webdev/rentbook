'use client';
// components/invoice/InvoicePreview.jsx
import { useEffect, useRef } from 'react';
import { inr, fmt } from '@/lib/utils';

export default function InvoicePreview({ data }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!data?.upi || !canvasRef.current) return;
    // Dynamically load QRious if not loaded
    const loadQR = async () => {
      if (typeof QRious === 'undefined') {
        await new Promise((res, rej) => {
          const s = document.createElement('script');
          s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js';
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
      }
      new window.QRious({
        element: canvasRef.current,
        value: `upi://pay?pa=${encodeURIComponent(data.upi)}&pn=${encodeURIComponent(data.name)}&am=${data.total.toFixed(2)}&cu=INR`,
        size: 160,
      });
    };
    loadQR();
  }, [data?.upi, data?.total]);

  if (!data) return null;

  return (
    <div id="invoiceShell" className="bg-[#FAF8F1] border border-[#D4CEC2] rounded-xl p-8 shadow-lg">

      {/* Header */}
      <div className="flex justify-between items-start pb-5 border-b-2 border-[#1A1611] mb-5">
        <div>
          <div className="font-serif text-[15px] text-[#8C8679]">RentBook</div>
          <div className="text-[11px] text-[#8C8679] mt-0.5">Rental Invoice System</div>
          <div className="text-[12px] text-[#8C8679] mt-1">
            {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>
        <div className="text-right">
          <div className="font-serif text-[30px] leading-none text-[#1A1611]">RENT<br/>INVOICE</div>
        </div>
      </div>

      {/* Tenant / Period Meta */}
      <div className="flex gap-5 flex-wrap mb-5">
        <MetaCell label="Tenant"  value={data.name} />
        <MetaCell label="Flat No." value={data.flat} />
        <MetaCell label="Period"   value={data.from && data.to ? `${fmt(data.from)} – ${fmt(data.to)}` : '—'} small />
      </div>

      {/* Charges Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="text-[10px] uppercase tracking-wider text-[#8C8679] font-semibold pb-1.5 border-b border-[#D4CEC2] text-left">Description</th>
            <th className="text-[10px] uppercase tracking-wider text-[#8C8679] font-semibold pb-1.5 border-b border-[#D4CEC2] text-right">Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 border-b border-[#EDE8DC] text-sm text-[#1A1611]">Flat Rent</td>
            <td className="py-3 border-b border-[#EDE8DC] text-sm font-semibold text-right text-[#1A1611]">{inr(data.rent)}</td>
          </tr>
          <tr>
            <td className="py-3 border-b border-[#EDE8DC] text-sm text-[#1A1611]">
              Electricity Charges
              <div className="text-[11px] text-[#8C8679] mt-1 leading-relaxed">
                Prev: {data.prev} | Curr: {data.curr}<br/>
                Units: {data.units} × ₹{data.rate}/unit
              </div>
            </td>
            <td className="py-3 border-b border-[#EDE8DC] text-sm font-semibold text-right text-[#1A1611]">{inr(data.electricity)}</td>
          </tr>
          <tr>
            <td className="py-3 text-sm font-bold text-[#1A1611]">Subtotal</td>
            <td className="py-3 text-sm font-bold text-right text-[#1A1611]">{inr(data.subtotal)}</td>
          </tr>
        </tbody>
      </table>

      {/* Totals */}
      <table className="w-full border-collapse mt-3">
        <tbody>
          <tr>
            <td className="py-1.5 text-sm text-[#5C5649]">Previous Dues Carried Forward</td>
            <td className="py-1.5 text-sm font-semibold text-right text-[#5C5649]">{inr(data.dues)}</td>
          </tr>
          <tr className="border-t-2 border-[#1A1611]">
            <td className="pt-3 text-[17px] font-bold text-[#1A1611]">Total Payable</td>
            <td className="pt-3 text-[17px] font-bold text-right text-[#1A1611]">{inr(data.total)}</td>
          </tr>
        </tbody>
      </table>

      {/* Note */}
      {data.note && (
        <div className="bg-[#EDE8DC] rounded-lg px-4 py-3 mt-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C8679] block mb-1">Note</span>
          <span className="text-sm text-[#1A1611]">{data.note}</span>
        </div>
      )}

      {/* QR Code */}
      <div className="text-center mt-5 pt-4 border-t border-[#D4CEC2]">
        <div className="text-xs text-[#8C8679] mb-2">📲 Scan &amp; Pay via UPI</div>
        <canvas ref={canvasRef} className="mx-auto" />
        {data.upi && <div className="text-[11px] text-[#8C8679] mt-2 font-mono">{data.upi}</div>}
      </div>

      {/* Footer */}
      <div className="text-[10px] text-center text-[#8C8679] mt-4 pt-3 border-t border-[#D4CEC2] leading-relaxed">
        This invoice is for informational purposes only. — RentBook
      </div>
    </div>
  );
}

function MetaCell({ label, value, small }) {
  return (
    <div className="flex-1 min-w-[80px]">
      <div className="text-[10px] uppercase tracking-wider text-[#8C8679] font-semibold mb-0.5">{label}</div>
      <div className={`font-semibold text-[#1A1611] ${small ? 'text-[13px] leading-snug' : 'text-[14px]'}`}>{value}</div>
    </div>
  );
}
