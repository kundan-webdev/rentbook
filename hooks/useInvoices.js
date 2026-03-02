'use client';
// hooks/useInvoices.js
// Custom hook for invoice operations

import { useState, useEffect, useCallback } from 'react';

export function useInvoices(filters = {}) {
  const [invoices, setInvoices] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const fetchInvoices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      // Build query string from filters
      const params = new URLSearchParams();
      if (filters.tenantId) params.set('tenantId', filters.tenantId);
      if (filters.month)    params.set('month', filters.month);

      const url  = `/api/invoices${params.toString() ? '?' + params : ''}`;
      const res  = await fetch(url);
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setInvoices(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters.tenantId, filters.month]);

  useEffect(() => { fetchInvoices(); }, [fetchInvoices]);

  // Save a new invoice to DB
  const saveInvoice = async (data) => {
    const res  = await fetch('/api/invoices', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchInvoices();
    return json.data;
  };

  // Delete invoice
  const deleteInvoice = async (id) => {
    const res  = await fetch(`/api/invoices/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchInvoices();
  };

  // Clear all (delete filtered invoices one by one)
  const clearAll = async () => {
    await Promise.all(invoices.map(inv => deleteInvoice(inv._id)));
  };

  return { invoices, loading, error, fetchInvoices, saveInvoice, deleteInvoice, clearAll };
}
