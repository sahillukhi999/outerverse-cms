# OuterVerse website + CMS

The OuterVerse website (Next.js 16) with a built-in admin panel (Payload CMS 3) at `/admin`.
Every page, section, image, project, product and team member is editable there.

---

## Put it online (Netlify, about 5 minutes, nothing to type)

1. **Deploy** this project to Netlify, in either of these ways (both run the build Netlify needs):
   - **GitHub (recommended):** push this folder to a GitHub repo, then Netlify → *Add new project* → *Import an existing project* → pick the repo → *Deploy*.
     Every later push redeploys automatically.
   - **Command line:** inside this folder run `npx netlify-cli deploy --build --prod` and follow the prompts to log in and create the site.

   Don't use drag-and-drop ("Netlify Drop"): it uploads files without building them, so the site and admin won't run.
   Netlify reads `netlify.toml`, so there are no build settings to fill in.
2. **Database:** Netlify creates the database automatically on the first deploy, because the project uses `@netlify/database`,
   and applies the tables in `netlify/database/migrations` just before the site goes live.
   Netlify Database is only available on Netlify's credit-based plans. If the project's *Database* page says it isn't available, check your plan under *Billing*.
3. Open **`your-site.netlify.app/admin`** and create your admin account.
   Do this straight away: the first person to open `/admin` on a new site creates the admin login.
4. On the dashboard, click **Import starter content**. The projects, case studies, testimonials, newsletters, team, pages and images from the original OuterVerse website are copied in (a few minutes; click again if it says it isn't finished).

Images you upload are stored in **Netlify Blobs**, which every Netlify site has, with no setup.
Edits go live as soon as you publish. Redeploying never touches your content.

> If the site shows *"The database isn't connected yet"*, open the project's **Database** page in Netlify to check it exists, then trigger a new deploy.

---

## Run it on your computer

Needs Node 22.

```bash
npm install --legacy-peer-deps
cp env.example .env
npm run seed        # copies the old website's content and images into a local database file (a few minutes)
npm run dev         # http://localhost:3000  ·  admin at http://localhost:3000/admin
```

On first visit to `/admin`, create your admin account.

---

## What the admin can edit

| In the admin | What it controls |
|---|---|
| **Pages** | Every page. The page with slug `home` is the homepage. Each page is built from sections you can add, drag to reorder and remove. Pages have drafts, version history and SEO fields. |
| **Projects** | Portfolio and case studies. Each project gets its own page at `/projects/<slug>` with cover image, results, write-up and gallery. |
| **Products** | OuterVerse's own products (homepage products section). |
| **Team** | Leadership cards: photo, role, credentials, highlights, email. Order by the "Order" number. |
| **Media** | Every image. Upload once, use anywhere. Images are resized automatically. |
| **Site settings** | Logo, menu links, header button, contact details, social links bar, footer (heading, button, ribbon images, big text, links), default SEO, and whether the loader animation shows. |
| **Users** | Who can log into the admin. |

### Page sections (blocks)

Homepage sections:
Hero with 3D ring · About (photo grid) · Big sliding text · Services cards · Orange practices switcher · Products · Process rows (parallax) · Projects table · Crossing text bands · Team cards

General sections for new pages:
Page header · Text + image · Text (rich text) · Projects grid · Image gallery · Call to action

### Adding a new page

Pages → Create new → set a title and slug (e.g. `careers` → `/careers`) → add sections → **Publish**.
To show it in the menu, add a link in Site settings → Header.

Use **Save draft** to work on changes without publishing, and the eye icon to preview.

---

## Other hosts

Any Node host works (Railway, Render, a VPS). Set `DATABASE_URL` to a Postgres connection string, create the tables once with
`npx payload migrate`, then run `npm run build` and `npm start`.
On a server with a permanent disk images are stored in `/media`; otherwise set the `S3_*` settings (see `env.example`).

## Database on Supabase

One Supabase project holds everything: the content (Postgres) and the images (Storage). The host (Vercel, Netlify…)
only runs the site, so it can be replaced without losing anything.

**Move in** (once). In `.env`, add the new project's details (Supabase → Connect → *Session pooler*, and
Storage → S3 access keys; the bucket is `media`), and the live database if copying from it:

