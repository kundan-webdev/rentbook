# 🏠 RentBook — Advanced Rental Invoice System

> Next.js 14 · MongoDB Atlas · Tailwind CSS · Deployed on Vercel

---

## ✨ Features

| Feature | Details |
|---|---|
| 👥 Tenant Manager | Add, edit, delete tenant profiles with UPI & WhatsApp |
| 🧾 Invoice Generator | Auto-fill from tenant, custom rent, electricity calc |
| 📄 PDF / PNG Export | Professional A5 invoice with UPI QR code |
| 📲 WhatsApp Share | Pre-formatted invoice message direct to tenant |
| 📋 Invoice History | Filter by tenant & month, Excel + PDF export |
| 📊 Analytics | Charts, KPI cards, tenant-wise breakdown |
| 🔔 Reminders | Overdue detection, WhatsApp rent reminders |
| 📱 Mobile Ready | Bottom nav, responsive, PWA-ready |

---

## 🚀 Local Setup (Step by Step)

### Step 1 — Clone / Extract
```bash
cd rentbook
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — MongoDB Atlas Setup
1. Go to **https://mongodb.com/atlas** → Create free account
2. Create a **free cluster (M0)**
3. **Database Access** → Add user → username + password
4. **Network Access** → Add IP → `0.0.0.0/0` (allow all)
5. **Connect** → Drivers → Copy connection string

### Step 4 — Environment Variables
Rename `.env.local` (already exists) and fill in your MongoDB URI:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/rentbook?retryWrites=true&w=majority
```

> ⚠️ Never commit `.env.local` to GitHub — it's in `.gitignore` already.

### Step 5 — Run Development Server
```bash
npm run dev
```

Open **http://localhost:3000** → redirects to `/tenants`

---

## 🌐 Deploy on Vercel (Free)

### Option A — Vercel CLI (easiest)
```bash
npm install -g vercel
vercel
# Follow prompts: framework = Next.js, auto-detected
```

### Option B — GitHub + Vercel Dashboard
1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial RentBook setup"
   git remote add origin https://github.com/YOUR_USER/rentbook.git
   git push -u origin main
   ```
2. Go to **https://vercel.com** → New Project → Import GitHub repo
3. **Add Environment Variable:**
   - Key:   `MONGODB_URI`
   - Value: your MongoDB Atlas connection string
4. Click **Deploy** → Done! 🎉

---

## 📁 Project Structure

```
rentbook/
├── app/
│   ├── layout.js              ← Root layout (fonts, metadata)
│   ├── globals.css            ← Tailwind + CSS variables
│   ├── page.js                ← Redirects to /tenants
│   ├── tenants/page.js        ← Tenant management
│   ├── invoice/page.js        ← Invoice generator
│   ├── history/page.js        ← Invoice history + export
│   ├── analytics/page.js      ← Charts & KPIs
│   ├── reminders/page.js      ← Rent reminder tracker
│   └── api/
│       ├── tenants/route.js          ← GET all, POST
│       ├── tenants/[id]/route.js     ← GET, PUT, DELETE
│       ├── invoices/route.js         ← GET all, POST
│       ├── invoices/[id]/route.js    ← GET, DELETE
│       └── settings/route.js         ← GET, PUT dueDay
│
├── components/
│   ├── layout/
│   │   ├── AppShell.jsx       ← Header + BottomNav + Toast context
│   │   ├── Header.jsx         ← Desktop navigation
│   │   ├── BottomNav.jsx      ← Mobile bottom bar
│   │   └── Toast.jsx          ← Notification popup
│   ├── tenants/
│   │   ├── TenantCard.jsx     ← Individual tenant card
│   │   └── TenantModal.jsx    ← Add/Edit form modal
│   ├── invoice/
│   │   ├── InvoiceForm.jsx    ← Invoice input form
│   │   ├── InvoicePreview.jsx ← Receipt UI with QR
│   │   └── InvoiceActions.jsx ← PNG/PDF/WhatsApp/Save
│   ├── history/
│   │   └── HistoryTable.jsx   ← Sortable history table
│   ├── analytics/
│   │   ├── StatCards.jsx      ← KPI stat cards
│   │   ├── AnalyticsCharts.jsx← Bar + Donut charts
│   │   └── TenantBreakdown.jsx← Progress bar breakdown
│   └── reminders/
│       └── ReminderList.jsx   ← Per-tenant status + remind
│
├── hooks/
│   ├── useTenants.js          ← CRUD + state for tenants
│   ├── useInvoices.js         ← CRUD + state for invoices
│   └── useToast.js            ← Toast notification hook
│
├── lib/
│   ├── mongodb.js             ← DB connection (cached)
│   └── utils.js               ← inr(), fmt(), message builders
│
├── models/
│   ├── Tenant.js              ← Mongoose schema
│   └── Invoice.js             ← Mongoose schema
│
├── .env.local                 ← 🔒 Your MongoDB URI (don't commit!)
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/tenants` | All tenants |
| POST   | `/api/tenants` | Create tenant |
| PUT    | `/api/tenants/:id` | Update tenant |
| DELETE | `/api/tenants/:id` | Delete tenant |
| GET    | `/api/invoices` | All invoices (supports `?tenantId=&month=`) |
| POST   | `/api/invoices` | Save invoice |
| DELETE | `/api/invoices/:id` | Delete invoice |
| GET    | `/api/settings` | Get dueDay |
| PUT    | `/api/settings` | Update dueDay |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Database:** MongoDB Atlas via Mongoose
- **PDF:** jsPDF
- **Excel:** SheetJS (xlsx)
- **Charts:** Chart.js
- **QR Code:** QRious (CDN)
- **PNG Export:** html2canvas
- **Deployment:** Vercel

---

## 💡 Tips

- **Data is per-device** unless you add authentication (like NextAuth.js)
- **Free MongoDB Atlas** gives 512MB storage — enough for thousands of invoices
- **Vercel free tier** gives 100GB bandwidth/month — more than enough
- To add **login/auth**, integrate `next-auth` with credentials or Google provider

---

Made with ❤️ — RentBook v3.0
