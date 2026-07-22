# bakery-website

Website for **Brinovax Bakery** (`client-bakery-001`), hosted by BrinovaX on
AWS (private S3 + CloudFront + ACM + Route 53). Vite + React + React Router.

## Develop
```bash
npm install     # first time — also generates package-lock.json (required by CI)
npm run dev     # local dev server
npm run build   # production build -> ./dist  (what the deploy workflow uploads)
```

## Deploy
Deployment is driven by the BrinovaX operator, which dispatches
`deploy-website-client-dev` / `deploy-website-client-prod` in the infra repo.
Those build this repo and sync `./dist` to the client's S3 bucket + invalidate
CloudFront. Do not deploy by hand.

## Pages
`/` home · `/menu` · `/about` · `/contact` — client-side routed; CloudFront
rewrites 403/404 to `index.html` so deep links work on refresh.
