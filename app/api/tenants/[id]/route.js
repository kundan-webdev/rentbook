// app/api/tenants/[id]/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Tenant from '@/models/Tenant';

// GET /api/tenants/:id
export async function GET(request, { params }) {
  try {
    await connectDB();
    const tenant = await Tenant.findById(params.id);
    if (!tenant) {
      return NextResponse.json(
        { success: false, error: 'Tenant not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: tenant });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT /api/tenants/:id — update tenant
export async function PUT(request, { params }) {
  try {
    await connectDB();
    const body = await request.json();

    if (!body.name?.trim()) {
      return NextResponse.json({ success: false, error: 'Name required' }, { status: 400 });
    }

    const tenant = await Tenant.findByIdAndUpdate(
      params.id,
      {
        name:    body.name.trim(),
        flat:    body.flat?.toString().trim() || '',
        rent:    Number(body.rent)  || 0,
        upi:     body.upi?.trim()     || '',
        phone:   body.phone?.trim()   || '',
        address: body.address?.trim() || '',
      },
      { new: true, runValidators: true }
    );

    if (!tenant) {
      return NextResponse.json({ success: false, error: 'Tenant not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: tenant });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE /api/tenants/:id
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const tenant = await Tenant.findByIdAndDelete(params.id);
    if (!tenant) {
      return NextResponse.json({ success: false, error: 'Tenant not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Tenant deleted' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
