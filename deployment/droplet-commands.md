# Fabneon Technologies Limited — Production Deployment Runbook (Nuxt 4 SSR + MySQL + PM2)

## 1. Local / CI Build
```bash
npm ci
npm run build
```
This produces the Nitro production bundle in `.output/` (entry point: `.output/server/index.mjs`).

## 2. Upload Release Artifacts to Droplet (`/var/www/fabneon.com/app`)
Ship `.output/`, `ecosystem.config.cjs`, `package.json`, `package-lock.json`, `database/`, `src/data/` (seed inputs), and `scripts/submit_indexnow.mjs`. Never overwrite `.env` or `/var/www/fabneon.com/uploads/`:
```bash
ssh root@143.198.88.165 "mkdir -p /var/www/fabneon.com/app/src /var/www/fabneon.com/uploads"
rsync -avz --delete .output/ root@143.198.88.165:/var/www/fabneon.com/app/.output/
rsync -avz database/ root@143.198.88.165:/var/www/fabneon.com/app/database/
rsync -avz src/data/ root@143.198.88.165:/var/www/fabneon.com/app/src/data/
rsync -avz scripts/ root@143.198.88.165:/var/www/fabneon.com/app/scripts/
scp ecosystem.config.cjs package.json package-lock.json root@143.198.88.165:/var/www/fabneon.com/app/
```

## 3. Server Environment & First-Time Database Setup (Run on Droplet)
```bash
ssh root@143.198.88.165
cd /var/www/fabneon.com/app
```
1. Ensure `/var/www/fabneon.com/app/.env` exists with `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `AUTH_SECRET`, `UPLOAD_DIR=/var/www/fabneon.com/uploads`, `TURNSTILE_SECRET_KEY`, `TURNSTILE_SITE_KEY`, and `APP_URL=https://fabneon.com`.
2. Creating `.env` does **not** automatically export its variables to your interactive shell. Export `.env` with `set -a; source .env; set +a` so `mysql` receives `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`, install runtime dependencies via `npm ci --omit=dev` (using the uploaded `package-lock.json`), apply `database/schema.sql`, and seed initial content:
```bash
set -a
source .env
set +a
npm ci --omit=dev
mysql -h "${DB_HOST:-127.0.0.1}" -P "${DB_PORT:-3306}" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < database/schema.sql
npm run db:seed
```

## 4. Start / Zero-Downtime Reload via PM2
`ecosystem.config.cjs` explicitly loads `.env` via `node_args: '--env-file=.env'`:
```bash
pm2 startOrReload ecosystem.config.cjs --env production
pm2 save
```

## 5. Nginx Reverse Proxy Verification
Ensure `/etc/nginx/sites-available/fabneon.com` matches `deployment/fabneon_nginx.conf` (including HTTPS `www.fabneon.com` -> `https://fabneon.com` 301 redirect and `proxy_pass http://127.0.0.1:3002`):
```bash
nginx -t && systemctl reload nginx
```

## 6. Post-Cutover Verification Checklist (Mandatory)
1. Confirm Nitro SSR HTML, H1, and canonical on flagship DB-backed product (`/products/fabpharma`):
   ```bash
   curl -fsS https://fabneon.com/products/fabpharma | grep -E "<h1|rel=\"canonical\""
   ```
2. Confirm HTTPS `www` -> apex `301` redirect and final `200`:
   ```bash
   curl -sI https://www.fabneon.com/products | grep -iE "^(HTTP/|location:)"
   ```
3. Confirm all 6 legacy `/case-study/*` URLs return a single `301` to `/case-studies/<slug>` and resolve to `200` with matching canonical (exits nonzero on any mismatch):
   ```bash
   set -euo pipefail
   for s in gkiti repairsoft fabpharma centraio madrasah itrust; do
     expected="https://fabneon.com/case-studies/$s"
     hop=$(curl -s -o /dev/null -w "%{http_code} %{redirect_url}" "https://fabneon.com/case-study/$s")
     hop_code="${hop%% *}"
     hop_dest="${hop#* }"
     dest_code=$(curl -s -o /dev/null -w "%{http_code}" "$expected")
     canon=$(curl -s "$expected" | sed -n 's/.*rel="canonical" href="\([^"]*\)".*/\1/p' | head -n 1)
     echo "/case-study/$s -> [$hop_code -> $hop_dest] -> dest=$dest_code (canonical=$canon)"
     if [ "$hop_code" != "301" ] || [ "$hop_dest" != "$expected" ] || [ "$dest_code" != "200" ] || [ "$canon" != "$expected" ]; then
       echo "FAIL: redirect/canonical check failed for $s" >&2
       exit 1
     fi
   done
   ```
4. Confirm `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, and `/robots.txt` return `200`.
5. Submit `https://fabneon.com/sitemap.xml` in Google Search Console, then run IndexNow from `/var/www/fabneon.com/app` (reads live URLs directly from validated `sitemap.xml`):
   ```bash
   node scripts/submit_indexnow.mjs
   ```
