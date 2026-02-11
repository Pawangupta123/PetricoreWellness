# 🔐 Security Setup Guide - Enabling Row Level Security (RLS)

## ⚠️ Current Issue
Your Supabase database is **INSECURE** - anyone with your Supabase URL can read/write to your tables!

## ✅ What We Fixed

### 1. **Code Changes (Already Done)**
- ✅ Created `supabase-admin.ts` - Admin client with service role key
- ✅ Updated API routes to use `supabaseAdmin` for all admin operations
- ✅ Added `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`
- ✅ Frontend still uses public `anon` key (safe for public viewing)

### 2. **Database Security (YOU NEED TO DO THIS)**

## 🚀 Steps to Enable RLS in Supabase

### Step 1: Open Supabase SQL Editor
1. Go to https://supabase.com/dashboard
2. Select your project: **itnjzcbawqaolmwmyjky**
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**

### Step 2: Run the RLS Script
1. Open the file: `scripts/enable-rls.sql`
2. Copy the ENTIRE contents
3. Paste into Supabase SQL Editor
4. Click **Run** (or press Ctrl+Enter)

### Step 3: Verify RLS is Enabled
After running the script, you should see:
```
✅ RLS enabled on products
✅ RLS enabled on categories
✅ RLS enabled on product_images
✅ 3 policies created (public read access)
```

### Step 4: Restart Your Dev Server
```bash
npm run dev
```

## 🛡️ What This Does

### **Before (INSECURE):**
- ❌ Anyone can read products → **OK, we want this**
- ❌ Anyone can create/edit/delete products → **BAD!**
- ❌ Anyone can modify categories → **BAD!**

### **After (SECURE):**
- ✅ Anyone can read products → **Public viewing works**
- ✅ Only service role key can write → **Admin panel still works**
- ✅ Hackers can't modify your database → **Protected!**

## 🔑 How It Works

### **Two Keys, Two Purposes:**

1. **Anon Key** (Public - Safe to expose)
   - Used by: Frontend, public pages
   - Can do: Read products (SELECT only)
   - Cannot do: Create, update, delete
   - Located: `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. **Service Role Key** (Secret - Never expose!)
   - Used by: Admin API routes (server-side only)
   - Can do: Everything (bypasses RLS)
   - Located: `SUPABASE_SERVICE_ROLE_KEY`
   - ⚠️ Keep this SECRET! Never commit to git!

## ✅ Testing After Setup

### Test 1: Public Can View Products
1. Go to your website homepage
2. Products should display normally ✅

### Test 2: Admin Can Still Manage Products
1. Login to `/admin`
2. Create/Edit/Delete products ✅
3. Upload images ✅

### Test 3: RLS is Working
Try this in Supabase SQL Editor:
```sql
-- This should work (reading with anon key)
SELECT * FROM products;

-- This should FAIL (writing with anon key)
INSERT INTO products (name, slug, category)
VALUES ('Hack Test', 'hack', 'Test');
-- Expected: "new row violates row-level security policy"
```

## 🚨 Important Security Notes

### **DO:**
- ✅ Keep `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` (gitignored)
- ✅ Only use `supabaseAdmin` in API routes (server-side)
- ✅ Use regular `supabase` for public frontend pages
- ✅ Enable RLS on ALL tables in production

### **DON'T:**
- ❌ NEVER put service role key in frontend code
- ❌ NEVER commit `.env.local` to git
- ❌ NEVER disable RLS in production
- ❌ NEVER use `supabaseAdmin` in client components

## 📚 Additional Security (Optional)

### Enable RLS on Storage Buckets
Run this in Supabase SQL Editor:
```sql
-- Allow public read access to product images
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'product-images');

-- Only service role can upload/delete
CREATE POLICY "Service role full access"
ON storage.objects FOR ALL
TO service_role
USING (bucket_id = 'product-images');
```

## ❓ Troubleshooting

### "Cannot read products on homepage"
- ✅ Check that RLS policies are created
- ✅ Run the verification queries in `enable-rls.sql`

### "Admin panel can't create products"
- ✅ Check `SUPABASE_SERVICE_ROLE_KEY` is in `.env.local`
- ✅ Restart your dev server
- ✅ Check API routes are using `supabaseAdmin`

### "Still getting RLS warnings in Supabase"
- ✅ Make sure you ran the SQL script
- ✅ Refresh Supabase dashboard
- ✅ The warning should disappear

## 🎉 Done!
Once you run the SQL script, your database will be secure! The warning in Supabase will disappear.

---
**Need Help?** Check Supabase RLS docs: https://supabase.com/docs/guides/auth/row-level-security
