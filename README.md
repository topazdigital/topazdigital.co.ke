# Topaz Digital

Digital agency web app for Kenya (topazdigital.co.ke). Node.js + TypeScript + React + MySQL.

## Stack
- Client: React 18, Vite, TypeScript, Tailwind CSS, React Router
- Server: Express, TypeScript, MySQL (mysql2)
- Admin panel at /admin

## Setup

### 1. Database
Create MySQL database and import schema:
```
mysql -u root -p < database/schema.sql
```

### 2. Server
```
cd server
cp .env.example .env
# edit .env with DB credentials and JWT_SECRET
npm install
npm run seed   # seeds admin, services, cyber services, products, etc.
npm run dev    # http://localhost:4000
```
Default admin: admin@topazdigital.co.ke / Topaz@2026

### 3. Client
```
cd client
npm install
npm run dev    # http://localhost:5173 (proxies /api to :4000)
```

### Build for production
```
npm run build   # from root builds both
cd server && npm start
```
Server serves the built client from client/dist.

## Features
- Home with hero, services, cyber, shop, hosting sections
- Services & detail pages
- Cyber services (KRA, eCitizen, TSC, NTSA, NHIF/SHA, HELB, county, etc.)
- Shop with scraped themes/plugins/scripts (90 products)
- Hosting plans & domain search
- Contact form (phone +254723744915)
- Admin panel: dashboard, products, services, cyber, messages, SEO, settings
- Per-page SEO meta

## Deploy
Push to GitHub, then pull on your server and run `npm install && npm run build && npm start` with MySQL configured.
## What was added (December 2026)

### Admin access
- Every `/admin` page is now guarded. A visitor who is not logged in is sent to `/admin/login`.
- The admin area is not linked from any public page. It is blocked in `robots.txt`, has `noindex` meta tags, and `/admin*` sends `X-Robots-Tag: noindex, nofollow`.
- Login only needs the admin email and password from `admins`. Frontend visitors never log in.

### Public website
- Homepage "Our Work" grid with 9 real live client sites, plus a team section on About.
- Client reviews with star ratings and a review form (`/reviews`); new reviews also arrive in Admin > Messages.
- FAQs with FAQ structured data on Services, Cyber and Hosting.
- Guides/blog (`/blog`) and legal pages (`/privacy`, `/terms`).
- Instant project estimate calculator (`/quote`).
- Shop cart, checkout and order tracking (`/cart`, `/track`): orders are saved in MySQL; if M-Pesa STK push is not configured the customer gets clear manual M-Pesa steps plus a WhatsApp order message.
- Cyber application tracker (`/track`): customers get a `TZA-XXXXXX` reference and can check the status. Admin updates status in Admin > Applications.
- WhatsApp floating button with page-aware pre-filled message, plus WhatsApp buttons on service, cyber and product pages.
- Header live search (click the magnifier or press Ctrl/Cmd+K) across services, cyber services, shop, guides and pages.
- Dark mode toggle (saved in the browser), scroll reveal animations, counting stats and a top page-load bar.
- `sitemap.xml` (185 URLs, rebuilt on every `npm run build`) and `robots.txt`.
- Visit tracking: public pages post to `/api/track`; Admin > Dashboard shows total visits and top pages.

### Database (run once on an existing database)
Fresh installs only need the updated `database/schema.sql`. Existing databases need:
```
mysql -u USER -p topaz_digital < database/migrations/001_orders_visits_apps.sql
mysql -u USER -p topaz_digital < database/migrations/002_blogs.sql
mysql -u USER -p topaz_digital < database/migrations/003_applications_details.sql
```

### Optional M-Pesa STK push (Daraja)
Add these to `server/.env` to enable automatic M-Pesa prompts at checkout:
```
MPESA_ENV=sandbox            # or production
MPESA_CONSUMER_KEY=...
MPESA_CONSUMER_SECRET=...
MPESA_SHORTCODE=174379
MPESA_PASSKEY=...
MPESA_CALLBACK_URL=https://topazdigital.co.ke/api/mpesa/callback
MPESA_TX_TYPE=CustomerPayBillOnline
KES_RATE=130                 # USD to KES rate shown at checkout
```
Without these values, checkout still works: the order is saved and the customer pays via manual M-Pesa steps or WhatsApp.

### Admin pages added
- Orders (`/admin/orders`): see items, totals, and update order status (pending, paid, processing, delivered...).
- Applications (`/admin/applications`): update cyber application status (received, in progress, ready, collected).
- Blogs (`/admin/blogs`): add, edit, delete, scrape a single URL, or import an RSS/Atom feed. Imported posts are saved as drafts for review before publishing.

### Database maintenance rule
`database/schema.sql` is the full, always-up-to-date schema. Whenever code needs new tables or columns, update `schema.sql` and add a numbered migration under `database/migrations/` for existing databases. See `database/README.md`.

### Blog scraping
- `POST /api/blogs/scrape` fetches a URL, extracts title, description, image and content, and saves it as a draft.
- `POST /api/blogs/import-rss` imports all items from an RSS/Atom feed URL as drafts.
- Public blog pages read published posts from the API and fall back to the built-in guides if the API is unavailable.
