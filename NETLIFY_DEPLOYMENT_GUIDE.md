# Code Debug Helper - Netlify Deployment Guide

This guide explains how to deploy the Code Debug Helper application to Netlify.

## Overview

The Code Debug Helper is a full-stack application with:
- **Frontend**: React + TypeScript + Vite (SPA)
- **Backend**: Express.js + tRPC (API)
- **Database**: MySQL/TiDB (optional, for future features)
- **External APIs**: OpenAI LLM integration

For Netlify deployment, the backend is converted to serverless functions while the frontend is served as static files.

## Prerequisites

1. **Netlify Account**: Sign up at [netlify.com](https://netlify.com)
2. **Git Repository**: Push your code to GitHub, GitLab, or Bitbucket
3. **Environment Variables**: Prepare your API keys and configuration

## Deployment Steps

### Step 1: Prepare Your Repository

1. Ensure all code is committed to your Git repository
2. Update the `package.json` scripts if needed
3. Verify the build command works locally:
   ```bash
   npm run build
   ```

### Step 2: Connect to Netlify

#### Option A: Using Netlify UI (Recommended)

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose your Git provider (GitHub, GitLab, or Bitbucket)
4. Select your repository
5. Confirm build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist/public`
   - **Functions directory**: `netlify/functions`

#### Option B: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy the site
netlify deploy --prod
```

### Step 3: Configure Environment Variables

1. In Netlify Dashboard, go to **Site settings** → **Build & deploy** → **Environment**
2. Add the following environment variables:

   ```
   OPENAI_API_KEY=your-openai-api-key
   DATABASE_URL=your-database-url (if using database)
   NODE_ENV=production
   ```

3. For OAuth (if using authentication):
   ```
   OAUTH_CLIENT_ID=your-client-id
   OAUTH_CLIENT_SECRET=your-client-secret
   OAUTH_REDIRECT_URI=https://your-site.netlify.app/api/oauth/callback
   ```

### Step 4: Configure Redirects and Headers

The `netlify.toml` file already includes:
- API routing to serverless functions
- SPA routing (all non-API requests go to `index.html`)
- Security headers
- Cache control for static assets

No additional configuration is needed unless you want to customize these settings.

### Step 5: Deploy

1. Push your code to your Git repository
2. Netlify will automatically detect changes and deploy
3. Monitor the deployment in **Deploys** tab
4. Once successful, your site will be live at `https://your-site.netlify.app`

## File Structure

```
project-root/
├── client/                    # React frontend
│   ├── src/
│   ├── public/
│   └── index.html
├── server/                    # Express backend (converted to functions)
│   ├── _core/
│   ├── routers.ts
│   └── ...
├── netlify/
│   └── functions/
│       └── api.ts            # Main serverless function handler
├── dist/
│   └── public/               # Built frontend (published to Netlify)
├── netlify.toml              # Netlify configuration
├── .netlifyignore            # Files to exclude from deployment
└── package.json
```

## Build Process

When you deploy to Netlify:

1. **Install dependencies**: `npm install` (or `pnpm install`)
2. **Build frontend**: Vite compiles React code to `dist/public/`
3. **Build backend**: esbuild bundles server code for serverless functions
4. **Deploy**: Static files go to CDN, functions go to serverless infrastructure

## API Routes

All API requests should be made to `/api/*`:

```typescript
// Example API call
const response = await fetch('/api/trpc/code.analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ code: '...', language: 'javascript' })
});
```

The `netlify.toml` automatically routes `/api/*` requests to the serverless function.

## Troubleshooting

### Build Fails

- Check the **Deploy log** in Netlify Dashboard
- Ensure all dependencies are in `package.json`
- Verify environment variables are set
- Run `npm run build` locally to test

### API Requests Return 404

- Verify the function is deployed: Check **Functions** tab in Netlify
- Ensure API routes start with `/api/`
- Check browser DevTools Network tab for the actual request URL

### Environment Variables Not Loaded

- Redeploy after adding environment variables
- Use `netlify env:list` to verify variables are set
- Check that variable names match your code

### CORS Issues

- The `netlify.toml` includes CORS headers
- If needed, add custom CORS configuration in the serverless function

### Database Connection Issues

- Ensure `DATABASE_URL` is set in environment variables
- Verify the database is accessible from Netlify's servers
- Check database credentials and connection string format

## Performance Optimization

### Static Assets
- All files in `dist/public/` are served from Netlify's CDN
- Cache headers are configured for optimal performance
- Use asset versioning (Vite does this automatically)

### Serverless Functions
- Cold start time: ~1-2 seconds (typical for Node.js functions)
- Execution timeout: 26 seconds (Netlify default)
- Memory: 1024MB (Netlify default)

### Database Queries
- Use connection pooling for better performance
- Consider caching frequently accessed data
- Optimize database queries for serverless execution

## Security Considerations

1. **Environment Variables**: Never commit API keys to Git
2. **CORS**: Configure allowed origins in production
3. **Authentication**: Implement proper session management
4. **Rate Limiting**: Consider adding rate limiting to API endpoints
5. **HTTPS**: Netlify provides free HTTPS for all sites

## Monitoring and Logs

1. **Netlify Analytics**: View in Netlify Dashboard
2. **Function Logs**: Check **Functions** tab for execution logs
3. **Error Tracking**: Set up error monitoring (Sentry, LogRocket, etc.)
4. **Performance**: Use Netlify's built-in performance monitoring

## Next Steps

1. **Set up a custom domain**: In Netlify Dashboard → **Domain management**
2. **Enable branch deploys**: For staging environments
3. **Set up CI/CD**: Automatic deployments on Git push
4. **Configure webhooks**: For integrations with other services
5. **Enable analytics**: Track user behavior and performance

## Useful Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Functions Guide](https://docs.netlify.com/functions/overview/)
- [Express.js Documentation](https://expressjs.com/)
- [tRPC Documentation](https://trpc.io/)
- [Vite Documentation](https://vitejs.dev/)

## Support

For issues or questions:
1. Check the [Netlify Community Forum](https://community.netlify.com/)
2. Review [Netlify Status](https://www.netlify.com/status/)
3. Contact [Netlify Support](https://support.netlify.com/)

---

**Last Updated**: March 2026
**Version**: 1.0.0
