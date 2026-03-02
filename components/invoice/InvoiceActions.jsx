'use client';
// components/invoice/InvoiceActions.jsx
import { buildWhatsAppMessage } from '@/lib/utils';
import { inr, fmt } from '@/lib/utils';

export default function InvoiceActions({ data, onSave, saving }) {
  if (!data) return null;

  const handlePNG = async () => {
    const { default: html2canvas } = await import('html2canvas');
    const shell  = document.getElementById('invoiceShell');
    const canvas = await html2canvas(shell, { backgroundColor: '#FAF8F1', scale: 2 });
    const link   = document.createElement('a');
    link.download = `invoice_${data.name}_${fmt(data.date || new Date())}.png`;
    link.href     = canvas.toDataURL('image/png');
    link.click();
  };

  const handlePDF = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ unit: 'mm', format: 'a5' });
    const W = 148, P = 14;

    doc.setFillColor(250, 248, 241); doc.rect(0, 0, W, 210, 'F');
    doc.setFillColor(26, 22, 17);    doc.rect(0, 0, W, 26, 'F');
    doc.setTextColor(245, 240, 232); doc.setFont('helvetica', 'bold'); doc.setFontSize(14);
    doc.text('RentBook', P, 11);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8);
    doc.text('RENT INVOICE', W - P, 11, { align: 'right' });
    doc.setFontSize(7);
    doc.text(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), W - P, 18, { align: 'right' });

    let y = 36;
    doc.setTextColor(140, 134, 121); doc.setFontSize(7); doc.setFont('helvetica', 'bold');
    doc.text('TENANT', P, y); doc.text('FLAT', 68, y); doc.text('PERIOD', 98, y);
    y += 5; doc.setTextColor(26, 22, 17); doc.setFontSize(10); doc.setFont('helvetica', 'bold');
    doc.text(data.name, P, y); doc.text(String(data.flat), 68, y);
    doc.setFontSize(8); doc.setFont('helvetica', 'normal');
    if (data.from) doc.text(`${fmt(data.from)} –\n${fmt(data.to)}`, 98, y);

    y += 10; doc.setDrawColor(212, 206, 194); doc.setLineWidth(0.3); doc.line(P, y, W - P, y);
    y += 7; doc.setFillColor(237, 232, 220); doc.rect(P, y - 5, W - P * 2, 7, 'F');
    doc.setTextColor(92, 86, 73); doc.setFontSize(7); doc.setFont('helvetica', 'bold');
    doc.text('DESCRIPTION', P + 2, y); doc.text('AMOUNT', W - P - 2, y, { align: 'right' });

    y += 8; doc.setFont('helvetica', 'normal'); doc.setTextColor(26, 22, 17);
    [['Flat Rent', inr(data.rent)], [`Electricity (${data.units}u × ₹${data.rate})`, inr(data.electricity)]].forEach(r => {
      doc.setFontSize(9); doc.text(r[0], P + 2, y); doc.text(r[1], W - P - 2, y, { align: 'right' }); y += 7;
    });

    doc.setDrawColor(212, 206, 194); doc.line(P, y - 3, W - P, y - 3);
    doc.setFont('helvetica', 'bold'); doc.text('Subtotal', P + 2, y); doc.text(inr(data.subtotal), W - P - 2, y, { align: 'right' }); y += 9;
    doc.setDrawColor(26, 22, 17); doc.setLineWidth(0.5); doc.line(P, y, W - P, y); y += 6;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(92, 86, 73);
    doc.text('Previous Dues', P + 2, y); doc.text(inr(data.dues), W - P - 2, y, { align: 'right' }); y += 9;
    doc.setFillColor(26, 22, 17); doc.rect(P, y - 6, W - P * 2, 11, 'F');
    doc.setTextColor(245, 240, 232); doc.setFont('helvetica', 'bold'); doc.setFontSize(11);
    doc.text('TOTAL PAYABLE', P + 4, y + 1); doc.text(inr(data.total), W - P - 4, y + 1, { align: 'right' }); y += 12;

    if (data.note) {
      y += 4; doc.setFillColor(237, 232, 220); doc.rect(P, y - 4, W - P * 2, 12, 'F');
      doc.setTextColor(92, 86, 73); doc.setFontSize(7); doc.setFont('helvetica', 'bold'); doc.text('NOTE', P + 3, y);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(26, 22, 17);
      doc.text(data.note, P + 3, y + 5, { maxWidth: W - P * 2 - 6 }); y += 16;
    }

    if (data.upi) {
      y += 4;
      const cvs = document.createElement('canvas');
      new window.QRious({ element: cvs, value: `upi://pay?pa=${encodeURIComponent(data.upi)}&pn=${encodeURIComponent(data.name)}&am=${data.total.toFixed(2)}&cu=INR`, size: 120 });
      const sz = 28, qx = (W - sz) / 2;
      doc.setTextColor(140, 134, 121); doc.setFontSize(7); doc.text('Scan to Pay via UPI', W / 2, y, { align: 'center' });
      y += 3; doc.addImage(cvs.toDataURL('image/png'), 'PNG', qx, y, sz, sz);
      y += sz + 4; doc.setFontSize(7); doc.text(data.upi, W / 2, y, { align: 'center' });
    }

    doc.setDrawColor(212, 206, 194); doc.line(P, 198, W - P, 198);
    doc.setTextColor(140, 134, 121); doc.setFontSize(6); doc.setFont('helvetica', 'normal');
    doc.text('This invoice is for informational purposes only. — RentBook', W / 2, 204, { align: 'center' });
    doc.save(`invoice_${data.name.replace(/\s+/g, '_')}.pdf`);
  };

  const handleWhatsApp = (phone) => {
    const msg = buildWhatsAppMessage(data);
    const ph  = phone?.replace(/\D/g, '') || '';
    const url = ph ? `https://wa.me/91${ph}?text=${encodeURIComponent(msg)}`
                   : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="flex gap-2 mt-3 flex-wrap">
      <button onClick={handlePNG}
        className="flex-1 min-w-[80px] py-2.5 px-3 bg-[#C8571B] text-white text-sm font-semibold rounded-xl
          hover:bg-[#a84515] transition-colors min-h-[44px]">
        ⬇ PNG
      </button>
      <button onClick={handlePDF}
        className="flex-1 min-w-[80px] py-2.5 px-3 bg-[#1877F2] text-white text-sm font-semibold rounded-xl
          hover:bg-[#145dbf] transition-colors min-h-[44px]">
        📄 PDF
      </button>
      <button onClick={() => handleWhatsApp(data.tenantPhone)}
        className="flex-1 min-w-[80px] py-2.5 px-3 bg-[#25D366] text-white text-sm font-semibold rounded-xl
          hover:bg-[#1da851] transition-colors min-h-[44px]">
        📲 WhatsApp
      </button>
      <button onClick={onSave} disabled={saving}
        className="flex-1 min-w-[80px] py-2.5 px-3 bg-[#EDE8DC] text-[#1A1611] text-sm font-semibold rounded-xl
          hover:bg-[#D4CEC2] transition-colors min-h-[44px] disabled:opacity-60">
        {saving ? '⏳' : '💾 Save'}
      </button>
    </div>
  );
}
