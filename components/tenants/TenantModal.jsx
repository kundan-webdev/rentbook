'use client';
// components/tenants/TenantModal.jsx
import { useState, useEffect } from 'react';

const EMPTY = { name: '', flat: '', rent: '', upi: '', phone: '', address: '' };

export default function TenantModal({ isOpen, onClose, onSave, initialData = null }) {
  const [form,   setForm]   = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error,  setError]  = useState('');

  // Sync form when opening with existing data
  useEffect(() => {
    if (isOpen) {
      setForm(initialData
        ? { name: initialData.name || '', flat: initialData.flat || '', rent: initialData.rent || '', upi: initialData.upi || '', phone: initialData.phone || '', address: initialData.address || '' }
        : EMPTY
      );
      setError('');
    }
  }, [isOpen, initialData]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSave = async () => {
    if (!form.name.trim()) { setError('Tenant name is required'); return; }
    if (!form.flat.toString().trim()) { setError('Flat number is required'); return; }
    try {
      setSaving(true);
      setError('');
      await onSave(form);
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-end md:justify-center
      bg-[#1A1611]/55 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}>

      <div className="bg-[#FDFAF4] w-full md:w-[500px] md:max-w-[95vw]
        rounded-t-3xl md:rounded-2xl p-7 max-h-[92vh] overflow-y-auto
        shadow-2xl animate-slideUp md:animate-modalIn">

        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <h2 className="font-serif text-2xl text-[#1A1611]">
            {initialData ? 'Edit Tenant' : 'Add Tenant'}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EDE8DC] text-[#5C5649] hover:bg-[#D4CEC2]
              flex items-center justify-center text-base transition-colors"
          >✕</button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 text-red-700 text-sm px-4 py-2.5 rounded-lg mb-4 font-medium">
            ❌ {error}
          </div>
        )}

        {/* Form Fields */}
        <Field label="Full Name *">
          <input value={form.name} onChange={e => set('name', e.target.value)}
            placeholder="e.g. Rahul Kumar" autoFocus
            className="field-input" />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Flat No. *">
            <input value={form.flat} onChange={e => set('flat', e.target.value)}
              placeholder="e.g. 101" type="number"
              className="field-input" />
          </Field>
          <Field label="Default Rent (₹)">
            <input value={form.rent} onChange={e => set('rent', e.target.value)}
              placeholder="e.g. 5000" type="number"
              className="field-input" />
          </Field>
        </div>

        <Field label="UPI ID">
          <input value={form.upi} onChange={e => set('upi', e.target.value)}
            placeholder="yourname@upi"
            className="field-input" />
        </Field>

        <Field label="WhatsApp Phone">
          <input value={form.phone} onChange={e => set('phone', e.target.value)}
            placeholder="9876543210" type="tel" maxLength={15}
            className="field-input" />
        </Field>

        <Field label="Address / Notes">
          <input value={form.address} onChange={e => set('address', e.target.value)}
            placeholder="e.g. 2nd floor, Building A"
            className="field-input" />
        </Field>

        {/* Actions */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-[#D4CEC2]">
          <button onClick={onClose}
            className="flex-1 py-3 rounded-xl font-semibold bg-[#EDE8DC] text-[#1A1611]
              hover:bg-[#D4CEC2] transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 py-3 rounded-xl font-semibold bg-[#C8571B] text-white
              hover:bg-[#a84515] transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
            {saving ? '⏳ Saving…' : '💾 Save Tenant'}
          </button>
        </div>
      </div>

      <style jsx>{`
        .field-input {
          width: 100%; padding: 11px 14px;
          border: 1.5px solid #D4CEC2; border-radius: 8px;
          font-size: 15px; background: white; outline: none;
          transition: border-color 0.2s;
          font-family: var(--font-sans);
        }
        .field-input:focus { border-color: #C8571B; box-shadow: 0 0 0 3px rgba(200,87,27,0.1); }
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes modalIn { from { transform: scale(0.95) translateY(12px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }
        .animate-slideUp { animation: slideUp 0.28s cubic-bezier(0.34,1.1,0.64,1); }
        .animate-modalIn  { animation: modalIn  0.25s cubic-bezier(0.34,1.1,0.64,1); }
      `}</style>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold text-[#5C5649] uppercase tracking-wider mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
