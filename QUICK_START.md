# Quick Start Guide

Get the Code Debug Helper running locally in minutes.

## Prerequisites

- **Node.js** 18+ (check with `node --version`)
- **pnpm** 10+ (install with `npm install -g pnpm`)
- **Git** (for version control)

## Installation

1. **Clone or extract the project**
   ```bash
   cd code-debug-helper
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add:
   ```
   OPENAI_API_KEY=your-openai-api-key
   DATABASE_URL=your-database-url (optional)
   NODE_ENV=development
   ```

## Development

### Run the development server

```bash
pnpm run dev
```

The application will start at `http://localhost:3000`

- **Frontend**: React with hot reload via Vite
- **Backend**: Express with auto-restart via tsx watch
- **API**: tRPC at `/api/trpc`

### Build for production

```bash
pnpm run build
```

This creates:
- `dist/public/` - Built frontend files
- `dist/index.js` - Bundled server code

### Start production server

```bash
pnpm run start
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start development server with hot reload |
| `pnpm run build` | Build frontend and backend for production |
| `pnpm run start` | Start production server |
| `pnpm run check` | Type-check TypeScript without emitting |
| `pnpm run format` | Format code with Prettier |
| `pnpm run test` | Run tests with Vitest |
| `pnpm run db:push` | Push database schema changes |

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.tsx        # Main app component
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   └── main.tsx       # Entry point
│   └── index.html         # HTML template
├── server/                # Express backend
│   ├── _core/             # Core server utilities
│   ├── routers.ts         # tRPC routes
│   └── db.ts              # Database setup
├── shared/                # Shared types and utilities
├── netlify/               # Netlify-specific files
│   └── functions/         # Serverless functions
├── netlify.toml           # Netlify configuration
└── package.json           # Dependencies and scripts
```

## Key Features

### Code Analysis
- Analyze code for errors and improvements
- Get step-by-step fix instructions
- Receive beginner-friendly explanations

### Code Execution
- Simulate code execution
- See expected output
- Understand program behavior

### Error Learning
- Browse error categories
- Learn from examples
- Search error library

## API Examples

### Analyze Code
```typescript
const response = await fetch('/api/trpc/code.analyze', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    code: 'let x = 5\nconsole.log(x)',
    language: 'javascript',
    errorMessage: 'optional error message'
  })
});
const result = await response.json();
```

### Execute Code
```typescript
const response = await fetch('/api/trpc/code.execute', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    code: 'print("Hello, World!")',
    language: 'python'
  })
});
const result = await response.json();
```

### Get Error Categories
```typescript
const response = await fetch('/api/trpc/learn.getCategories');
const categories = await response.json();
```

## Troubleshooting

### Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -i :3000
kill -9 <PID>

# Or use a different port
PORT=3001 pnpm run dev
```

### Dependencies not installing
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build errors
```bash
# Check TypeScript errors
pnpm run check

# Clear build cache
rm -rf dist .vite
pnpm run build
```

### API requests failing
1. Check that the dev server is running
2. Verify the API endpoint in browser DevTools
3. Check server console for errors
4. Ensure environment variables are set

## Next Steps

1. **Read the full guide**: See `NETLIFY_DEPLOYMENT_GUIDE.md` for deployment
2. **Explore the code**: Check out `client/src/pages/` for page examples
3. **Customize**: Modify components and styles to match your needs
4. **Deploy**: Follow the Netlify deployment guide when ready

## Support

- **Documentation**: Check inline code comments
- **Issues**: Review error messages in console
- **Help**: See `NETLIFY_DEPLOYMENT_GUIDE.md` for common issues

---

Happy coding! 🚀
