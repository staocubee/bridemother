# Bride Mother Africa website

The Next.js site that replaces the old WordPress site at bridemother.africa.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # production build
npm start        # serve the production build
```

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, WhatsApp number, address, email, Facebook link | `src/lib/site.ts` |
| Shop items: names, descriptions, categories, prices | `src/lib/catalogue.ts` |
| Shop photos | `public/images/shop/` (file name must match the item's `slug`) |
| Home page text and sections | `src/app/page.tsx` |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Redirects from old WordPress addresses | `next.config.ts` |

### Adding a price

Items show "Price on request" until they have a price. Add `price: 120` to an item in
`src/lib/catalogue.ts` and it shows as `$120`, and the button changes to "Order on WhatsApp".

### Adding an item

1. Put the photo in `public/images/shop/` as `my-new-item.jpg`.
2. Add an entry to `products` in `src/lib/catalogue.ts` with `slug: "my-new-item"` and the
   photo's width and height in pixels.

## How ordering works

There is no cart or card payment. Every enquiry button opens WhatsApp with a message already
written, including the item name and reference. The quote form on `/contact` does the same.
This matches how the old site worked.
