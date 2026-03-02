'use client';
// app/invoice/page.js
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AppShell        from '@/components/layout/AppShell';
import InvoiceForm     from '@/components/invoice/InvoiceForm';
import InvoicePreview  from '@/components/invoice/InvoicePreview';
import InvoiceActions  from '@/components/invoice/InvoiceActions';
import { useTenants }  from '@/hooks/useTenants';
import { useInvoices } from '@/hooks/useInvoices';
import { useAppToast } from '@/components/layout/AppShell';

function InvoiceContent() {
  const toast         = useAppToast();
  const searchParams  = useSearchParams();
  const prefillId     = searchParams.get('tenantId') || '';
  const { tenants }   = useTenants();
  const { saveInvoice }= useInvoices();
  const [invoiceData, setInvoiceData] = useState(null);
  const [saving,      setSaving]      = useState(false);

  const handleGenerate = (data) => {
    // Attach tenant phone for WhatsApp
    const t = tenants.find(x => x._id === data.tenantId);
    setInvoiceData({ ...data, tenantPhone: t?.phone || '' });
  };

  const handleSave = async () => {
    if (!invoiceData) return;
    try {
      setSaving(true);
      await saveInvoice(invoiceData);
      toast('💾 Invoice saved to history!');
    } catch (e) {
      toast('❌ ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="mb-7">
        <h1 className="font-serif text-[34px] leading-none text-[#1A1611]">Generate Invoice</h1>
        <p className="text-[#8C8679] text-sm mt-1.5">Fill in the details to create a rent invoice</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-8 items-start">
        {/* Left: Form */}
        <InvoiceForm
          tenants={tenants}
          prefillTenantId={prefillId}
          onGenerate={handleGenerate}
        />

        {/* Right: Preview (sticky on desktop) */}
        <div className="lg:sticky lg:top-[88px]">
          {invoiceData
            ? <>
                <InvoicePreview data={invoiceData} />
                <InvoiceActions data={invoiceData} onSave={handleSave} saving={saving} />
              </>
            : <div className="bg-[#FDFAF4] border border-dashed border-[#D4CEC2] rounded-xl p-16
                text-center text-[#8C8679]">
                <div className="text-5xl mb-4">🧾</div>
                <div className="font-semibold text-[#5C5649] text-base mb-1">Invoice Preview</div>
                <p className="text-sm">Fill the form and click "Generate Invoice"</p>
              </div>
          }
        </div>
      </div>
    </>
  );
}

export default function InvoicePage() {
  return (
    <AppShell>
      <Suspense fallback={<div className="text-center py-20 text-[#8C8679]">Loading…</div>}>
        <InvoiceContent />
      </Suspense>
    </AppShell>
  );
}
