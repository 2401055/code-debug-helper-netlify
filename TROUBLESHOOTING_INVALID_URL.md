# Troubleshooting: Invalid URL Error

## Problem
You're seeing a `TypeError: Invalid URL` error in the browser console when accessing your Netlify deployment.

## Root Cause
The tRPC client was trying to construct a URL with an undefined or malformed base URL. This typically happens when:
1. The API URL is not properly constructed in the client
2. Environment variables are not being passed to the frontend
3. The serverless function is not properly routing API requests

## Solution Applied

### 1. Fixed tRPC Client Configuration
Updated `client/src/main.tsx` to properly construct the API URL:

```typescript
const getApiUrl = () => {
  if (typeof window === "undefined") {
    return "http://localhost:3000";
  }
  const baseUrl = window.location.origin;
  return baseUrl;
};

const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: `${getApiUrl()}/api/trpc`,
      // ...
    }),
  ],
});
```

This ensures:
- In production (Netlify), it uses `window.location.origin` (your Netlify domain)
- In development, it falls back to `http://localhost:3000`
- The URL is always properly formatted as a string

### 2. Improved Netlify Function Handler
Updated `netlify/functions/api.ts` to:
- Properly parse request body
- Handle all HTTP methods correctly
- Return proper response structure
- Set correct headers for CORS

## Verification Steps

### Step 1: Rebuild and Redeploy
```bash
# In your local project
npm run build

# Push to Git
git add .
git commit -m "Fix: Invalid URL error in tRPC client"
git push origin main
```

Netlify will automatically redeploy. Check the **Deploys** tab.

### Step 2: Check Browser Console
1. Open your Netlify site in a browser
2. Open DevTools (F12 or Cmd+Option+I)
3. Go to **Console** tab
4. You should NOT see the "Invalid URL" error anymore

### Step 3: Test API Calls
1. Go to the **Editor** page
2. Paste some code and click "Analyze Code"
3. Check the **Network** tab in DevTools
4. Look for requests to `/api/trpc/code.analyze`
5. The response should be successful (200 status)

### Step 4: Check Netlify Logs
1. Go to your Netlify Dashboard
2. Click **Deploys**
3. Click the latest deploy
4. Click **Deploy log** to see build output
5. Look for any errors during build

## If the Error Persists

### Check 1: Verify the Build Output
```bash
# Locally, check if build succeeds
npm run build

# Check if dist/public exists and has index.html
ls -la dist/public/
```

### Check 2: Verify Environment Variables
1. Go to Netlify Dashboard → **Site settings** → **Build & deploy** → **Environment**
2. Ensure `OPENAI_API_KEY` is set
3. Redeploy by going to **Deploys** → **Trigger deploy**

### Check 3: Check Function Logs
1. Go to Netlify Dashboard → **Functions**
2. Click on the `api` function
3. Check the logs for any errors
4. Look for stack traces that might indicate the issue

### Check 4: Browser DevTools Network Tab
1. Open your site in browser
2. Open DevTools → **Network** tab
3. Reload the page
4. Look for failed requests to `/api/trpc/*`
5. Click on the failed request and check the **Response** tab
6. This will show the actual error from the server

## Common Issues and Solutions

### Issue: Still seeing "Invalid URL"
**Solution**: Clear browser cache and hard reload (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: API returns 404
**Solution**: 
- Check that the function is deployed: Netlify Dashboard → **Functions**
- Verify the function name is `api`
- Check the `netlify.toml` redirect rules

### Issue: API returns 500 error
**Solution**:
- Check the function logs in Netlify Dashboard
- Verify `OPENAI_API_KEY` is set correctly
- Check that all dependencies are installed

### Issue: CORS errors
**Solution**:
- The `netlify.toml` already includes CORS headers
- If you need custom CORS, modify the headers in `netlify.toml`

## Prevention

To avoid this issue in the future:

1. **Always test locally first**
   ```bash
   npm run dev
   # Test all features before deploying
   ```

2. **Use environment variables correctly**
   - Define them in `.env.local` for development
   - Set them in Netlify Dashboard for production

3. **Monitor Netlify logs**
   - Check deploy logs after each deployment
   - Check function logs when API calls fail

4. **Use browser DevTools**
   - Monitor Network tab for failed requests
   - Check Console for JavaScript errors
   - Check Response tab for server errors

## Getting Help

If you're still experiencing issues:

1. **Check Netlify Status**: https://www.netlify.com/status/
2. **Review Netlify Docs**: https://docs.netlify.com/
3. **Check tRPC Docs**: https://trpc.io/docs/
4. **Search Netlify Community**: https://community.netlify.com/

## Files Modified

- `client/src/main.tsx` - Fixed tRPC client URL construction
- `netlify/functions/api.ts` - Improved serverless function handler
- `TROUBLESHOOTING_INVALID_URL.md` - This guide

---

**Last Updated**: March 2026
