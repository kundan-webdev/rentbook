'use client';
// app/reminders/page.js
import { useState, useEffect } from 'react';
import AppShell       from '@/components/layout/AppShell';
import ReminderList   from '@/components/reminders/ReminderList';
import { useTenants } from '@/hooks/useTenants';
import { useInvoices }from '@/hooks/useInvoices';
import { useAppToast }from '@/components/layout/AppShell';

function RemindersContent() {
  const toast = useAppToast();
  const { tenants }  = useTenants();
  const { invoices } = useInvoices();
  const [dueDay, setDueDay]     = useState(5);
  const [inputDay, setInputDay] = useState('5');
  const [saving, setSaving]     = useState(false);

  // Load dueDay from API
  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(j => { if (j.success) { setDueDay(j.data.dueDay); setInputDay(String(j.data.dueDay)); } });
  }, []);

  const saveDueDay = async () => {
    const val = Math.max(1, Math.min(28, parseInt(inputDay) || 5));
    try {
      setSaving(true);
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dueDay: val }),
      });
      setDueDay(val);
      setInputDay(String(val));
      toast(`✅ Due day set to ${val}${val===1?'st':val===2?'nd':val===3?'rd':'th'}`);
    } catch (e) {
      toast('❌ ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="mb-7">
        <h1 className="font-serif text-[34px] leading-none text-[#1A1611]">Rent Reminders</h1>
        <p className="text-[#8C8679] text-sm mt-1.5">Track payment status and send WhatsApp reminders</p>
      </div>

      {/* Settings Card */}
      <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-6 mb-5">
        <div className="font-bold text-[17px] text-[#1A1611] mb-1">⚙️ Reminder Settings</div>
        <p className="text-sm text-[#8C8679] mb-5">
          Tenants without an invoice this month show as overdue after this day.
        </p>
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm font-semibold text-[#5C5649]">Rent due on day</span>
          <input
            type="number" min="1" max="28"
            value={inputDay} onChange={e => setInputDay(e.target.value)}
            className="w-16 text-center px-3 py-2 border-[1.5px] border-[#D4CEC2] rounded-xl text-sm
              outline-none focus:border-[#C8571B] bg-white"
          />
          <span className="text-sm text-[#8C8679]">of every month</span>
          <button onClick={saveDueDay} disabled={saving}
            className="px-4 py-2 bg-[#C8571B] text-white text-sm font-semibold rounded-xl
              hover:bg-[#a84515] transition-colors disabled:opacity-60">
            {saving ? '⏳ Saving…' : 'Save Setting'}
          </button>
        </div>
      </div>

      {/* Tenant Status List */}
      <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-6">
        <div className="font-bold text-[17px] text-[#1A1611] mb-1">📋 Tenant Payment Status</div>
        <p className="text-sm text-[#8C8679] mb-5">
          🟢 Paid this month · 🔴 Overdue · ⏳ Pending — Send WhatsApp reminders directly
        </p>
        <ReminderList tenants={tenants} invoices={invoices} dueDay={dueDay} />
      </div>
    </>
  );
}

export default function RemindersPage() {
  return (
    <AppShell>
      <RemindersContent />
    </AppShell>
  );
}
