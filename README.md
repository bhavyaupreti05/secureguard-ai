# ── SecureGuard AI — README ─────────────────────────────────────
# (Replace this with your full README when publishing)

## SecureGuard AI

AI-powered OWASP Top 10 vulnerability scanner for modern applications.

### Tech Stack
- **Frontend**: React, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, Anthropic Claude AI
- **Deploy**: Vercel (frontend) + Render (backend)

### Quick Start

```bash
# Install all dependencies
npm run install:all

# Start backend (port 4000)
npm run start:server

# Start frontend (port 3000)
npm run start:client
```

### Environment Variables

**Server** (`server/.env`):
```
PORT=4000
ANTHROPIC_API_KEY=your_key_here
CLIENT_URL=http://localhost:3000
```

**Client** (`client/.env.local`):
```
REACT_APP_API_URL=   # empty = uses proxy in dev
```

### Deployment

See the deployment guide for full Vercel + Render instructions.
