// models/Tenant.js
import mongoose from 'mongoose';

const TenantSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true },
    flat:    { type: String, required: true, trim: true },
    rent:    { type: Number, default: 0 },
    upi:     { type: String, trim: true, default: '' },
    phone:   { type: String, trim: true, default: '' },
    address: { type: String, trim: true, default: '' },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Prevent model re-registration in Next.js hot reload
export default mongoose.models.Tenant || mongoose.model('Tenant', TenantSchema);
