# 🚀 Quick Start Guide

Get the ShieldPro Subscriber System running in 5 minutes!

## Step 1: Setup Supabase Database (Required)

Your Supabase instance is already connected. Now you need to create the tables:

### Option A: Using Supabase Dashboard (Easiest)

1. Go to [Supabase Dashboard](https://supabase.com) → Your Project
2. Click **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy the entire contents of `scripts/01-init-schema.sql`
5. Paste into the query editor
6. Click **Run**
7. ✅ Database is ready!

### Option B: Using SQL File Directly

1. Go to Supabase Dashboard → SQL Editor
2. Click **New Query**
3. Click the folder icon and upload `scripts/01-init-schema.sql`
4. Click **Run**

## Step 2: Start the Application

```bash
# In the project directory
pnpm dev
```

The app will start on `http://localhost:3000`

## Step 3: Test the Complete Flow

### Test User Registration
1. Open http://localhost:3000
2. Click **"Get Started"** button in navbar
3. Click **Sign Up** (goes to `/subscriber/register`)
4. Enter test credentials:
   - Email: `testuser@example.com`
   - Password: `TestPass123!`
5. Click **Sign Up with Email**

### Test KYC Verification
1. Check email for verification link (in Supabase Auth logs)
2. After verification, login to dashboard
3. Automatically redirected to `/subscriber/kyc`
4. Upload any image file
5. Submit

### Test Subscription Selection
1. After KYC, redirected to `/subscriber/subscribe`
2. See 3 plans: Basic, Professional (recommended), Enterprise
3. Click Professional plan
4. Click **Subscribe Now**

### Test Dashboard
1. ✅ Dashboard loads at `/subscriber/dashboard`
2. See:
   - Your profile info
   - Active subscription details
   - Service request buttons

### Test Service Requests
1. Click **Legal Services** card
2. Fill in:
   - Title: "Review contract"
   - Description: "Need help with service agreement"
   - Priority: Normal
3. Click **Submit Request**
4. Request appears in Recent Requests section
5. Repeat for Medical and Insurance services

## Step 4: Test Login Flow

1. Logout from dashboard (top right)
2. Go to http://localhost:3000/subscriber/login
3. Login with your test email
4. Should redirect to dashboard

## Test Accounts

### Pre-created (if you run seed script)
- Email: `subscriber@example.com`
- Password: (Use your own)
- Plan: Professional
- Status: Verified KYC

## What Works Now

✅ User Registration (email)
✅ Email Verification
✅ KYC Document Upload
✅ Subscription Plans
✅ Dashboard
✅ Service Requests (3 types)
✅ User Profile
✅ Authentication & Sessions
✅ Responsive Design
✅ Form Validation

## Key URLs

| Page | URL |
|------|-----|
| Home | `/` |
| Register | `/subscriber/register` |
| Login | `/subscriber/login` |
| KYC | `/subscriber/kyc` |
| Subscribe | `/subscriber/subscribe` |
| Dashboard | `/subscriber/dashboard` |
| Legal Request | `/subscriber/request-service?type=legal` |
| Medical Request | `/subscriber/request-service?type=medical` |
| Insurance Request | `/subscriber/request-service?type=insurance` |

## Troubleshooting

### "Cannot GET /subscriber/..." 
→ Make sure dev server is running with `pnpm dev`

### "User not found" errors
→ Check you're logged in and email is verified in Supabase Auth

### Documents not uploading
→ Check Supabase Storage bucket `kyc-documents` exists

### Plans not loading
→ Verify SQL schema was executed successfully

### Subscription fails
→ Check database RLS policies allow insert

## Next Steps

1. **Setup Payment** - Add Stripe integration
2. **Add Admin Panel** - Manage service requests
3. **Email Notifications** - Confirm submissions
4. **API Routes** - Create backend endpoints
5. **Mobile App** - Build React Native version

## Files Created

```
📁 app/subscriber/
├── register/page.tsx      (User registration)
├── login/page.tsx         (User login)
├── kyc/page.tsx          (KYC document upload)
├── subscribe/page.tsx     (Plan selection)
├── dashboard/page.tsx     (Main dashboard)
└── request-service/page.tsx (Service requests)

📁 lib/
└── supabase.ts           (Supabase client)

📁 scripts/
├── 01-init-schema.sql    (Database schema)
├── 02-seed-dummy-user.sql (Test data)
└── setup-db.js           (Setup script)

📄 SUBSCRIBER_SETUP.md     (Detailed guide)
📄 IMPLEMENTATION_SUMMARY.md (What's included)
📄 QUICK_START.md         (This file)
```

## Support

- **Supabase Docs**: https://supabase.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **React Hook Form**: https://react-hook-form.com
- **Zod Validation**: https://zod.dev

---

**You're all set!** Start the dev server and begin testing. 🎉