```
SUPABASE_DATABASE_URL=postgresql://postgres.<ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres
SUPABASE_S3_ENDPOINT=https://<ref>.supabase.co/storage/v1/s3
SUPABASE_S3_REGION=<region>
SUPABASE_S3_ACCESS_KEY_ID=…
SUPABASE_S3_SECRET_ACCESS_KEY=…
SUPABASE_S3_BUCKET=media
LIVE_DATABASE_URL=…        # optional: copy from the live site's database instead of the local one
LIVE_SITE_URL=https://…    # optional: fetch images that aren't in the local media folder
```

Then `npm run db:move`. It creates the tables, copies every row (same IDs), uploads the images and checks the row
counts. It refuses to touch a database that already has data unless you add `-- --replace`.

**Switch over.** Point the site at Supabase, locally in `.env` and on the host under its environment variables:
`DATABASE_URL`, `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, and keep
`PAYLOAD_SECRET` the same everywhere. Redeploy.

On Vercel, `DATABASE_URL` must be the *Transaction pooler* string (port **6543**). The session pooler (5432) accepts
only 15 clients, and a few copies of the site running at once use them up: pages then fail at random with
"This page couldn't load" and work on retry. Do not copy `NEXT_PUBLIC_SERVER_URL` from a local `.env` to the host;
without it the site uses its Vercel address.

**Back up.** `npm run db:backup` saves the database as one SQLite file plus every image into `backups/<date>/`
(or `BACKUP_DIR`, e.g. a Google Drive folder). The site runs straight from a backup (`DATABASE_URL=file:…/outerverse.db`),
and `npm run db:copy -- --from file:…/outerverse.db --to <postgres url>` puts it back into any Postgres.
After changing collections or blocks, run `npx payload migrate` against Supabase before deploying.

**Keep the tables private.** Supabase offers every table to its public web API. `db:move` switches on row level
security for all of them, but tables added later by migrations start open. Simplest: turn the Data API off
(Project settings → Data API). The CMS never uses it; it talks to Postgres directly.

---

## Changing the content model

- Collections: `src/collections/*`
- Site settings: `src/globals/SiteSettings.ts`
- Section (block) fields: `src/blocks/config.ts`
- Section designs: `src/components/blocks/*`
- Admin look and dashboard: `src/app/(payload)/custom.scss`, `src/components/admin/*`
- Styles: `src/app/(frontend)/styles.css`
- Scroll effects and smooth scrolling: `src/components/SiteEffects.tsx`

After changing fields:

1. `npm run generate:types`
2. Create a migration against any Postgres database: `DATABASE_URL=postgresql://… npx payload migrate:create <name>`
3. `npm run migrations:netlify` (converts it into the SQL file Netlify applies, in `netlify/database/migrations`)
4. Commit `src/migrations` and `netlify/database/migrations`, then deploy. Netlify applies the new tables before the site goes live.

To add a new section type: add its fields in `src/blocks/config.ts` (and to `allBlocks`), create its component in `src/components/blocks/`, and add it to `src/components/RenderBlocks.tsx`.


---

## Where the content comes from

The original site (Vite + Supabase) is no longer needed. Its data was imported into Payload, so **the CMS is the only source of truth**:

| Old site | Now in the CMS |
|---|---|
| `portfolio_projects` + `case_studies` | **Projects** (full case-study fields, gallery images in Media) |
| `testimonials` | **Testimonials** |
| `newsletters` | **Blog posts**, shown at `/blog` |
| Hardcoded FAQs, process, stats, services, team, contact | Page sections on **Pages** (Home, About, Contact) and **Site settings** |

`npm run seed` (or the dashboard button) re-runs the import and only adds what is missing. It reads the old Supabase project
through `LEGACY_SUPABASE_URL` / `LEGACY_SUPABASE_ANON_KEY` (see `src/seed/starter.ts`); you can delete that source once your
production database is populated.
