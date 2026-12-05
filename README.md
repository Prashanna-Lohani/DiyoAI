# Diyo.ai

| Folder    | What it is                                   | Run (from `client/`)       | Port |
| --------- | -------------------------------------------- | -------------------------- | ---- |
| `client/` | The public website (Next.js)                 | `pnpm run dev:client`      | 3000 |
| `admin/`  | The admin panel: login and content editor    | `pnpm run dev:admin`       | 3001 |
| `backend/`| The API (Django + Postgres) the admin uses   | see below                  | 8000 |

- Each folder is its own project with its own `package.json` and `node_modules`. Run `pnpm install` once in each.
- The admin saves edits (content, blog posts, uploaded pictures) through the backend API into the `diyo-site` Postgres database.
- Backend setup, once: `cd backend && python3 -m venv venv && venv/bin/pip install -r requirements.txt && venv/bin/python manage.py migrate`, then create the admin account with `venv/bin/python manage.py createsuperuser` (email as the username). Run it with `venv/bin/python manage.py runserver`.
- Contact-form emails are sent by the backend over SMTP. Copy `backend/.env.example` to `backend/.env` and fill in `EMAIL_HOST_USER` / `EMAIL_HOST_PASSWORD` (Gmail: use an App password). Choose who receives them in the admin under **Contact us**; use "Send a test email" there to check it works.
- Database settings default to your local Postgres; override with `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`.
- `venv/bin/python manage.py import_content` copies older edits from `client/src/content/data/*.json` into the database (one time).
- The admin imports the website's content definitions from `client/src/content` (the `@client/*` alias).
- Admin settings live in `admin/.env.local` (see `admin/.env.example`): the signing secret and `API_URL`.
- `netlify.toml` builds only `client/`.
