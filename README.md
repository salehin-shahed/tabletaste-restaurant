# TableTaste — Restaurant Menu & Table Booking

A complete restaurant website widget: a searchable menu with dietary filters, a
pre-order tray with a split-the-bill estimate, and table booking with
availability, a booking reference and a ready-to-send confirmation message.

Built as a FlowCraft Agency portfolio demo — the kind of tool a café or
restaurant can run on its own website instead of paying commission to a
booking platform. Every restaurant gets its own menu by editing one data file.

## Live demo

https://salehin-shahed.github.io/tabletaste-restaurant/

## Features

- **Menu** — 24 sample dishes across Starters, Mains, Grill, Desserts and
  Drinks, with live search, category tabs, dietary filters (vegetarian, vegan,
  gluten-free, spicy, most popular) and four sort orders.
- **Chef's specials** — the three highest-rated dishes, computed from the data.
- **Pre-order tray** — add dishes, change quantities, see subtotal, 10%
  service charge, estimated total and the split per guest for your party size.
- **Table booking** — next 14 days, lunch and dinner slots with fully booked
  times disabled, party size 1–12, seating area, occasion and notes, with
  inline validation.
- **Confirmation** — instant booking reference (e.g. `TT-AB12C`) and a
  copy-ready confirmation message to send the restaurant on WhatsApp or email.
- **My bookings** — saved in the browser (`localStorage`); cancelling a
  booking frees its time slot again.
- Fully responsive, keyboard-friendly, no network calls, no tracking.

## Tech

Pure HTML, CSS and JavaScript. No framework, no build step, no dependencies.
Menu data lives in `js/data.js`; all logic is in `js/app.js`.

## Run it

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```

## Make it a real restaurant's

1. Replace the dishes, prices and tags in `js/data.js`.
2. Change `TIME_SLOTS` and `SERVICE_RATE` to match opening hours and policy.
3. Point the confirmation message at the restaurant's WhatsApp number, or
   connect the form to an email/CRM endpoint for live reservations.

## Author

Salehin Shahed — Freelance Webflow Developer, Founder & CEO of FlowCraft Agency.
