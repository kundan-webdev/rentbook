// app/api/settings/route.js
// Simple settings stored in DB (dueDay etc.)
// For simplicity we use a single "settings" document pattern

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import mongoose from 'mongoose';

// Inline Settings schema (no separate file needed)
const SettingsSchema = new mongoose.Schema({ key: String, value: mongoose.Schema.Types.Mixed });
const Settings = mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);

export async function GET() {
  try {
    await connectDB();
    const dueDay = await Settings.findOne({ key: 'dueDay' });
    return NextResponse.json({ success: true, data: { dueDay: dueDay?.value || 5 } });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await connectDB();
    const body = await request.json();
    if (body.dueDay !== undefined) {
      await Settings.findOneAndUpdate(
        { key: 'dueDay' },
        { key: 'dueDay', value: Number(body.dueDay) },
        { upsert: true }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
