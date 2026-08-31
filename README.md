# TanStack Query paginated table example

Minimal Vite + React + TanStack Query + TanStack Router (file-based routes) app with a Fastify
backend serving paginated data.

```bash
pnpm install
pnpm dev
```

- Client: http://localhost:5173
- API: http://localhost:3000/api/users?page=1&pageSize=10 (proxied through the client at `/api`)
