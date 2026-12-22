# Arc-reactor portfolio deployment

The primary production URL is **https://hemanthnarayana.me/**. The existing project on Vercel Hobby is `hemanthnarayana` in `hemanths-projects-ab6c86ba`. It deploys `main` from [Hemuu24/Portflio-website](https://github.com/Hemuu24/Portflio-website). Vercel uses `npm run build` and serves `dist`. The portfolio is static with email contact links; there are no runtime secrets or services. The existing Vercel alias is https://hemanthnarayana.vercel.app/.

## Build and updates

1. In the connected Git checkout, pull the latest `main`. Edit `index.html`, `style.css`, `script.js` or `assets/`.
2. Run `npm run build`. Use `npm run dev` to check the page locally, or serve `dist/` to inspect generated metadata and crawler files.
3. Commit and push to `main`. The Vercel integration builds and publishes the commit. Check Deployments for Ready and verify both public hostnames.

Use `npx vercel inspect https://hemanthnarayana.vercel.app` to check the current deploy. If intentionally deploying manually, sign in with `npx vercel login`, link the existing project with `npx vercel link --project hemanthnarayana --scope hemanths-projects-ab6c86ba`, then use `npx vercel deploy --prod`.

## Namecheap DNS

In **Domain List → Manage → Advanced DNS → Host Records**, use the following project-specific values, retrieved from Vercel. Keep the current nameservers, MX records, Mail Settings, TXT records and unrelated subdomains. Replace the four superseded GitHub Pages A records for `@` (185.199.108.153 through 185.199.111.153) and edit the existing www CNAME. TTL can be Automatic.

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 216.198.79.1 |
| A | @ | 64.29.17.1 |
| CNAME | www | 0627cd9b2d2dfb25.vercel-dns-017.com. |

The project is configured for a 308 redirect from www to the apex. Vercel issues certificates after DNS validation. The cutover replaces the old GitHub Pages site and retires its former pharmacy demo URL at `/WadCasestudyy/`.

After Vercel reports both names configured and HTTPS is valid, set the Production environment variable `SITE_ORIGIN` to `https://hemanthnarayana.me` without a trailing slash, then redeploy. The build uses that origin for canonical and social metadata, Person data, sitemap and robots. Local builds use the Vercel alias by default. Both custom hostnames have valid HTTPS certificates.

```powershell
npx vercel domains verify hemanthnarayana.me --scope hemanths-projects-ab6c86ba
npx vercel domains verify www.hemanthnarayana.me --scope hemanths-projects-ab6c86ba
curl.exe -I https://hemanthnarayana.me/
curl.exe -I "https://www.hemanthnarayana.me/style.css?check=1"
curl.exe -fsS https://hemanthnarayana.me/sitemap.xml
```

## Renewal and troubleshooting

- Review the .me expiration date, renewal price and auto-renew setting in Namecheap. The domain registration renews separately from Vercel hosting.
- If either name fails, compare authoritative DNS with the project’s Domains tab and check for superseded address records, propagation or certificate errors.
- If a push fails to deploy, check Vercel Git integration access and build logs. Use the existing project and preserve prior deployments for rollback.
- If search metadata shows the old origin, verify the Production `SITE_ORIGIN` value and deploy a fresh build.

[Namecheap DNS instructions](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/) · [Vercel domain setup](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
