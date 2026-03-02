'use client';
// app/tenants/page.js
import { useState } from 'react';
import AppShell       from '@/components/layout/AppShell';
import TenantCard     from '@/components/tenants/TenantCard';
import TenantModal    from '@/components/tenants/TenantModal';
import { useTenants } from '@/hooks/useTenants';
import { useInvoices } from '@/hooks/useInvoices';
import { useAppToast } from '@/components/layout/AppShell';
import { paidThisMonth } from '@/lib/utils';

function TenantsContent() {
  const toast = useAppToast();
  const { tenants, loading, createTenant, updateTenant, deleteTenant } = useTenants();
  const { invoices } = useInvoices();
  const [modalOpen,  setModalOpen]  = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const dueDay = 5; // could be fetched from settings API

  const handleEdit = (tenant) => {
    setEditTarget(tenant);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this tenant? Invoice history will remain.')) return;
    try {
      await deleteTenant(id);
      toast('🗑️ Tenant deleted');
    } catch (e) {
      toast('❌ ' + e.message);
    }
  };

  const handleSave = async (form) => {
    if (editTarget) {
      await updateTenant(editTarget._id, form);
      toast('✅ Tenant updated!');
    } else {
      await createTenant(form);
      toast('✅ Tenant added!');
    }
    setEditTarget(null);
  };

  return (
    <>
      {/* Page Header */}
      <div className="flex justify-between items-end mb-7 flex-wrap gap-3">
        <div>
          <h1 className="font-serif text-[34px] leading-none text-[#1A1611]">Tenants</h1>
          <p className="text-[#8C8679] text-sm mt-1.5">Manage all your tenant profiles in one place</p>
        </div>
        <button
          onClick={() => { setEditTarget(null); setModalOpen(true); }}
          className="px-5 py-2.5 bg-[#C8571B] text-white font-semibold rounded-xl
            hover:bg-[#a84515] transition-all hover:-translate-y-0.5 hover:shadow-lg text-sm"
        >
          + Add Tenant
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {[1,2,3].map(i => (
            <div key={i} className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-6 animate-pulse">
              <div className="h-12 w-12 rounded-full bg-[#EDE8DC] mb-3" />
              <div className="h-4 bg-[#EDE8DC] rounded w-3/4 mb-2" />
              <div className="h-3 bg-[#EDE8DC] rounded w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !tenants.length && (
        <div className="text-center py-24 text-[#8C8679]">
          <div className="text-6xl mb-5">🏘️</div>
          <div className="font-serif text-2xl text-[#5C5649] mb-2">No Tenants Yet</div>
          <p className="text-base mb-6">Click "Add Tenant" to get started</p>
          <button
            onClick={() => { setEditTarget(null); setModalOpen(true); }}
            className="px-6 py-3 bg-[#C8571B] text-white font-semibold rounded-xl hover:bg-[#a84515] transition-colors"
          >
            + Add First Tenant
          </button>
        </div>
      )}

      {/* Tenant Cards Grid */}
      {!loading && tenants.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {tenants.map(t => {
            const count   = invoices.filter(h => h.tenantId === t._id).length;
            const isPaid  = paidThisMonth(t._id, invoices);
            const today   = new Date();
            const isOD    = !isPaid && today.getDate() >= dueDay;
            return (
              <TenantCard
                key={t._id}
                tenant={t}
                invoiceCount={count}
                isPaid={isPaid}
                isOverdue={isOD}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <TenantModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null); }}
        onSave={handleSave}
        initialData={editTarget}
      />
    </>
  );
}

export default function TenantsPage() {
  return (
    <AppShell>
      <TenantsContent />
    </AppShell>
  );
}
