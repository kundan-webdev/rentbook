'use client';
// hooks/useTenants.js
// Custom hook for all tenant CRUD operations with loading/error state

import { useState, useEffect, useCallback } from 'react';

export function useTenants() {
  const [tenants, setTenants]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error,   setError]     = useState(null);

  // Fetch all tenants from API
  const fetchTenants = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res  = await fetch('/api/tenants');
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      setTenants(json.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTenants(); }, [fetchTenants]);

  // Create new tenant
  const createTenant = async (data) => {
    const res  = await fetch('/api/tenants', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchTenants();
    return json.data;
  };

  // Update existing tenant
  const updateTenant = async (id, data) => {
    const res  = await fetch(`/api/tenants/${id}`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(data),
    });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchTenants();
    return json.data;
  };

  // Delete tenant
  const deleteTenant = async (id) => {
    const res  = await fetch(`/api/tenants/${id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);
    await fetchTenants();
  };

  return { tenants, loading, error, fetchTenants, createTenant, updateTenant, deleteTenant };
}
