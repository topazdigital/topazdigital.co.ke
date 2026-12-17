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