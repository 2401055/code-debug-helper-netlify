# Code Debug Helper - Netlify Edition

A full-stack web application that helps beginner programmers understand and fix coding errors using AI-powered analysis.

## 🚀 Features

- **AI-Powered Code Analysis**: Get detailed explanations of code errors
- **Code Execution Simulation**: See what your code would output
- **Error Learning Library**: Browse and learn from common programming errors
- **Multi-Language Support**: Analyze code in JavaScript, Python, Java, C++, and more
- **Beginner-Friendly**: Clear, simple explanations without jargon
- **Responsive Design**: Works on desktop, tablet, and mobile

## 📋 Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool with hot reload
- **TailwindCSS** - Styling
- **Radix UI** - Accessible components
- **tRPC** - Type-safe API client

### Backend
- **Express.js** - Web framework
- **tRPC** - Type-safe API framework
- **OpenAI API** - LLM integration
- **Netlify Functions** - Serverless deployment

### Deployment
- **Netlify** - Hosting and serverless functions
- **CDN** - Global content delivery

## 🏃 Quick Start

### Local Development

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your OPENAI_API_KEY
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
pnpm run build
```

### Deploy to Netlify

See `NETLIFY_DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

## 📁 Project Structure

```
code-debug-helper/
├── client/                    # React frontend
│   ├── src/
│   │   ├── App.tsx           # Main app component
│   │   ├── pages/            # Page components (Editor, Learn, etc.)
│   │   ├── components/       # Reusable UI components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities (tRPC client, etc.)
│   │   └── main.tsx          # React entry point
│   ├── public/               # Static assets
│   └── index.html            # HTML template
│
├── server/                    # Express backend
│   ├── _core/                # Core server utilities
│   │   ├── index.ts          # Server entry point
│   │   ├── trpc.ts           # tRPC setup
│   │   ├── context.ts        # Request context
│   │   ├── llm.ts            # OpenAI integration
│   │   ├── oauth.ts          # OAuth handling
│   │   └── vite.ts           # Vite integration
│   ├── routers.ts            # tRPC route definitions
│   ├── db.ts                 # Database setup
│   └── storage.ts            # File storage
│
├── shared/                    # Shared code
│   ├── types.ts              # Shared TypeScript types
│   ├── const.ts              # Constants
│   └── errorLibrary.ts       # Error examples database
│
├── netlify/                   # Netlify-specific files
│   └── functions/
│       └── api.ts            # Serverless function handler
│
├── netlify.toml              # Netlify configuration
├── .netlifyignore            # Files to exclude from deployment
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies and scripts
└── NETLIFY_DEPLOYMENT_GUIDE.md  # Deployment instructions
```

## 🔌 API Endpoints

All API endpoints are under `/api/trpc/`:

### Code Analysis
- **POST** `/api/trpc/code.analyze` - Analyze code for errors
  ```json
  {
    "code": "your code here",
    "language": "javascript",
    "errorMessage": "optional error message"
  }
  ```

### Code Execution
- **POST** `/api/trpc/code.execute` - Simulate code execution
  ```json
  {
    "code": "your code here",
    "language": "python"
  }
  ```

### Learning Resources
- **GET** `/api/trpc/learn.getCategories` - Get error categories
- **GET** `/api/trpc/learn.getExamples` - Get error examples
- **GET** `/api/trpc/learn.getExample` - Get specific example

### Authentication
- **GET** `/api/trpc/auth.me` - Get current user
- **POST** `/api/trpc/auth.logout` - Logout user

## 🌍 Deployment

### Netlify Deployment

1. **Push to Git repository** (GitHub, GitLab, or Bitbucket)
2. **Connect to Netlify**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Import an existing project"
   - Select your repository
3. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist/public`
   - Functions directory: `netlify/functions`
4. **Set environment variables** in Netlify dashboard:
   - `OPENAI_API_KEY`
   - Any other required variables
5. **Deploy** - Netlify will automatically deploy on git push

For detailed instructions, see `NETLIFY_DEPLOYMENT_GUIDE.md`.

## 📚 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start development server with hot reload |
| `pnpm run build` | Build frontend and backend for production |
| `pnpm run start` | Start production server locally |
| `pnpm run check` | Type-check TypeScript |
| `pnpm run format` | Format code with Prettier |
| `pnpm run test` | Run tests with Vitest |
| `pnpm run db:push` | Push database schema changes |

## 🔐 Environment Variables

Create a `.env.local` file with:

```env
OPENAI_API_KEY=your-api-key
DATABASE_URL=optional-database-url
NODE_ENV=development
```

See `.env.example` for all available variables.

## 🎨 Customization

### Styling
- Modify `client/src/index.css` for global styles
- Use TailwindCSS classes in components
- Components use Radix UI for accessibility

### Pages
- Add new pages in `client/src/pages/`
- Update routing in `client/src/App.tsx`

### API Routes
- Add new routes in `server/routers.ts`
- Use tRPC for type-safe API definitions

## 🐛 Troubleshooting

### Development Issues
- **Port already in use**: Change port with `PORT=3001 pnpm run dev`
- **Dependencies failing**: Run `pnpm install` again
- **Build errors**: Run `pnpm run check` to see TypeScript errors

### Deployment Issues
- **Build fails on Netlify**: Check the build log in Netlify dashboard
- **API returns 404**: Verify function is deployed in Netlify Functions tab
- **Environment variables not working**: Redeploy after adding variables

See `NETLIFY_DEPLOYMENT_GUIDE.md` for more troubleshooting tips.

## 📖 Documentation

- `QUICK_START.md` - Get started in 5 minutes
- `NETLIFY_DEPLOYMENT_GUIDE.md` - Complete deployment guide
- `README_NETLIFY.md` - This file
- Inline code comments for implementation details

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run `pnpm run format` to format code
4. Run `pnpm run check` to check types
5. Push and create a pull request

## 📄 License

MIT - See LICENSE file for details

## 🆘 Support

- **Documentation**: Check the guides in this repository
- **Issues**: Review error messages in console
- **Netlify Help**: Visit [docs.netlify.com](https://docs.netlify.com/)

## 🚀 Next Steps

1. Read `QUICK_START.md` for local development
2. Follow `NETLIFY_DEPLOYMENT_GUIDE.md` to deploy
3. Customize the application for your needs
4. Monitor and optimize performance

---

**Version**: 1.0.0  
**Last Updated**: March 2026  
**Maintained by**: Code Debug Helper Team
