// app/api/tenants/route.js
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Tenant from '@/models/Tenant';

// GET /api/tenants — fetch all tenants sorted by creation date
export async function GET() {
  try {
    await connectDB();
    const tenants = await Tenant.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: tenants });
  } catch (error) {
    console.error('GET /api/tenants error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST /api/tenants — create a new tenant
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    // Validation
    if (!body.name?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Tenant name is required' },
        { status: 400 }
      );
    }
    if (!body.flat?.toString().trim()) {
      return NextResponse.json(
        { success: false, error: 'Flat number is required' },
        { status: 400 }
      );
    }

    const tenant = await Tenant.create({
      name:    body.name.trim(),
      flat:    body.flat.toString().trim(),
      rent:    Number(body.rent)  || 0,
      upi:     body.upi?.trim()     || '',
      phone:   body.phone?.trim()   || '',
      address: body.address?.trim() || '',
    });

    return NextResponse.json(
      { success: true, data: tenant },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/tenants error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
