// app/api/invoices/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Invoice from '@/models/Invoice';

// GET /api/invoices — fetch all invoices, newest first
// Supports query params: ?tenantId=xxx&month=2026-03
export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const tenantId = searchParams.get('tenantId');
    const month    = searchParams.get('month'); // format: "YYYY-MM"

    const query = {};
    if (tenantId) query.tenantId = tenantId;

    let invoices = await Invoice.find(query).sort({ createdAt: -1 });

    // Filter by month if provided
    if (month) {
      const [y, m] = month.split('-').map(Number);
      invoices = invoices.filter(inv => {
        const d = new Date(inv.createdAt);
        return d.getFullYear() === y && d.getMonth() + 1 === m;
      });
    }

    return NextResponse.json({ success: true, data: invoices });
  } catch (error) {
    console.error('GET /api/invoices error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/invoices — save a new invoice
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    if (!body.name?.trim()) {
      return NextResponse.json({ success: false, error: 'Tenant name is required' }, { status: 400 });
    }

    const invoice = await Invoice.create({
      tenantId:    body.tenantId    || null,
      name:        body.name.trim(),
      flat:        body.flat?.toString().trim() || '',
      rent:        Number(body.rent)        || 0,
      electricity: Number(body.electricity) || 0,
      units:       Number(body.units)       || 0,
      rate:        Number(body.rate)        || 8,
      prev:        Number(body.prev)        || 0,
      curr:        Number(body.curr)        || 0,
      dues:        Number(body.dues)        || 0,
      subtotal:    Number(body.subtotal)    || 0,
      total:       Number(body.total)       || 0,
      from:        body.from  || '',
      to:          body.to    || '',
      upi:         body.upi?.trim()  || '',
      note:        body.note?.trim() || '',
    });

    return NextResponse.json({ success: true, data: invoice }, { status: 201 });
  } catch (error) {
    console.error('POST /api/invoices error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
