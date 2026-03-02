'use client';
// components/tenants/TenantCard.jsx
import { useRouter } from 'next/navigation';

export default function TenantCard({ tenant, invoiceCount, isPaid, isOverdue, onEdit, onDelete }) {
  const router = useRouter();

  return (
    <article className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-6 relative overflow-hidden
      transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl group">

      {/* Top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C8571B] to-[#E8A87C]" />

      {/* Invoice count badge */}
      <span className="absolute top-4 right-4 bg-[#EDE8DC] text-[#5C5649] text-xs font-semibold px-2.5 py-0.5 rounded-full">
        {invoiceCount} invoice{invoiceCount !== 1 ? 's' : ''}
      </span>

      {/* Avatar + Name */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-[#1A1611] text-[#F5F0E8] flex items-center justify-center
          font-serif text-xl flex-shrink-0">
          {tenant.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="font-semibold text-[17px] text-[#1A1611]">{tenant.name}</div>
          <div className="text-[13px] text-[#8C8679]">🏢 Flat {tenant.flat}</div>
        </div>
      </div>

      {tenant.upi     && <div className="text-[12px] text-[#8C8679] font-mono mt-1 truncate">UPI: {tenant.upi}</div>}
      {tenant.phone   && <div className="text-[12px] text-[#8C8679] mt-0.5">📱 {tenant.phone}</div>}
      {tenant.address && <div className="text-[12px] text-[#8C8679] mt-0.5 truncate">📍 {tenant.address}</div>}

      {/* Status badge */}
      <div className="mt-3">
        {isPaid
          ? <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">✅ Paid This Month</span>
          : isOverdue
            ? <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full">⚠️ Rent Overdue</span>
            : <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">⏳ Pending</span>
        }
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4 flex-wrap">
        <button
          onClick={() => router.push(`/invoice?tenantId=${tenant._id}`)}
          className="flex-1 btn-primary text-sm py-2 px-3 rounded-lg font-semibold bg-[#C8571B] text-white
            hover:bg-[#a84515] transition-all min-h-[38px]"
        >
          🧾 Invoice
        </button>
        <button
          onClick={() => onEdit(tenant)}
          className="flex-1 btn-secondary text-sm py-2 px-3 rounded-lg font-semibold bg-[#EDE8DC] text-[#1A1611]
            hover:bg-[#D4CEC2] transition-all min-h-[38px]"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(tenant._id)}
          className="text-sm py-2 px-3 rounded-lg font-semibold bg-red-50 text-red-600
            hover:bg-red-100 transition-all min-h-[38px]"
        >
          ✕
        </button>
      </div>
    </article>
  );
}
