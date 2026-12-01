# Contributing

1. Fork the repo and create a branch from `main`.
2. Install dependencies with `npm ci` (Node version in `.nvmrc`).
3. Copy `.env.example` to `.env` and fill in your API keys.
4. Run `npm run dev` and open http://localhost:3005.
5. Before opening a pull request, make sure these pass:

   ```bash
   npm run lint
   npm run typecheck
   ```

Keep pull requests small and focused, and describe what changed and why.
