'use client';
// components/reminders/ReminderList.jsx
import { useRouter } from 'next/navigation';
import { buildReminderMessage } from '@/lib/utils';

export default function ReminderList({ tenants, invoices, dueDay }) {
  const router = useRouter();
  const today  = new Date();

  if (!tenants.length) {
    return (
      <div className="text-center py-12 text-[#8C8679]">
        <div className="text-5xl mb-3">👥</div>
        <div className="font-semibold text-base text-[#5C5649] mb-1">No tenants added yet</div>
        <p className="text-sm">Go to the Tenants tab and add your tenants first.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {tenants.map(t => {
        const lastInv = invoices.find(i => i.tenantId === t._id);
        const lastDate = lastInv ? new Date(lastInv.createdAt) : null;
        const paidThisMonth = lastDate &&
          lastDate.getFullYear() === today.getFullYear() &&
          lastDate.getMonth()    === today.getMonth();
        const isOverdue = !paidThisMonth && today.getDate() >= dueDay;

        const cardBorder = paidThisMonth ? 'border-l-4 border-l-emerald-500'
          : isOverdue ? 'border-l-4 border-l-red-500' : '';

        const statusBadge = paidThisMonth
          ? <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">✅ Paid This Month</span>
          : isOverdue
            ? <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full">⚠️ Overdue</span>
            : <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full">⏳ Pending</span>;

        const lastInvText = lastDate
          ? `Last invoice: ${lastDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`
          : 'No invoices yet';

        const handleRemind = () => {
          if (!t.phone) return;
          const msg = buildReminderMessage(t, dueDay);
          const ph  = t.phone.replace(/\D/g, '');
          window.open(`https://wa.me/91${ph}?text=${encodeURIComponent(msg)}`, '_blank');
        };

        return (
          <div key={t._id}
            className={`flex items-center justify-between gap-4 p-5 bg-[#F5F0E8]
              border border-[#D4CEC2] rounded-xl hover:border-[#C8571B] transition-all
              flex-wrap md:flex-nowrap ${cardBorder}`}>

            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-full bg-[#1A1611] text-[#F5F0E8] flex items-center justify-center
                font-serif text-lg flex-shrink-0">
                {t.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-bold text-[15px] text-[#1A1611]">{t.name}</div>
                <div className="text-[12px] text-[#8C8679] mt-0.5 leading-relaxed">
                  🏢 Flat {t.flat}
                  {t.rent ? ` · ₹${parseInt(t.rent).toLocaleString('en-IN')}/mo` : ''}
                  {t.phone ? ` · 📱 ${t.phone}` : ' · ⚠️ No phone saved'}<br/>
                  {lastInvText}
                </div>
                <div className="mt-2">{statusBadge}</div>
              </div>
            </div>

            <div className="flex gap-2 flex-shrink-0 w-full md:w-auto">
              {t.phone && (
                <button onClick={handleRemind}
                  className="flex-1 md:flex-none py-2 px-4 bg-[#25D366] text-white text-sm font-semibold
                    rounded-xl hover:bg-[#1da851] transition-colors min-h-[40px]">
                  📲 Remind
                </button>
              )}
              <button onClick={() => router.push(`/invoice?tenantId=${t._id}`)}
                className="flex-1 md:flex-none py-2 px-4 bg-[#C8571B] text-white text-sm font-semibold
                  rounded-xl hover:bg-[#a84515] transition-colors min-h-[40px]">
                🧾 Invoice
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
