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

   This creates and publishes the `fr-CA` locale (falling back to `en-US`),
   enables localization on content fields, and publishes English and French
   versions of the articles, site settings, and home page. Existing translations
   are preserved when the script is rerun.
4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

The site is available at `/en` and `/fr`; `/` redirects to `/en`, and the
language link switches between translations of the current page. Contentful's
`en-US` and `fr-CA` locales provide translated `siteSettings`, `homePage`, and
`blogPost` content. When credentials or entries are missing, local sample copy
is used; Contentful request errors are shown as notices and logged on the
server. Add Contentful assets to the home page's `Hero image` and article
`Hero image` fields to replace the image placeholders. Gallery items accept
image URLs in the `Gallery images` object field; the setup script does not
upload local image files.

If your content type or field IDs differ, update the query and mapping in
`src/lib/contentful.js`.

## Commands

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run contentful:setup` — configure locales, models, and bilingual entries
- `npm run lint` — run ESLint
