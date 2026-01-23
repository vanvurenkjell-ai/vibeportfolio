# Vercel Environment Variables Setup

## Required Environment Variables

To fix the waitlist form error in production, ensure these environment variables are set in your Vercel project:

### Supabase Configuration

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> **Note**: GitHub OAuth credentials are configured in the Supabase Dashboard, not as environment variables. See `GITHUB_OAUTH_SETUP.md` for OAuth configuration instructions.

## How to Set Environment Variables in Vercel

1. Go to your project in Vercel Dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable:
   - **Key**: `NEXT_PUBLIC_SUPABASE_URL`
   - **Value**: Your Supabase project URL
   - **Environments**: Check all (Production, Preview, Development)
   
4. Repeat for `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## How to Find Your Supabase Credentials

1. Go to your Supabase project dashboard: https://supabase.com/dashboard
2. Select your project
3. Go to **Settings** → **API**
4. Copy:
   - **Project URL** → Use as `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → Use as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## After Setting Environment Variables

1. **Redeploy your project** - Environment variables are only applied on new deployments
2. In Vercel Dashboard → **Deployments** → Click the three dots on the latest deployment → **Redeploy**

## Verify the Waitlist Table Exists

Make sure the `waitlist` table exists in your Supabase database:

```sql
-- Run this in Supabase SQL Editor
CREATE TABLE IF NOT EXISTS waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from anyone (for waitlist signups)
CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create policy to allow reading count (for displaying waitlist number)
CREATE POLICY "Allow public count" ON waitlist
  FOR SELECT
  TO anon
  USING (true);
```

## Debugging Production Errors

After redeploying, check the Vercel logs to see detailed error messages:

1. Go to **Deployments** in Vercel
2. Click on your latest deployment
3. Click **Functions** tab
4. Look for errors in the server action logs

The improved error handling will now show:
- Missing environment variables
- Database permission issues
- Table existence issues
- Detailed Supabase error codes and messages

## Testing

After setup, test the waitlist form on your production site. If you still see errors, check:

1. ✅ Environment variables are set correctly
2. ✅ Waitlist table exists in Supabase
3. ✅ RLS policies allow public inserts
4. ✅ Deployment was triggered after adding env vars
5. ✅ Vercel logs for specific error messages
