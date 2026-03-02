// models/Invoice.js
import mongoose from 'mongoose';

const InvoiceSchema = new mongoose.Schema(
  {
    tenantId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', default: null },
    name:        { type: String, required: true, trim: true },
    flat:        { type: String, required: true, trim: true },
    rent:        { type: Number, default: 0 },
    electricity: { type: Number, default: 0 },
    units:       { type: Number, default: 0 },
    rate:        { type: Number, default: 8 },
    prev:        { type: Number, default: 0 },
    curr:        { type: Number, default: 0 },
    dues:        { type: Number, default: 0 },
    subtotal:    { type: Number, default: 0 },
    total:       { type: Number, default: 0 },
    from:        { type: String, default: '' },  // YYYY-MM-DD
    to:          { type: String, default: '' },  // YYYY-MM-DD
    upi:         { type: String, default: '' },
    note:        { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Invoice || mongoose.model('Invoice', InvoiceSchema);
