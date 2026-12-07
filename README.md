# Bride Mother Africa website

The Next.js site that replaces the old WordPress site at bridemother.africa.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # production build
npm start        # serve the production build
```

## Managing the shop (admin area)

Go to `/admin` and log in with the admin password. From there you can add, edit and delete
items, set prices, choose which items show on the home page, and upload photos. Changes show
on the public site straight away.

The admin area needs three settings on the host (Vercel → Project → Settings → Environment Variables):

| Setting | What it is |
| --- | --- |
| `ADMIN_PASSWORD` | The password for `/admin`. Change it here to change the password. |
| `SESSION_SECRET` | Any long random text. Changing it logs everyone out. |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when a Vercel Blob store is connected to the project. |

Saved items and uploaded photos live in the Vercel Blob store. The last ten saved versions of
the catalogue are kept there under `catalogue/` as backups. Until the first save, the site shows
the starting list in `src/lib/catalogue.ts`.

## Where to change other things

| To change | Edit |
| --- | --- |
| Phone, WhatsApp number, address, email, Facebook link | `src/lib/site.ts` |
| Home page text and sections | `src/app/page.tsx` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Redirects from old WordPress addresses | `next.config.ts` |

## How ordering works

There is no cart or card payment. Every enquiry button opens WhatsApp with a message already
written, including the item name and reference. The quote form on `/contact` does the same.
This matches how the old site worked.
