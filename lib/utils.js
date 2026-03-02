// lib/utils.js
// Shared utility functions used across components and API routes

/**
 * Format a number as Indian Rupee string with 2 decimal places
 * @param {number} n
 * @returns {string}  e.g. "₹5,000.00"
 */
export function inr(n) {
  return '₹' + (n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 });
}

/**
 * Format a number as compact Indian Rupee (e.g. ₹12k, ₹1.5L)
 * @param {number} n
 * @returns {string}
 */
export function inrCompact(n) {
  if (!n) return '₹0';
  if (n >= 100000) return '₹' + (n / 100000).toFixed(1) + 'L';
  if (n >= 1000)   return '₹' + Math.round(n / 1000) + 'k';
  return '₹' + Math.round(n);
}

/**
 * Format a date string or Date object to Indian locale format
 * @param {string|Date} d
 * @returns {string}  e.g. "1 Mar 2026"
 */
export function fmt(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}

/**
 * Format a full date (long month name)
 * @param {string|Date} d
 * @returns {string}  e.g. "1 March 2026"
 */
export function fmtLong(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
}

/**
 * Generate a WhatsApp invoice message string
 * @param {object} invoice
 * @returns {string}
 */
export function buildWhatsAppMessage(invoice) {
  const { name, flat, from, to, rent, electricity, units, rate, dues, total, upi, note } = invoice;
  return (
    `🏠 *Rent Invoice — RentBook*\n\n` +
    `*Tenant:* ${name}\n` +
    `*Flat No:* ${flat}\n` +
    `*Period:* ${fmt(from)} – ${fmt(to)}\n\n` +
    `📋 *Charges Breakdown*\n` +
    `• Flat Rent: ${inr(rent)}\n` +
    `• Electricity: ${inr(electricity)} (${units} units × ₹${rate})\n` +
    `• Previous Dues: ${inr(dues)}\n\n` +
    `💰 *Total Payable: ${inr(total)}*\n\n` +
    `📲 Pay via UPI: ${upi || '—'}` +
    (note ? `\n\n📝 ${note}` : '')
  );
}

/**
 * Build a WhatsApp reminder message for a tenant
 * @param {object} tenant
 * @param {number} dueDay
 * @returns {string}
 */
export function buildReminderMessage(tenant, dueDay) {
  const monthStr = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const rentStr  = tenant.rent ? `₹${parseInt(tenant.rent).toLocaleString('en-IN')}` : 'the agreed amount';
  const suffix   = dueDay === 1 ? 'st' : dueDay === 2 ? 'nd' : dueDay === 3 ? 'rd' : 'th';

  return (
    `🏠 *Rent Reminder — RentBook*\n\n` +
    `Dear ${tenant.name},\n\n` +
    `This is a friendly reminder that your rent for *${monthStr}* is due by the *${dueDay}${suffix}*.\n\n` +
    `🏢 Flat No: ${tenant.flat}\n` +
    `💰 Rent Amount: ${rentStr}\n` +
    (tenant.upi ? `📲 UPI ID: ${tenant.upi}\n` : '') +
    `\nPlease make the payment at your earliest convenience.\n\nThank you! 🙏`
  );
}

/**
 * Get ordinal suffix for a number (1st, 2nd, 3rd, 4th...)
 * @param {number} n
 * @returns {string}
 */
export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/**
 * Check if a tenant has paid this month based on invoice history
 * @param {string} tenantId
 * @param {Array} invoices
 * @returns {boolean}
 */
export function paidThisMonth(tenantId, invoices) {
  const today = new Date();
  return invoices.some(inv => {
    if (inv.tenantId !== tenantId) return false;
    const d = new Date(inv.date);
    return d.getFullYear() === today.getFullYear() && d.getMonth() === today.getMonth();
  });
}
