-- Insert a dummy subscriber user
-- Note: This assumes the user is already created in auth.users via Supabase Auth
-- You'll need to create the auth user first through Supabase dashboard or API

-- For this example, we'll use a test UUID that you can replace with an actual auth user ID
-- To use this: First create a user in Supabase Auth, get their UUID, and replace 'test-user-uuid' below

-- Create a test user profile (only if the auth user exists)
INSERT INTO public.users (id, email, phone_number, first_name, last_name)
VALUES (
  'test-user-uuid'::uuid, -- Replace with actual auth user ID
  'subscriber@example.com',
  '+1234567890',
  'Demo',
  'Subscriber'
)
ON CONFLICT (id) DO NOTHING;

-- Subscribe the test user to Professional plan
INSERT INTO public.user_subscriptions (user_id, plan_id, status, start_date, renewal_date)
SELECT 
  'test-user-uuid'::uuid,
  id,
  'active',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP + INTERVAL '30 days'
FROM public.subscription_plans
WHERE name = 'Professional'
ON CONFLICT (user_id, plan_id) DO NOTHING;

-- Mark KYC as verified for the test user
INSERT INTO public.kyc_documents (user_id, document_type, document_url, verification_status, verified_at)
VALUES (
  'test-user-uuid'::uuid,
  'national_id',
  'https://via.placeholder.com/id-document.png',
  'verified',
  CURRENT_TIMESTAMP
)
ON CONFLICT DO NOTHING;
