# Hosting the lesson dashboard

Run the API and static site on the same domain. The API uses Node 22.23.3 and PostgreSQL (tested with PostgreSQL 18). It supports one administrator with an eight-hour session. Restarting the process ends sessions. Use one process and persistent disk.

## Docker Compose

Run `docker compose up -d --build --wait` from the repository root. Docker builds the Vue site, proxies API calls through Caddy and starts PostgreSQL 18 on a private network. No local Node installation, PostgreSQL installation or environment file is needed. Open [the site](http://localhost:8088/) and use [the editor](http://localhost:8088/#/admin). The bundled stories are available immediately. The example article is a private draft.

- Retrieve the generated password with `docker compose exec api cat /app/data/admin-password`. Keep this output private. Alternatively, supply `ACADEMY_ADMIN_PASSWORD` in your shell before starting Compose, with at least 16 characters. The override takes precedence while set. It does not change the generated password file.
- To use another port, run `ACADEMY_PORT=8090 docker compose up -d --build --wait`. Only the website is exposed, on loopback. Local HTTP cookies are enabled. For internet hosting use HTTPS and set LOCAL_HTTP to 0 behind the TLS proxy.
- Run `docker compose ps` to check health and `docker compose logs --tail=50` to diagnose startup failures. Run the original start command after code changes. Run `docker compose down` to stop. Avoid `down -v` unless you intend to erase all Compose data.
- Named volumes hold the PostgreSQL cluster, database credentials and app data (images and generated editor password). Preserve all three across upgrades. No articles, backups or secrets from the host database are included in the build. A local non-Docker installation remains independent.
- To back up a running stack, pause editing, create a private backup directory outside the web root, and save both the database and application files. The following commands use a new directory for each backup.

```sh
umask 077
backup=$(mktemp -d "$HOME/cipheracademy-backup.XXXXXX")
docker compose exec -T db pg_dump -U postgres -Fc cipheracademy > "$backup/academy.dump"
docker compose cp api:/app/data "$backup/data"
```

## PostgreSQL setup

Use Node 22.23.3 and run `npm ci` in the repository root. Run all npm commands below from that root. Provision an empty UTF-8 database and a dedicated login that owns it. On a local PostgreSQL installation with an administrative shell login you can use these commands once.

```sh
createuser --pwprompt cipheracademy
createdb --owner=cipheracademy --encoding=UTF8 cipheracademy
```

Set `DATABASE_URL` in the Git-ignored `.env.local` using the form `postgresql://cipheracademy:URL_ENCODED_PASSWORD@127.0.0.1:5432/cipheracademy`. Protect the file with `chmod 600 .env.local`. Keep this connection string server-side. The database login and the editor password are separate.

- **New installation** — Run `npm run db:init` once to create tables and the bilingual example draft.
- **Existing SQLite site** — Stop the old API, make a backup, then run `npm run db:migrate` and `npm run db:verify` before starting the new API. Skip initialization. These commands read `data/academy.sqlite` by default. Set `LESSON_DB` to use a different SQLite source. Node may print an experimental SQLite warning during import. The normal API uses PostgreSQL only.
- **Already migrated** — Start the API normally. Verification compares against a frozen SQLite snapshot, so it should report differences after new edits. The importer refuses to overwrite differing records.

The migration transaction preserves IDs, revisions, bilingual drafts and published copies. It leaves SQLite untouched. Before accepting new edits, rollback is possible by stopping the new API and running the previous SQLite API against that file. After new edits, preserve PostgreSQL first. The old file does not receive those changes.

## Local development

After installing packages and setting up PostgreSQL above, use two terminals in the project root. In the first, use zsh to choose a unique password of at least 16 characters. This prompt keeps the password out of shell history.

```sh
nvm use
read -rs 'ADMIN_PASSWORD?Admin password: '
echo
LOCAL_HTTP=1 ADMIN_PASSWORD="$ADMIN_PASSWORD" npm run api
```

In the other terminal run nvm use and npm run dev. Open the URL Vite prints and choose Article editor. The initialization command imports the two Lesson 01 Markdown files as a single private draft. The interactive control in that draft is a text mockup. New edits live in PostgreSQL. Editing the Markdown files later will not replace database content.

Use the editor's English and Khmer buttons to edit each version. Save draft leaves the public version unchanged. Publish makes both translations available together. Unpublish removes the public version and keeps the current draft. Choose a content type and topic independently. Use Standalone for an article outside the course. For In a module, enter a module and lesson number, optionally adding a chapter. Numbers range from 1 to 999 and determine order. Distinct positions are recommended, but duplicate numbers are allowed. Existing numbered articles default to Lesson and Cryptography until you change them. Both languages share one classification.

The Enigma story and encryption concept appear as Original in the editor until saved. Publish replaces the visible text on the original route. Restore original removes the public override and retains the edited draft. Illustrations, sources, teasers, path order and the interactive experiment remain part of the application.

## Visual editing and images

The Tiptap editor opens existing Markdown and saves each edited language as structured JSON. Preview the formatting before publishing. Use the toolbar for headings, lists, quotes, links and tables. Use **+ Image**, drop files or paste from the clipboard. Select an image to edit its description, caption, alignment and width.

Uploads accept static JPEG, PNG and WebP images up to 8 MiB and 32 megapixels. The API uses Sharp to rotate, resize to at most 1920 pixels on the longest edge and encode WebP files in `data/images`. Keep this directory private and back it up with the database. Only images referenced by a published lesson are served to signed-out visitors. Removing images from a lesson leaves files on disk, including uploads from unsaved drafts.

## Production example for a Linux server with Caddy

1. Run `npm ci` and `npm run build`. Copy only the contents of `frontend/dist/` to `/srv/academy/public`. In `/srv/academy/app`, preserve the relative paths of `package.json`, `package-lock.json`, `backend/package.json`, `backend/src/`, `docs/lessons/01-en.md` and `docs/lessons/01-km.md`. Run `npm ci --workspace=backend --omit=dev` there on the target machine to install the Node.js API dependencies for that platform. Keep source, drafts and environment files outside the web root. Never expose the repository or Vite development server.
2. Create an unprivileged academy service user with read access to app and write access only to app/data. Keep that directory across releases. Back up PostgreSQL and data/images together. For example, with PostgreSQL client credentials configured, use `pg_dump -Fc -d cipheracademy -f academy.dump` and restore into an empty destination with `pg_restore --exit-on-error --no-owner -d cipheracademy academy.dump`. Run the restore as the destination database owner. Keep backups outside the web root. Pause edits while moving a site.
3. Supply DATABASE_URL and a randomly generated ADMIN_PASSWORD through a protected service environment file, /etc/academy.env, readable only by root. Leave LOCAL_HTTP unset. Example systemd unit follows. Adjust the absolute Node path for the host.

```ini
[Unit]
Description=CipherAcademy lesson API
After=network.target

[Service]
User=academy
WorkingDirectory=/srv/academy/app
EnvironmentFile=/etc/academy.env
ExecStart=/usr/bin/node backend/src/api.mjs
Restart=on-failure
UMask=0077

[Install]
WantedBy=multi-user.target
```

4. Initialize, migrate or restore the database before enabling the service. Point the domain at the server and configure HTTPS. Replace the example domain in this Caddyfile.

```
academy.example.org {
  handle /api/* {
    reverse_proxy 127.0.0.1:8787
  }
  handle {
    root * /srv/academy/public
    file_server
  }
}
```

5. Verify HTTPS, signed-out access, sign-in, draft visibility and publication from a separate browser session. Keep port 8787 private. Do not enable cross-origin access. Run `npm run test:api` in development. It creates and removes a unique PostgreSQL schema and requires permission to create schemas.
