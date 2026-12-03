# Bright Hearth

A static, multi-category reading site built with Next.js, TypeScript, Tailwind CSS, and MDX. It publishes four independent sections:

- Finance
- Bedtime stories
- Motivational stories
- Life and learning

Pages are generated at build time and written to the `out` folder, which is what Cloudflare Pages serves. There is no database and no API.

## Scripts

```bash
npm install
npm run dev
npm run build
```

On this Windows machine, Node does not see the system certificate store unless you start it with:

```bash
$env:NODE_OPTIONS="--use-system-ca"
```

Set that in the same terminal before `npm install` or `npm run build` if downloads fail with `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`. Cloudflare's build environment does not need that flag.

Before a public deploy, copy `env.example` to `.env.local` and set your real site URL:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Canonical links, Open Graph URLs, `robots.txt`, and the sitemap use this value. If it is missing, they fall back to `https://example.com`. Change the URL, then build again.

The public email is optional. Set `NEXT_PUBLIC_CONTACT_EMAIL` in the same environment file when you have an inbox you read, then build again. Until then the contact page says that no public email is published. Do not invent a company address or registration number. `NEXT_PUBLIC_PUBLISHER_NAME` is optional and defaults to Bright Hearth Editorial Team.

## Add a new article

You do not edit the homepage, the category page, or the router.

1. Create the same article twice, once in each language:

   - `content/en/<category>/<slug>.mdx`
   - `content/hi/<category>/<slug>.mdx`

   The filename must match. `content/en/finance/how-interest-works.mdx` and `content/hi/finance/how-interest-works.mdx` become `/en/finance/how-interest-works/` and `/hi/finance/how-interest-works/`. The header language control switches between those two addresses.

   Category folders:

   - `finance`
   - `bedtime-stories`
   - `motivational-stories`
   - `life-and-learning`

2. Start the file with this front matter:

```yaml
---
title: How Interest Works
description: One or two sentences that can stand alone in search results and on the article card.
category: finance
publishedAt: 2026-12-02
updatedAt: 2026-12-02
featuredImage: /images/finance/how-interest-works.svg
featuredImageAlt: Describe the picture in a full sentence.
author: Bright Hearth Editorial Team
tags:
  - saving
featured: false
---
```

`category` must match the folder. `updatedAt` cannot be earlier than `publishedAt`. `featuredImage` must point at a real file under `public`. Set `featured: true` on the article that should lead that category. The homepage lead is the newest article that has `featured: true`. A bedtime story also needs `ageMin` and `ageMax`, whole numbers of years, the same in both language files.

3. Write the article in Markdown under the front matter. Use `##` and `###` headings. Those headings become the table of contents. For a made-up example, use the callout:

```mdx
<Callout variant="example" title="Invented numbers">

These figures are not a real quote.

</Callout>
```

`variant` can be `note`, `example`, or `caution`. Link to another article with a root-relative path, including the trailing slash: `[a monthly budget](/finance/how-to-create-a-monthly-budget/)`.

4. Add an original illustration at the path you named in `featuredImage`. Record it in `IMAGE_SOURCES.md`. Do not use copyrighted characters, celebrity photos, film stills, or watermarked images. Do not put text or logos inside the image. Keep the alt text meaningful.

5. Run `npm run build`. Cards appear on the homepage and category page for each language that has a file. Related articles stay in the same language.

Links inside an article can stay unprefixed, such as `[a monthly budget](/finance/how-to-create-a-monthly-budget/)`. The site adds `/en/` or `/hi/` from the page the reader is on. Write the Hindi file in Hindi, including the title, description, alt text, and headings. Keep the same slug so the language switcher lands on the translation.

## Deploy on Cloudflare

`wrangler.jsonc` tells Cloudflare to upload the static `out` folder. That stops Wrangler from guessing a server build and running `npx opennextjs-cloudflare build`.

1. Push the project to GitHub.
2. In Cloudflare, create a Worker from that repository.
3. Set the commands:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Node version: 20 or newer.
5. Add an environment variable: `NEXT_PUBLIC_SITE_URL` = your real `https://` address.
6. Deploy, then open `/en/`, `/hi/`, and `/sitemap.xml`.

`npm run build` writes one `index.html` per route into `out`. `public/_redirects` sends `/` to `/en/`.

Publishing a new article is another build. This project does not update itself on the server when you save a file.

## What this site does not do

- It does not collect newsletter addresses. There is no signup box.
- It does not include a contact form. A public email appears only after `NEXT_PUBLIC_CONTACT_EMAIL` is set.
- Search runs in the browser after the search page loads. The query is only placed in the address bar.
- It does not promise search rankings or automatic indexing. The sitemap and metadata make the pages eligible for crawlers. Indexing is up to the search engine.
