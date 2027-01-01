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
# edit .env with DB credentials, JWT_SECRET and ADMIN_KEY (openssl rand -hex 24)
npm install
npm run seed   # seeds admin, services, cyber services, products, etc.
npm run dev    # http://localhost:4000
```
Default admin: admin@topazdigital.co.ke / Topaz@2026 (change this password after setup; never keep the default on the live site)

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

## Automatic deploy from GitHub (optional)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. On every push to `main` it SSHs into the VPS, pulls, builds and restarts PM2.

To enable it, add these repository secrets in GitHub (Settings → Secrets and variables → Actions):

- `VPS_HOST`: your server IP, for example `157.250.205.180`
- `VPS_USER`: the SSH user, for example `root` or your deploy user
- `VPS_SSH_KEY`: a private SSH key that can log in to that user and run `git`, `npm` and `pm2`
- `VPS_PORT`: optional, defaults to 22

The deploy user must already have the repo cloned at `~/topaz`, Node.js and PM2 installed, and permission to restart the `topaz` process. Test the workflow once with the manual "Run workflow" button before relying on it.

## Deploy
Push to GitHub, then pull on your server and run `npm install && npm run build && npm start` with MySQL configured.
## What was added (December 2026)

### Admin access
- The admin area is private. Without the access cookie, `/admin` and every `/admin/*` page return a plain 404.
- Set `ADMIN_KEY` in `server/.env` (at least 16 characters; generate it with `openssl rand -hex 24`).
- Open `https://topazdigital.co.ke/admin-access` and type the `ADMIN_KEY`. The direct link `https://topazdigital.co.ke/admin-access?key=YOUR_ADMIN_KEY` also works. A correct key sets an HttpOnly cookie for 180 days and opens the login page. On a new PC or browser, enter the key once more.
- Every admin API also needs the same access cookie, plus the signed-in admin token. Requests without it return 404.
- Login allows 10 failed attempts per 15 minutes per IP. `/admin-access` allows 20 tries per 15 minutes per IP.
- The panel is not linked from any public page. `robots.txt` no longer lists it, and admin pages send `noindex` and `X-Robots-Tag: noindex, nofollow`.
- Logout clears both the login token and the access cookie. The next sign-in on that browser needs the key again.
- Change the admin password in **Admin > Settings > Change password**. The panel has no default-password warning; use a password you do not use on other sites.
- If `ADMIN_KEY` is missing or shorter than 16 characters, the admin area stays closed (404) until it is set and the server is restarted.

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

## Selling domains and hosting (December 2026)

Domain search and hosting plans now take real orders. A customer checks a domain, clicks **Buy Now**, pays for the domain (1 year) or hosting (1 month or 12 months) by M-Pesa through PayHero, and gets a `TZD-D-...` or `TZD-H-...` reference. Each order is saved in the `service_orders` table and appears in **Admin > Domains & Hosting**.

### Database (run once on an existing database)
```
mysql -u USER -p admin_topazdigital < database/migrations/004_service_orders.sql
mysql -u USER -p admin_topazdigital < database/migrations/005_truehost_hosting_plans.sql
```

### Hosting plans
`005_truehost_hosting_plans.sql` replaces the old demo plans with Truehost's real catalog: 3 shared web hosting plans (WebHosting Starter, Pro, Unlimited), 4 Linux VPS, 3 Managed Cloud and 3 Kenya Cloud VPS plans. Each row stores the monthly price (`price`), the 12-month price (`yearly_price`) and a `category` (`shared`, `vps`, `managed`, `kenya`). Checkout charges `price` for 1 month and `yearly_price` for 12 months. Prices come from truehost.co.ke (December 2026). The same list is in `database/seed_hosting.json` and `client/src/data/hosting.json` (fallback when the API is down). To change a price, update the `hosting_plans` row in the database (and the two JSON files if you want the fallback to match). Reseller plans and email hosting are not on the public page yet.

### Domain registration (Truehost Domains Reseller API)
Open a reseller account on truehost.co.ke, ask support to switch on domain reselling, top up your reseller balance, and create an API key under **Domains Reseller > API settings**. Then add to `server/.env`:
```
TRUEHOST_SITE=truehost.co.ke
TRUEHOST_API_USER=your-login-email
TRUEHOST_API_KEY=your-api-key
HOSTING_NS1=ns1.your-nameservers.co.ke
HOSTING_NS2=ns2.your-nameservers.co.ke
```
Availability is always checked live: with the Truehost API when the keys are set, and with official registry RDAP services (KENIC for .ke and .co.ke, Verisign for .com and .net, and so on) when they are not. Without keys, paid domain orders wait in Admin > Domains & Hosting for manual registration. With keys, the domain registers automatically after payment.

### Hosting setup (WHM / cPanel)
Buy a reseller hosting plan with WHM, create an API token in **WHM > Development > Manage API Tokens**, and add to `server/.env`:
```
WHM_HOST=server hostname from your host
WHM_PORT=2087
WHM_USER=your WHM username
WHM_TOKEN=api-token
WHM_PLAN_MAP={"webhosting-starter":"starter","webhosting-pro":"business","webhosting-unlimited":"unlimited"}
```
The WHM package names on the right must exist in **WHM > Packages**; change them to match your packages. Customers choose 1 month or 12 months at checkout and pay the full amount once by M-Pesa. After payment, shared web hosting orders create the cPanel account, store the login in the admin page, set the expiry date, and mark the order Active. VPS, managed cloud and Kenya VPS orders (and orders with no domain name) are set up by hand: create them at Truehost, add the details under **Edit details**, then mark the order Active.

### M-Pesa for these orders
The same PayHero keys used by the shop (`PAYHERO_USERNAME`, `PAYHERO_PASSWORD`, `PAYHERO_CHANNEL_ID`) handle domain and hosting payments.

### Order statuses
`pending` (no payment) → `paid` (payment confirmed) → `provisioning` → `active`. If automatic setup fails, the order shows `provisioning_failed` with the reason. Click **Retry auto-setup** after fixing the problem, or finish the setup by hand.

### Images and speed
Site photos in `client/public/images` are WebP (max 1200 px wide). Blog covers in `client/public/images/blog` are compressed JPEG (900 px wide) so existing links keep working. All images use lazy loading and async decoding, and the home hero photo is preloaded in `index.html`. Keep new images under 150 KB.

The Node server (`server/src/index.ts`) serves `client/dist` with cache headers: hashed files in `/assets` are cached for 1 year (`max-age=31536000, immutable`), images and fonts for 30 days (`max-age=2592000`), and `index.html` is always rechecked. Apache proxies requests to Node, so `client/public/.htaccess` is only a backup if Apache ever serves the files directly.

New images are compressed automatically with `sharp` (`server/src/lib/images.ts`). Applicant photos and scans uploaded with cyber applications are resized to fit 1600 px and recompressed in place. Product images fetched through `/api/img` are compressed to fit 1200 px with quality 78 before they are saved in the cache. JPEG, PNG and WebP are handled; GIF and PDF files are left unchanged. `sharp` is a server dependency, so run `npm install` on the VPS after pulling. Check after deploy with `curl -sI https://topazdigital.co.ke/images/skyline.webp | grep -i cache-control` (should show `max-age=2592000`) and `curl -sI https://topazdigital.co.ke/assets/index-*.js | grep -i cache-control` (should show `max-age=31536000`).

### Link sharing and previews
When a link to the site is shared on WhatsApp, Facebook, X, LinkedIn or Telegram, the page shows a title, description and image. The Node server adds the Open Graph and Twitter tags to every page before it sends `index.html` (`server/src/lib/shareMeta.ts`), so link previews work even when the app does not run JavaScript. Data comes from the database for blogs, services, cyber services and products, from `server/generated/meta.json` for the 257 built-in guides, and from the `seo_pages` table (Admin > SEO) as an override. The server build reads the guide list from this file, so `npm run build` regenerates it; run `npm run meta` to update it alone.

Share images are 1200 x 630 JPEG files in `client/public/images/og`: `og-default.jpg` is the branded skyline card, and `og-blog-<topic>.jpg` is used for each guide category. Keep new share images at this size and under 150 KB. The `SEO` component adds the same tags on the client. Share buttons (WhatsApp, Facebook, X, LinkedIn, Telegram, email and copy link) appear on guide pages, service pages, cyber service pages, product pages, hosting and domains pages (`client/src/components/ShareButtons.tsx`).

If a network shows an old preview after a change, paste the link again or clear it with the Facebook Sharing Debugger.

### Navigation menus
The desktop header uses large dropdown panels for Services, Cyber, Hosting and More (`client/src/components/Navbar.tsx`). Each panel links to the full section, lists direct links, and shows a featured card with a photo. Hosting links use section anchors (`/hosting#shared`, `#vps`, `#managed`, `#kenya`). The mobile menu shows direct pages plus quick links for popular services, cyber categories and hosting. To add or change a menu link, edit the `menus` list in `Navbar.tsx`.
