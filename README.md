# Diyo.ai

| Folder    | What it is                                   | Run (from `client/`)       | Port |
| --------- | -------------------------------------------- | -------------------------- | ---- |
| `client/` | The public website (Next.js)                 | `pnpm run dev:client`      | 3000 |
| `admin/`  | The admin panel: login and content editor    | `pnpm run dev:admin`       | 3001 |

- Each folder is its own project with its own `package.json` and `node_modules`. Run `pnpm install` once in each.
- The admin saves edits as JSON files in `client/src/content/data/` and uploaded blog pictures in `client/public/blog/uploads/`, so they are committed and deployed with the website.
- The admin imports the website's content definitions from `client/src/content` (the `@client/*` alias).
- Admin login settings live in `admin/.env.local` (see `admin/.env.example`).
- `netlify.toml` builds only `client/`.
