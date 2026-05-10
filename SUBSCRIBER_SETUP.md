# ShieldPro Subscriber System Setup Guide

This guide helps you set up and test the complete subscriber management system with registration, KYC verification, subscription plans, and service requests.

## 🚀 Quick Start

### 1. Database Setup

The database schema has been created with the following tables:
- `users` - Subscriber profiles
- `kyc_documents` - KYC verification documents
- `subscription_plans` - Available subscription tiers
- `user_subscriptions` - User's active subscriptions
- `service_requests` - Legal, Medical, and Insurance service requests

**Important:** The SQL schema files in `/scripts` are ready, but you need to execute them in your Supabase dashboard:

1. Go to your Supabase dashboard: https://supabase.com
2. Navigate to SQL Editor
3. Create a new query and copy the contents from `scripts/01-init-schema.sql`
4. Execute the query

This creates all necessary tables with:
- Row Level Security (RLS) policies
- Proper indexes for performance
- Default subscription plans (Basic, Professional, Enterprise)

### 2. Authentication Flow

The system uses Supabase Auth with the following flow:

```
Register → Verify Email → Complete KYC → Choose Plan → Access Dashboard
   ↓
  Login → Dashboard → Request Services
```

### 3. Available Routes

#### Public Routes
- `/` - Homepage
- `/subscriber/register` - Registration (email or phone)
- `/subscriber/login` - User login

#### Protected Routes (Require Authentication)
- `/subscriber/dashboard` - Main dashboard
- `/subscriber/kyc` - KYC document upload
- `/subscriber/subscribe` - Subscription plan selection
- `/subscriber/request-service?type=[legal|medical|insurance]` - Service request form

### 4. Testing the System

#### Step 1: Create a Test User
1. Visit `/subscriber/register`
2. Enter email: `test@example.com`
3. Enter password: `TestPassword123!`
4. Verify your email (check Supabase Auth logs)

#### Step 2: Complete KYC
1. Sign in with the test account
2. Visit `/subscriber/kyc`
3. Upload any document (system accepts images/PDF)
4. Proceed to subscription

#### Step 3: Subscribe
1. View available plans (Basic, Professional, Enterprise)
2. Select Professional plan (recommended for testing)
3. Subscribe to access full dashboard

#### Step 4: Request Services
1. From dashboard, click Legal/Medical/Insurance
2. Fill in service request form
3. Submit request
4. View request history in dashboard

### 5. Subscription Plans

Three tiers are available:

**Basic** - $29.99/month
- 2 legal requests
- 2 medical requests
- 2 insurance requests
- Email support

**Professional** - $79.99/month (Recommended)
- 10 legal requests
- 10 medical requests
- 10 insurance requests
- Priority support
- Medical referrals
- Insurance assistance

**Enterprise** - $199.99/month
- Unlimited requests
- 24/7 dedicated support
- Premium network access
- Insurance discounts

### 6. Service Request Types

**Legal Services** - Scale icon
- Contract review
- Legal consultations
- Document preparation
- Dispute resolution assistance

**Medical Services** - Stethoscope icon
- Medical consultations
- Specialist referrals
- Health emergencies
- Prescription assistance

**Insurance Services** - Umbrella icon
- Claims assistance
- Policy review
- Coverage questions
- Premium negotiation

### 7. Dashboard Features

The subscriber dashboard includes:

1. **Profile Card**
   - Email and phone display
   - Edit profile option

2. **Subscription Card**
   - Current plan details
   - Renewal date
   - Monthly cost
   - Upgrade option

3. **Service Request Cards**
   - Quick access to legal, medical, insurance services
   - Request submission

4. **Recent Requests Tab**
   - Filter by All, Pending, or Completed
   - View request status and details

### 8. Environment Variables

Required environment variables (already set in Supabase integration):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
POSTGRES_URL=your_postgres_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 9. Creating a Dummy Subscriber (Optional)

To create a test subscriber directly:

1. Create a user in Supabase Auth dashboard
2. Get their UUID
3. Update `scripts/02-seed-dummy-user.sql` with the UUID
4. Execute the script
5. User will have Professional plan with verified KYC

### 10. Troubleshooting

**Issue: "User not found" error**
- Check that you're logged in
- Verify email is confirmed in Supabase Auth

**Issue: Can't upload KYC documents**
- Ensure storage bucket exists in Supabase
- Check bucket is public or properly configured

**Issue: Dashboard shows no subscription**
- Ensure you completed the subscription flow
- Check database RLS policies are correct

**Issue: Service requests not saving**
- Verify user is authenticated
- Check database has write permissions

### 11. Development Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Run linting
pnpm lint
```

### 12. Next Steps

After setup, you can:
- Customize subscription plans
- Add payment integration (Stripe)
- Build admin dashboard for requests
- Add email notifications
- Implement document storage
- Create premium content

---

For support, check Supabase documentation: https://supabase.com/docs
