# Bride Mother Africa website

The Next.js site that replaces the old WordPress site at bridemother.africa.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # production build
npm start        # serve the production build
```

## Managing the site (admin area)

Go to `/admin` and log in with the admin password. Everything a visitor sees can be changed there,
and changes show on the public site straight away:

| Admin section | What it changes |
| --- | --- |
| Shop items | Add, edit and delete items: name, category, description, price, photo, and whether it shows on the home page. |
| Categories | The groups shoppers filter the shop by. A category can only be deleted once it has no items. |
| Home page | Every heading, paragraph and photo on the home page. |
| Other pages | The shop and contact page text, the contact page photo, and the title and description search engines show. |
| Business details | Name, owner, phone and WhatsApp number, email, address and Facebook link. |

The admin area needs three settings on the host (Vercel → Project → Settings → Environment Variables):

| Setting | What it is |
| --- | --- |
| `ADMIN_PASSWORD` | The password for `/admin`. Change it here to change the password. |
| `SESSION_SECRET` | Any long random text. Changing it logs everyone out. |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when a Vercel Blob store is connected to the project. |

Saved data and uploaded photos live in the Vercel Blob store: shop items under `catalogue/`, page
content under `site-content/`, photos under `products/` and `media/`. The last ten saved versions
of each are kept as backups. Until something is saved, the site shows the starting content in
`src/lib/catalogue.ts` and `src/lib/content.ts`.

## What is still changed in code

| To change | Edit |
| --- | --- |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Page layout, menu links and button labels | `src/app/`, `src/components/`, `src/lib/site.ts` |
| Which fields the admin forms offer | `src/lib/content-schema.ts` |
| Redirects from old WordPress addresses | `next.config.ts` |

## How ordering works

There is no cart or card payment. Every enquiry button opens WhatsApp with a message already
written, including the item name and reference. The quote form on `/contact` does the same.
This matches how the old site worked.
