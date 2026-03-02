'use client';
// components/invoice/InvoiceForm.jsx

import { useState, useEffect } from 'react';

const RENT_PRESETS = [4500, 5000, 5500, 6000, 6500, 7000, 8000, 10000];

function getDefaultDates() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const last = new Date(y, now.getMonth() + 1, 0).getDate();
  return { from: `${y}-${m}-01`, to: `${y}-${m}-${String(last).padStart(2, '0')}` };
}

export default function InvoiceForm({ tenants = [], prefillTenantId = '', onGenerate }) {
  const defaults = getDefaultDates();
  const [form, setForm] = useState({
    tenantId:   prefillTenantId,
    name:       '',
    flat:       '',
    rentSelect: '5000',
    rentCustom: '',
    prev:       '',
    curr:       '',
    rate:       '8',
    dues:       '0',
    from:       defaults.from,
    to:         defaults.to,
    upi:        '',
    note:       '',
  });

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  // Prefill from tenant when tenantId changes
  useEffect(() => {
    if (!form.tenantId) return;
    const t = tenants.find(t => t._id === form.tenantId);
    if (!t) return;
    const rentStr = String(t.rent || '');
    const presetMatch = RENT_PRESETS.includes(Number(rentStr));
    setForm(f => ({
      ...f,
      name:       t.name  || f.name,
      flat:       t.flat  || f.flat,
      upi:        t.upi   || f.upi,
      rentSelect: presetMatch ? rentStr : 'custom',
      rentCustom: presetMatch ? '' : rentStr,
    }));
  }, [form.tenantId]);

  // Prefill if tenantId is passed as prop
  useEffect(() => {
    if (prefillTenantId) set('tenantId', prefillTenantId);
  }, [prefillTenantId]);

  const handleGenerate = () => {
    const { name, flat, rentSelect, rentCustom, prev, curr, rate, dues, from, to, upi, note, tenantId } = form;
    if (!name.trim()) { alert('Please enter tenant name'); return; }
    if (!flat.toString().trim()) { alert('Please enter flat number'); return; }

    const rent        = rentSelect === 'custom' ? Number(rentCustom) || 0 : Number(rentSelect) || 0;
    const units       = Math.max(0, (Number(curr) || 0) - (Number(prev) || 0));
    const electricity = units * (Number(rate) || 8);
    const subtotal    = rent + electricity;
    const total       = subtotal + (Number(dues) || 0);

    onGenerate({
      tenantId, name: name.trim(), flat: flat.toString().trim(),
      rent, electricity, units, rate: Number(rate) || 8,
      prev: Number(prev) || 0, curr: Number(curr) || 0,
      dues: Number(dues) || 0, subtotal, total,
      from, to, upi: upi.trim(), note: note.trim(),
    });
  };

  const isCustom = form.rentSelect === 'custom';

  return (
    <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-2xl p-8">
      <h2 className="font-serif text-2xl text-[#1A1611] mb-6 pb-4 border-b border-[#D4CEC2]">
        Generate Invoice
      </h2>

      {/* Select Tenant */}
      <Field label="Select Saved Tenant">
        <select value={form.tenantId} onChange={e => set('tenantId', e.target.value)} className="fi">
          <option value="">— Manual entry —</option>
          {tenants.map(t => (
            <option key={t._id} value={t._id}>{t.name} (Flat {t.flat})</option>
          ))}
        </select>
      </Field>

      {/* Name + Flat */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Tenant Name">
          <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Rahul Kumar" className="fi" />
        </Field>
        <Field label="Flat No.">
          <input value={form.flat} onChange={e => set('flat', e.target.value)} placeholder="101" type="number" className="fi" />
        </Field>
      </div>

      {/* Rent */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Rent Amount (₹)">
          <select value={form.rentSelect} onChange={e => set('rentSelect', e.target.value)} className="fi">
            {RENT_PRESETS.map(p => <option key={p} value={p}>₹ {p.toLocaleString('en-IN')}</option>)}
            <option value="custom">Custom Amount…</option>
          </select>
        </Field>
        {isCustom && (
          <Field label="Custom Rent (₹)">
            <input value={form.rentCustom} onChange={e => set('rentCustom', e.target.value)} placeholder="Enter amount" type="number" className="fi" />
          </Field>
        )}
      </div>

      {/* Meter */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Prev Month Meter">
          <input value={form.prev} onChange={e => set('prev', e.target.value)} placeholder="e.g. 1200" type="number" className="fi" />
        </Field>
        <Field label="This Month Meter">
          <input value={form.curr} onChange={e => set('curr', e.target.value)} placeholder="e.g. 1280" type="number" className="fi" />
        </Field>
      </div>

      {/* Rate + Dues */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Rate per Unit (₹)">
          <input value={form.rate} onChange={e => set('rate', e.target.value)} type="number" step="0.5" className="fi" />
        </Field>
        <Field label="Previous Dues (₹)">
          <input value={form.dues} onChange={e => set('dues', e.target.value)} type="number" className="fi" />
        </Field>
      </div>

      {/* Period */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Period: From">
          <input value={form.from} onChange={e => set('from', e.target.value)} type="date" className="fi" />
        </Field>
        <Field label="Period: To">
          <input value={form.to} onChange={e => set('to', e.target.value)} type="date" className="fi" />
        </Field>
      </div>

      {/* UPI + Note */}
      <Field label="UPI ID">
        <input value={form.upi} onChange={e => set('upi', e.target.value)} placeholder="yourname@upi" className="fi" />
      </Field>
      <Field label="Note to Tenant (Optional)">
        <input value={form.note} onChange={e => set('note', e.target.value)} placeholder="Please pay by 5th" className="fi" />
      </Field>

      <button onClick={handleGenerate}
        className="w-full mt-2 py-4 bg-[#C8571B] text-white font-semibold text-base rounded-xl
          hover:bg-[#a84515] transition-colors active:scale-[0.98]">
        ⚡ Generate Invoice
      </button>

      <style jsx>{`
        .fi {
          width:100%;padding:11px 14px;border:1.5px solid #D4CEC2;border-radius:8px;
          font-size:15px;background:white;outline:none;transition:border-color 0.2s;
          font-family:var(--font-sans);appearance:none;
        }
        .fi:focus{border-color:#C8571B;box-shadow:0 0 0 3px rgba(200,87,27,0.1);}
      `}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block text-[11px] font-semibold text-[#5C5649] uppercase tracking-wider mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
