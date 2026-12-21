# CipherAcademy architecture

## Application boundaries

The [root package](../package.json) delegates commands to two npm workspaces. The [Vue application](../frontend/package.json) communicates with the [Node.js backend](../backend/package.json) through same-origin HTTP under `/api`. Vite proxies development requests and Caddy handles the production build. Each workspace declares its own dependencies. The shared lockfile at the root pins versions.

[Compose](../compose.yaml) uses the [frontend Dockerfile](../frontend/Dockerfile) and [backend Dockerfile](../backend/Dockerfile) with filtered workspace installs. The API container reads the bundled seed files from `docs/lessons/` and uploaded media from the existing `/app/data` volume. Local development reads `.env.local` and `data/` at the repository root.

## Lesson storage

The Vue app uses the same-origin [Node API](../backend/src/api.mjs). A [node-postgres pool](../backend/src/database.mjs) connects to PostgreSQL with DATABASE_URL. Each article has an integer ID, an independent draft and nullable published snapshot in JSONB, and an integer revision. A conditional update checks the revision and feature key atomically. A unique expression index prevents two overrides of one built-in page. The public API returns only published snapshots. Admin sessions remain in memory and uploaded images stay on disk.

The [setup script](../backend/src/setup.mjs) imports SQLite read-only, checks all decoded documents in a transaction and resets the next identity for new articles. See [setup, migration and backups](HOSTING.md#postgresql-setup) for deployment instructions.

## Visual lesson editing

The bilingual editor loads Tiptap on demand. Each language has its own title and body. Legacy bodies remain Markdown strings until edited. Tiptap saves JSON documents, including image references and captions. Preview and public pages share LessonContent and sanitize the rendered HTML. Uploaded WebP files stay outside the static site. See [hosting and backups](HOSTING.md#visual-editing-and-images).

## First reading collection

The three destinations in [discovery.ts](../frontend/src/data/discovery.ts) are shared by library search, the optional path and related reading. [DiscoveryView.vue](../frontend/src/views/DiscoveryView.vue) renders the bilingual story, concept and path. These curated pages ship with the client and remain available without the lesson API. The [catalog](../frontend/src/catalog.ts) overlays published PostgreSQL versions of the two built-in articles by stable feature key. If the API is unavailable the bundled originals are shown. Saving a draft never changes its published copy.
