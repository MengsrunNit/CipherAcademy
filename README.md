# CipherAcademy

**Learn cryptography through stories, illustrations, and hands-on experiments in English and Khmer (ភាសាខ្មែរ).**

How can two people hear the same radio message, yet only one understands it? CipherAcademy starts with the story of Enigma, follows a private message from Phnom Penh to Kampot, and lets readers experiment with a cipher key. Beginners can start anywhere, without an account or a prerequisite quiz.

[Quick start](#quick-start) · [Local development](#local-development) · [Architecture](docs/ARCHITECTURE.md) · [Self-hosting](docs/HOSTING.md)

## Quick start

Install Docker Desktop or Docker Engine with Docker Compose. From the repository root, run

```sh
docker compose up -d --build --wait
```

Open **[CipherAcademy at localhost:8088](http://localhost:8088/)**. Compose builds the website and starts Caddy, the Node.js API, and PostgreSQL 18. You only need Docker for this setup.

### Explore the first collection

[The World of Secret Messages](http://localhost:8088/#/paths/secret-messages) connects three independent activities.

| Start with | What you'll discover |
| --- | --- |
| [The Enigma story](http://localhost:8088/#/stories/enigma) | How a wartime radio operator could copy every letter without understanding the message |
| [What is encryption?](http://localhost:8088/#/concepts/encryption) | What happens to a private message between two phones |
| [How ciphers work](http://localhost:8088/#/learn) | How changing a key changes the symbols in a message |

Browse the [library](http://localhost:8088/#/library) by topic or article type, or try the optional [locker mission](http://localhost:8088/#/missions/locker). The header lets you switch languages, adjust text size, and choose a light or dark theme.

### Edit and publish articles

A fresh installation includes a bilingual example draft. To sign in to the [article editor](http://localhost:8088/#/admin), retrieve the password generated for your local installation.

```sh
docker compose exec api cat /app/data/admin-password
```

Keep the password private. If you set `ACADEMY_ADMIN_PASSWORD`, use that value instead.

The Tiptap editor supports images, captions, tables, and article previews. Publish standalone stories or organize lessons into modules and chapters. Saving a draft keeps the current public version visible until you publish both translations together.

### Manage the local stack

| Command | Purpose |
| --- | --- |
| `docker compose ps` | Check service health |
| `docker compose logs --tail=50` | Inspect recent startup logs |
| `docker compose down` | Stop the stack and retain its data |
| `docker compose up -d --build --wait` | Rebuild and start after code changes |

> [!IMPORTANT]
> Docker stores articles, uploads, and credentials in named volumes, separate from any PostgreSQL installation on your machine. Running `docker compose down -v` deletes those volumes. See the [backup instructions](docs/HOSTING.md#docker-compose) before removing them.

## Architecture

The frontend and backend are separate npm workspaces with one lockfile. The browser uses the same origin for the website and API. Caddy routes requests in Docker, and Vite proxies API requests during local development.

| Directory | Responsibility |
| --- | --- |
| [frontend/](frontend/) | Vue 3, TypeScript, Tiptap, bilingual content, and Vitest tests |
| [backend/](backend/) | Node.js API, PostgreSQL storage, image processing with Sharp, and integration tests |
| [docker/](docker/) | PostgreSQL initialization and application role setup |
| [docs/](docs/) | Architecture, deployment, product decisions, and example articles |

The [architecture guide](docs/ARCHITECTURE.md) explains how published articles, private drafts, and built-in stories fit together.

## Local development

For development outside Docker, use PostgreSQL and the Node.js version pinned in [`.nvmrc`](.nvmrc). Run all commands from the repository root.

```sh
nvm install
nvm use
npm ci
```

1. [Configure PostgreSQL](docs/HOSTING.md#postgresql-setup) and set `DATABASE_URL` in `.env.local`. Run `npm run db:init` only for a new, empty database.
2. Follow the [local sign-in setup](docs/HOSTING.md#local-development) to start `npm run api` with an admin password in the first terminal.
3. Run `npm run dev` in a second terminal and open the URL printed by Vite.

Add dependencies to the workspace that uses them with `npm install <package> --workspace=frontend` or `npm install <package> --workspace=backend`.

### Tests and builds

| Command | Purpose |
| --- | --- |
| `npm test` | Run frontend tests |
| `npm run test:api` | Run backend integration tests in a temporary PostgreSQL schema |
| `npm run typecheck` | Check TypeScript and Vue components |
| `npm run build` | Type-check and build the website into `frontend/dist/` |
| `npm run preview` | Preview the compiled frontend locally |

## Product direction

The current focus is making cryptography accessible to beginners through bilingual stories and optional learning paths. The [roadmap](docs/product/PRODUCT_ROADMAP.md) covers future expansion into mathematics and computer science.

- [Product vision](docs/product/PRODUCT_VISION.md) — Audience and learning goals
- [Design direction](docs/product/DESIGN_DIRECTION.md) — Typography, reading preferences, and responsive layouts
- [Product decisions](docs/product/OPEN_DECISIONS.md) — Approved priorities and open questions
- [Hosting guide](docs/HOSTING.md) — Configuration, backups, migration, and HTTPS deployment
