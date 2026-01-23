# GitHub OAuth Configuration Guide

## Overview

VibePortfolio uses Supabase Auth for GitHub OAuth. The OAuth credentials (Client ID and Client Secret) are configured in the Supabase Dashboard, not in the application code.

## Current Implementation

The application uses `supabase.auth.signInWithOAuth()` which relies on Supabase's built-in OAuth handling:

```typescript
// app/login/actions.ts
await supabase.auth.signInWithOAuth({
  provider: 'github',
  options: {
    redirectTo: `${origin}/auth/callback`,
    scopes: 'read:user user:email',
  },
})
```

## Setup Instructions

### Step 1: Create GitHub OAuth Apps

You need TWO separate OAuth apps (one for dev, one for production):

#### Production OAuth App

1. Go to GitHub: https://github.com/settings/developers
2. Click **"New OAuth App"**
3. Fill in:
   - **Application name**: `VibePortfolio`
   - **Homepage URL**: `https://vibeportfolio.tech`
   - **Authorization callback URL**: `https://[YOUR-SUPABASE-PROJECT-REF].supabase.co/auth/v1/callback`
4. Click **"Register application"**
5. Save the **Client ID** and generate a **Client Secret**

#### Development OAuth App

1. Create another OAuth app: **"New OAuth App"**
2. Fill in:
   - **Application name**: `VibePortfolio (Development)`
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `https://[YOUR-SUPABASE-PROJECT-REF].supabase.co/auth/v1/callback`
   - ⚠️ **Same callback URL** - Supabase handles routing based on the redirect_to parameter
3. Click **"Register application"**
4. Save the **Client ID** and generate a **Client Secret**

### Step 2: Configure Supabase Auth Provider

#### For Production

1. Go to Supabase Dashboard: https://supabase.com/dashboard
2. Select your **PRODUCTION** project
3. Navigate to: **Authentication** → **Providers**
4. Find **GitHub** and click to configure
5. Enable the provider and enter:
   - **Client ID**: [Production OAuth App Client ID]
   - **Client Secret**: [Production OAuth App Client Secret]
   - **Redirect URL**: This is shown in the UI, copy it if you need to update GitHub
6. Click **"Save"**

#### For Development (Optional - Use Same Project or Separate Dev Project)

If you want local development to use the dev OAuth app:

**Option A: Use the same Supabase project**
- You can only have ONE set of GitHub credentials per Supabase project
- Use the production credentials for your main project
- For local dev, you'll authenticate against production (this is fine)

**Option B: Create a separate Supabase project for development**
1. Create a new Supabase project for development
2. Configure it with the Development OAuth App credentials
3. Use different `.env.local` values locally:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://[DEV-PROJECT-REF].supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=[dev-project-anon-key]
   ```

### Step 3: Verify Configuration

#### Check Supabase Auth Settings

1. In Supabase Dashboard → **Authentication** → **URL Configuration**
2. Ensure **Site URL** is set correctly:
   - Production: `https://vibeportfolio.tech`
   - Or your actual domain
3. Add **Redirect URLs** (if needed):
   - `https://vibeportfolio.tech/**`
   - `http://localhost:3000/**` (for local dev)

#### Test the OAuth Flow

1. **Production**: Go to https://vibeportfolio.tech/login
2. **Development**: Run locally and go to http://localhost:3000/login
3. Click "Sign in with GitHub"
4. Should redirect to GitHub for authorization
5. After authorizing, should redirect back to your site

## Redirect URLs Explained

The OAuth flow works like this:

1. **User clicks "Sign in with GitHub"**
   - App calls Supabase Auth with `redirectTo: ${origin}/auth/callback`

2. **Supabase redirects to GitHub**
   - Uses the GitHub OAuth app credentials from Supabase Dashboard
   - Callback goes to: `https://[PROJECT].supabase.co/auth/v1/callback`

3. **GitHub redirects back to Supabase**
   - Supabase exchanges code for session
   - Then redirects to: `${origin}/auth/callback` (your app)

4. **Your app handles the callback**
   - `app/auth/callback/route.ts` processes the session
   - Creates user profile if needed
   - Redirects to dashboard

## Common Issues & Solutions

### Issue: "Authorization callback URL mismatch"

**Cause**: GitHub OAuth app callback URL doesn't match Supabase callback URL

**Fix**: In GitHub OAuth app settings, ensure callback URL is:
```
https://[YOUR-PROJECT-REF].supabase.co/auth/v1/callback
```

### Issue: "Invalid redirect URL"

**Cause**: The `redirectTo` URL is not in Supabase's allowed redirect URLs

**Fix**: In Supabase Dashboard → Authentication → URL Configuration:
- Add your domain to **Redirect URLs**: `https://vibeportfolio.tech/**`
- For local dev: `http://localhost:3000/**`

### Issue: OAuth works locally but not in production

**Cause**: Using development OAuth app credentials in production

**Fix**: 
1. Make sure you're using the **production OAuth app** credentials in Supabase
2. Verify the production OAuth app has the correct callback URL

### Issue: Need different OAuth apps for dev vs production

**Solution**: Use two separate Supabase projects:
- One for production (with production OAuth credentials)
- One for development (with development OAuth credentials)

## Current Configuration Status

To check your current setup:

1. **Supabase Dashboard** → **Authentication** → **Providers** → **GitHub**
   - Is it enabled? ✅ / ❌
   - Which OAuth app is configured? (prod or dev?)

2. **GitHub OAuth Apps**: https://github.com/settings/developers
   - Do you have separate prod and dev apps? ✅ / ❌
   - Are callback URLs correct? ✅ / ❌

3. **Vercel Environment Variables** (should be set):
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://[PROJECT].supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=[your-anon-key]
   ```

## Recommended Setup

For most cases, use a **single production setup**:

1. ✅ One GitHub OAuth App for production
2. ✅ Configure it in your production Supabase project
3. ✅ Use the same Supabase project for local development
4. ✅ OAuth will work in both environments

This is simpler than maintaining separate dev/prod OAuth apps unless you have specific requirements for separation.

## Security Notes

- ✅ Client Secret is stored securely in Supabase (not in your code)
- ✅ Never commit OAuth credentials to Git
- ✅ Supabase handles the OAuth flow and token exchange securely
- ✅ Your app only receives the authenticated session via callback
