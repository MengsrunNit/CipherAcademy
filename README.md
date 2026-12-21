# CipherAcademy

CipherAcademy helps beginners discover cryptography through stories, visual explanations and optional experiments in English and Khmer.

**Current priority** — The first collection opens with Enigma at `#/stories/enigma`. The [approved direction](docs/product/OPEN_DECISIONS.md) prioritizes reading over mission expansion. The optional path at `#/paths/secret-messages` connects the story to `#/concepts/encryption` and the existing experiment. The public dashboard is at `#/`, the searchable library at `#/library`, the editor at `#/admin` and the existing cipher activity at `#/learn`. Lesson 01 starts as a draft. See [local setup and self-hosting](docs/HOSTING.md) for the required Node API and PostgreSQL database.

## Quick start with Docker Compose

Install Docker Desktop or Docker Engine with Compose. From the project root, run

```sh
docker compose up -d --build --wait
```

Open [CipherAcademy](http://localhost:8088/) or the [article editor](http://localhost:8088/#/admin). To view your generated local admin password, run

```sh
docker compose exec api cat /app/data/admin-password
```

The first start builds Vue and starts Caddy, the Node API and PostgreSQL 18. Docker uses separate storage with one private example draft. It leaves your host database and `.env.local` alone. Run `docker compose down` to stop the stack and retain data. See [Docker setup](docs/HOSTING.md#docker-compose) for backups and configuration.

## Repository layout

[Frontend](frontend/package.json) and [backend](backend/package.json) are separate npm workspaces in one repository. Run the commands below from the repository root. A single `npm ci` installs both applications using the shared lockfile.

| Directory | Contents |
| --- | --- |
| `frontend/` | Vue, TypeScript, Tiptap, Vite, UI tests and the Caddy image |
| `backend/` | Node.js API, PostgreSQL, image handling, database setup and API tests |
| `docker/` | PostgreSQL startup and role setup |
| `docs/` | Architecture, hosting, design and seed articles |
| `data/` | Local uploads and backups, ignored by Git |

Add dependencies to the application that uses them with `npm install <package> --workspace=frontend` or `npm install <package> --workspace=backend`.

## Local development without Docker

Use Node 22.23.3 from .nvmrc. From a fresh checkout with nvm installed, run the following commands.

```sh
nvm install
nvm use
npm ci
```

Follow the [two-terminal startup instructions](docs/HOSTING.md#local-development). For the locker, open Missions. Select the locker. Reveal hints as needed. After solving, choose Replay locker to try again without losing completion.

- `npm run dev` starts the frontend. `npm run api` starts the Node.js backend with the database and admin settings described in the hosting guide.
- `npm test` runs frontend Vitest tests once.
- `npm run test:api` runs backend integration checks in an isolated PostgreSQL schema.
- `npm run typecheck` checks TypeScript and Vue components.
- `npm run build` type-checks and builds the static site in `frontend/dist/`.
- `npm run preview` serves the production build locally.

The initial dependency resolution hit an internal npm 10 error. If it recurs, use `npx --yes npm@11 ci` with the lockfile.

## Earlier game direction

Players join a fictional Khmer codebreaking academy as apprentices. Secret-agent missions inspire the play, historical detective work inspires the learning, and a vintage 1940s atmosphere ties them together.

[Product Decision 001](docs/product/OPEN_DECISIONS.md) puts complete beginners first. Players of any age or technical background can start for fun and discover cryptography through play. Accessible education for Khmer speakers is central to the experience, which welcomes an international audience.

Phase 1 focuses on self-paced puzzles and discovery for English and Khmer speakers. Phase 2 introduces live group guessing games inspired by Kahoot.

**Product Decision 002 — Progressive Discovery** establishes the learning philosophy **Play → Experiment → Discover → Understand**. Apprentices begin with visual mysteries and gradually discover patterns, substitution, and Caesar shifts. Technical names come after hands-on discovery.

**Product Decision 003** sets three broad Phase 1 milestones. Evaluate the playable prototype before expanding to a complete introductory MVP, then review the MVP before growing the learning playground.

**Product Decision 004** starts with English and Khmer guidance and visual puzzles that require no English proficiency. Later missions will introduce puzzles using Khmer script.

**Product Decision 005 — Guided Freedom** gives players a recommended next mission and visible progress. They can explore, skip without penalty, and replay missions.

**Product Decision 006 — Codebreaker → Experimenter → Cipher Creator → Challenger.** Phase 1 grows from solving missions to modifying ciphers, creating personal alphabets, and sharing encrypted challenges by link. Friends can play at different times.

**Product Decision 007 — Modern Vintage Hybrid** brings a warm, mysterious Khmer academy to mobile and desktop. Accessible play takes priority over period decoration. The [Stage 2 revision](docs/product/DESIGN_DIRECTION.md) uses a modern red and blue interface with historical storytelling.

## Product documents

| Document | What it covers |
| --- | --- |
| [Product vision](docs/product/PRODUCT_VISION.md) | Audience, problems, principles, and a sample mission |
| [Product roadmap](docs/product/PRODUCT_ROADMAP.md) | Approved milestones, proposed MVP scope, exclusions, and later opportunities |
| [Design direction](docs/product/DESIGN_DIRECTION.md) | Visual identity, cultural references, feedback, and language support |
| [Open decisions](docs/product/OPEN_DECISIONS.md) | Approved decisions and remaining questions |

## Decision status

- **Confirmed** means the product owner has chosen this direction.
- **Proposed** means an idea is available for review, including examples, targets, and suggested exclusions.
- **Open** means a decision is still needed. A recommendation does not resolve it.
