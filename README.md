# PoultryBook (Tailwind CSS + Vite, multi-page)
One HTML + JS file per page, styled with Tailwind. Shared: css/app.css (Tailwind + theme vars), js/api.js, js/ui.js, js/config.js.

    npm install
    npm run dev        # local
    npm run build      # outputs dist/

Vercel: import the repo, Framework = Vite (build `npm run build`, output `dist`).
Backend: set env var VITE_API_URL in Vercel, then match the paths in `real` in js/api.js.
Brand colors live in tailwind.config.js (mapped to CSS variables in css/app.css, so dark mode is automatic).
