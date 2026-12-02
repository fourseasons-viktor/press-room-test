# Contentful + Next.js

A minimal Next.js App Router project using JavaScript/JSX, Tailwind CSS, and
Contentful server-side content fetching. Inter is bundled locally and used
throughout to match the supplied design.

## Requirements

- Node.js 20.9 or later
- A Contentful space with a published delivery environment

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and set your Contentful space ID and
   Content Delivery API access token. Find them in **Contentful → Settings →
   API keys**. Keep tokens server-side; do not prefix them with `NEXT_PUBLIC_`.
3. Set `CONTENTFUL_MANAGEMENT_TOKEN` in `.env.local` to a Content Management
   API token from Contentful. From the project directory, run:

   ```bash
   npm run contentful:setup
   ```

   If Node reports `SELF_SIGNED_CERT_IN_CHAIN` on Windows, enable the Windows
   certificate store in the same terminal before running setup or starting the
   site:

   ```powershell
   $env:NODE_USE_SYSTEM_CA = '1'
   ```

   In Command Prompt, use `set "NODE_USE_SYSTEM_CA=1"` instead. Do not disable
   TLS certificate checks.

   This creates and publishes the `blogPost`, `siteSettings`, and `homePage`
   content types. It seeds the sample articles and initial site copy from
   `src/lib/placeholder-articles.mjs` and `src/lib/site-content.mjs`. It skips
   entries whose slug/key already exists, so rerunning it will not overwrite
   edits made in Contentful.
4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

The header, footer, home page, and article-page labels fetch published
`siteSettings` and `homePage` entries. Article pages and cards use published
`blogPost` entries. When credentials or site entries are missing, local sample
copy is used; Contentful request errors are shown as notices and logged on the
server. Add a Contentful asset to the home page's `Hero image` field to replace
the hero placeholder. Gallery images accept image URLs in the `Gallery images`
object field; the setup script does not upload local image files.

If your content type or field IDs differ, update the query and mapping in
`src/lib/contentful.js`. The homepage gallery and hero use designed image
placeholders until image content is connected.

## Commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run contentful:setup` — create the Contentful model and seed sample posts
- `npm run lint` — run ESLint
