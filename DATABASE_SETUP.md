# Database Setup Guide - ShieldPro Subscriber System

## Quick Start (2 minutes)

### Step 1: Set the Admin Secret Key

Add this to your `.env.local` file:
```
ADMIN_SECRET_KEY=your-secure-secret-key-here
```

Or add it to Vercel project settings:
1. Go to Settings → Environment Variables
2. Add `ADMIN_SECRET_KEY` with any secure value

### Step 2: Run the Database Setup

1. Open http://localhost:3000/admin/setup in your browser
2. Enter the ADMIN_SECRET_KEY you set above
3. Click "Initialize Database"

### Step 3: Test the Subscriber Flow

After setup, you'll receive test credentials:
- **Email**: demo@shieldpro.com
- **Password**: Demo@123456

Follow this flow:
1. Go to `/subscriber/login`
2. Login with the test credentials
3. You'll be redirected to the dashboard
4. Explore all features (view profile, manage subscription, request services)

---

## What Gets Created

### Database Tables

**1. users**
- Extended from Supabase Auth
- Stores user profile information
- Email, phone, name, avatar

**2. kyc_documents**
- Stores KYC verification documents
- Document types: national_id, passport, driver_license
- Verification status tracking
- File URLs for uploaded documents

**3. subscription_plans**
- Pre-configured plans: Basic, Professional, Enterprise
- Features, price, request limits
- Monthly billing

**4. user_subscriptions**
- Links users to their subscription plans
- Active/cancelled/expired status
- Renewal dates
- One subscription per user per plan

**5. service_requests**
- Legal, Medical, Insurance service requests
- Status tracking (pending, in_progress, completed)
- Priority levels (low, normal, high)
- File attachments support

### Default Subscription Plans

| Plan | Price | Legal | Medical | Insurance | Support |
|------|-------|-------|---------|-----------|---------|
| Basic | $29.99/mo | 2 | 2 | 2 | Email |
| Professional | $79.99/mo | 10 | 10 | 10 | Priority |
| Enterprise | $199.99/mo | Unlimited | Unlimited | Unlimited | 24/7 |

### Test User

- **Email**: demo@shieldpro.com
- **Password**: Demo@123456
- **Subscription**: Professional Plan (Active)
- **KYC Status**: Verified
- **Phone**: +1234567890

---

## Testing the Subscriber Flow

### Dashboard View
- Profile information card
- Current subscription details with renewal date
- Quick access to services
- Recent service requests history

### Request Services
- Three service types available:
  - **Legal**: Contracts, consultations, legal advice
  - **Medical**: Doctor consultations, referrals, health advice
  - **Insurance**: Claims assistance, policy review
- Priority levels: Low, Normal, High
- Real-time status tracking

### Service Request Statuses
- **Pending**: New request, awaiting assignment
- **In Progress**: Being handled by service provider
- **Completed**: Service request fulfilled
- **Cancelled**: Request was cancelled

---

## Environment Variables Required

```env
# Supabase (auto-configured)
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Admin setup
ADMIN_SECRET_KEY=your-secret-key
```

---

## Security Features

### Row Level Security (RLS)
- Users can only see their own profiles
- Users can only view their own KYC documents
- Users can only manage their own subscriptions
- Users can only view their own service requests
- Subscription plans are viewable by everyone (public)

### Policies
- All tables have RLS enabled
- Automatic user isolation
- Service role key required for admin operations
- Anon key used for client operations

---

## Troubleshooting

### Setup page shows "Unauthorized"
- Check ADMIN_SECRET_KEY is set correctly
- Verify it matches in environment variables
- Case-sensitive!

### Can't login with test credentials
- Ensure database setup completed successfully
- Check if Supabase auth is enabled
- Verify email is confirmed (should be auto-confirmed by setup)

### Service requests not showing
- Ensure subscription is active
- Check user's subscription plan request limits
- Service requests only show for logged-in user

### Can't upload KYC documents
- Supabase Storage bucket must exist
- Storage policies must allow authenticated users
- Use service role key for initial setup

---

## Next Steps

1. ✅ Complete database setup
2. ✅ Create test user and login
3. Test all subscriber flows
4. Customize subscription plans as needed
5. Add payment processing (Stripe)
6. Configure email notifications
7. Set up admin dashboard for service providers

---

## File References

- Setup API: `/app/api/admin/setup-db/route.ts`
- Setup UI: `/app/admin/setup/page.tsx`
- Database scripts: `/scripts/01-init-schema.sql` and `/scripts/02-seed-dummy-user.sql`
- Supabase client: `/lib/supabase.ts`
