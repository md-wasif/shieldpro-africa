# ShieldPro Database & Subscriber Setup Checklist

## Pre-Setup (5 minutes)

- [ ] Verify Supabase is connected in v0 project settings
- [ ] Check that environment variables are set:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL` 
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Create an `ADMIN_SECRET_KEY` (can be any random string like: `shieldpro-admin-key-12345`)

## Setup via UI (2 minutes)

- [ ] Go to http://localhost:3000/admin/setup
- [ ] Enter your `ADMIN_SECRET_KEY` in the password field
- [ ] Click "Initialize Database"
- [ ] Wait for success message
- [ ] Copy the test credentials:
  - Email: `demo@shieldpro.com`
  - Password: `Demo@123456`

## Verify Setup in Supabase (5 minutes)

Go to your Supabase dashboard and verify:

### Tables Created
- [ ] `public.users` - contains demo user
- [ ] `public.kyc_documents` - contains verified KYC for demo user
- [ ] `public.subscription_plans` - contains 3 plans (Basic, Professional, Enterprise)
- [ ] `public.user_subscriptions` - shows demo user with Professional plan
- [ ] `public.service_requests` - empty (ready for requests)

### Authentication
- [ ] Auth user created: `demo@shieldpro.com`
- [ ] Email confirmed: Yes
- [ ] Password: `Demo@123456`

### Row Level Security
- [ ] All tables have RLS enabled
- [ ] Policies are in place for each table
- [ ] Users can only see their own data

## Test the Subscriber Flow (10 minutes)

### 1. Login Test
- [ ] Go to http://localhost:3000/subscriber/login
- [ ] Enter email: `demo@shieldpro.com`
- [ ] Enter password: `Demo@123456`
- [ ] Click login
- [ ] Should redirect to `/subscriber/dashboard`

### 2. Dashboard Test
- [ ] Verify profile card shows:
  - [ ] Name: Demo Subscriber
  - [ ] Email: demo@shieldpro.com
  - [ ] Phone: +1234567890
- [ ] Verify subscription shows:
  - [ ] Plan: Professional
  - [ ] Status: Active
  - [ ] Price: $79.99/month
  - [ ] Renewal date is 30 days from today
- [ ] Verify KYC shows:
  - [ ] Status: Verified
  - [ ] Document type: National ID
- [ ] View recent requests (should be empty initially)

### 3. Service Request Test
- [ ] Click "Request Service" button
- [ ] Select service type:
  - [ ] Test with "Legal"
  - [ ] Test with "Medical"
  - [ ] Test with "Insurance"
- [ ] Fill in request details
- [ ] Set priority (Low/Normal/High)
- [ ] Submit request
- [ ] Return to dashboard
- [ ] Verify new request appears in "Recent Requests"

### 4. Subscription Features Test
- [ ] Professional plan includes:
  - [ ] Legal services available (limit: 10)
  - [ ] Medical services available (limit: 10)
  - [ ] Insurance services available (limit: 10)
  - [ ] Priority support badge shown

### 5. Navigation Test
- [ ] Navbar shows:
  - [ ] Dashboard link
  - [ ] Logo visible
  - [ ] ShieldPro branding
- [ ] Mobile menu works:
  - [ ] Dashboard link
  - [ ] Responsive design on small screens

## Common Issues & Solutions

### Issue: "Unauthorized" error on setup page
**Solution**: 
- Verify `ADMIN_SECRET_KEY` is exactly as you entered
- Check case sensitivity
- Make sure it's set in environment variables

### Issue: Login fails with "Invalid credentials"
**Solution**:
- Ensure database setup completed successfully
- Check Supabase Auth users - should see demo@shieldpro.com
- Password is case-sensitive

### Issue: Dashboard shows "Loading" forever
**Solution**:
- Check browser console for errors
- Verify Supabase credentials are correct
- Check that tables were created in Supabase

### Issue: Can't submit service request
**Solution**:
- Verify user has active subscription
- Check Professional plan request limits
- Check browser console for API errors

### Issue: KYC document not showing as verified
**Solution**:
- Run setup again
- Manually verify in Supabase: `kyc_documents` table
- Set `verification_status` to 'verified'

## Success Criteria

✅ **Setup Complete When:**
1. All 5 database tables exist in Supabase
2. Demo user can login with provided credentials
3. Dashboard displays all user information correctly
4. Service requests can be created and displayed
5. Subscription plan shows Professional with correct features

## Next Steps After Setup

1. **Register New Users**
   - Go to `/subscriber/register`
   - Complete the registration flow
   - Test KYC upload and plan selection

2. **Test Different Plans**
   - Create new users with each subscription tier
   - Verify request limits work correctly

3. **Add Payment Integration**
   - Implement Stripe checkout
   - Link subscription changes to payments

4. **Email Notifications**
   - Send email on service requests
   - Send renewal reminders

5. **Admin Dashboard**
   - Create admin panel to view all requests
   - Assign requests to service providers
   - Track completion rates

---

## Support Files

- **Setup Guide**: DATABASE_SETUP.md
- **API Reference**: /app/api/admin/setup-db/route.ts
- **SQL Scripts**: /scripts/01-init-schema.sql
- **Implementation Details**: IMPLEMENTATION_SUMMARY.md

Good luck with your setup! 🚀
