# Portfolio deployment

## Hosting and production URL

The current portfolio URL is **https://hemanthnarayana.vercel.app/**. The existing Vercel Hobby project is `hemanths-projects-ab6c86ba/hemanthnarayana`. Its connected GitHub repository is `Hemuu24/Portflio-website` and its production branch is `main`. The project root is the repository root. Vercel serves static files from its CDN. Node.js 22 runs only at build time. The project uses the Other framework preset, the build command `npm run build` and the output directory `dist`.

The existing contact form sends a browser POST to Formspree. No application secrets or runtime services are required for the build. Fonts, icons and images ship with the site. The original image paths remain available to existing links.

**Staged domain:** https://hemanthnarayana.me/. The Vercel project accepts the apex and has a permanent 308 redirect from www to the apex. At setup, Vercel reported ownership as verified for both names and DNS as misconfigured. Public DNS still routed to GitHub Pages and both HTTPS hostnames failed certificate name validation. Registrar changes are on hold at the owner’s request.

## Future portfolio updates

1. Start in a checkout of [the connected repository](https://github.com/Hemuu24/Portflio-website). The separate portfolio in the parent desktop folder has a different design.
2. Pull the latest `main`, then edit `index.html`, `style.css`, `script.js` and the media as needed. All referenced files must be included in the allowlist in `build.mjs` or inside the published asset directories. Keep private files outside those directories.
3. Run the commands below. Open the local preview, try both themes, mobile navigation, project links and required form fields. Confirm the canonical URL, sitemap and robots file use the expected origin.
4. Commit and push to `main` or merge a reviewed pull request into it. Vercel builds the commit automatically. Check the commit SHA and Ready status in Deployments, then open the production alias. Build and project configuration are versioned in `vercel.json`.

```powershell
git pull --ff-only origin main
npm run build
python -m http.server 4173 --bind 127.0.0.1 --directory dist
# Preview at http://127.0.0.1:4173/ and stop the server with Ctrl+C.
git status --short
# Stage the intended files and commit before pushing.
git push origin main
```

For an intentional manual deployment, authenticate in the browser, select the existing project and inspect its production alias. Use these commands from the repository root. A successful Git deployment already performs the production step.

```powershell
npx vercel login
npx vercel link --project hemanthnarayana --scope hemanths-projects-ab6c86ba
npx vercel inspect https://hemanthnarayana.vercel.app
npx vercel deploy --prod
```

## DNS at Namecheap

**Hold the cutover until the owner approves moving traffic.** GitHub Pages currently serves the root site and the pharmacy demo. The portfolio links to `https://hemuu24.github.io/WadCasestudyy/`, which redirects to `http://hemanthnarayana.me/WadCasestudyy/`. Moving the apex alone would break that demo. First arrange and verify a working independent HTTPS URL for the pharmacy site. One option is to release the Pages custom-domain assignment in the account site, verify its default github.io paths, then configure a Vercel redirect for the old pharmacy path and descendants. Verify that the destination does not redirect back. Coordinate this with the owner because it affects the Pages site.

1. In Vercel, open **hemanthnarayana → Settings → Domains** and refresh both names. The following rows came directly from this project's `vercel domains verify` recommended records. Use the current project recommendations if they have changed.
2. In Namecheap, open **Domain List → Manage** beside **hemanthnarayana.me → Advanced DNS → Host Records**. The authoritative servers during setup were `dns1.registrar-servers.com` and `dns2.registrar-servers.com`. Save a copy of the existing host records and Mail Settings before editing.
3. After approval, replace the four GitHub Pages A records for `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) with the two A rows below. Edit existing rows where possible and remove only superseded apex addresses. Edit the existing `www` CNAME, currently pointing to `hemanthnarayana.me`. Use **Add New Record** only for a missing row. Save each change with the checkmark.

| Type | Host | Value returned by Vercel | TTL |
| --- | --- | --- | --- |
| A Record | @ | 216.198.79.1 | Automatic |
| A Record | @ | 64.29.17.1 | Automatic |
| CNAME Record | www | 0627cd9b2d2dfb25.vercel-dns-017.com. | Automatic |

4. Preserve the existing five mail-forwarding MX records, Mail Settings, TXT records (including SPF, DKIM and DMARC), other subdomains and nameservers. No ownership TXT challenge was requested at setup. If Vercel later requests one, add precisely the displayed host and value. The www redirect belongs to the Vercel project.
5. Recheck DNS and both domain entries after cache expiry. Vercel provisions and renews certificates automatically once validation succeeds. In a browser, check the certificate for **both** hostnames and open the site with HTTPS.

[Namecheap Advanced DNS instructions](https://www.namecheap.com/support/knowledgebase/article.aspx/319/2237/how-can-i-set-up-an-a-address-record-for-my-domain/) · [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain) · [Vercel DNS records](https://vercel.com/docs/domains/managing-dns-records)

## Canonical URL and cutover verification

For now the build uses the working Vercel origin. Once the apex serves this portfolio over valid HTTPS, set `SITE_ORIGIN` in the existing Vercel project's **Production** environment to `https://hemanthnarayana.me` (no trailing slash) and redeploy. This public build-time setting switches the canonical URL, Open Graph URL and image, Person URL and image, robots sitemap reference and sitemap entry together. The existing title, description and square social image render without JavaScript. To rehearse this locally, set the PowerShell environment variable before building.

```powershell
$env:SITE_ORIGIN = 'https://hemanthnarayana.me'
npm run build
Remove-Item Env:SITE_ORIGIN
Resolve-DnsName hemanthnarayana.me -Type A
Resolve-DnsName www.hemanthnarayana.me -Type CNAME
Resolve-DnsName hemanthnarayana.me -Type MX
npx vercel domains verify hemanthnarayana.me --scope hemanths-projects-ab6c86ba
npx vercel domains verify www.hemanthnarayana.me --scope hemanths-projects-ab6c86ba
curl.exe -I https://hemanthnarayana.me/
curl.exe -I "https://www.hemanthnarayana.me/style.css?check=1"
curl.exe -fsS https://hemanthnarayana.me/robots.txt
curl.exe -fsS https://hemanthnarayana.me/sitemap.xml
```

Expect a 200 portfolio response at the apex with a trusted certificate and a 308 Location at www preserving the path and query. Verify contact, images, both themes and project destinations from the final origin. Form validation and an intercepted POST test exercise browser behavior. End-to-end email delivery requires an authorized real submission and receipt in the owner's inbox. The current portfolio has no résumé download.

## Renewal and troubleshooting

- Check the registration expiration date, renewal price for .me and auto-renew preference in Namecheap. Keep account recovery email and renewal reminders current. Student registration benefits and the Vercel Hobby hosting plan are separate. Verify renewal terms in your account before the domain expires.
- If DNS reports a mismatch, compare authoritative records with both project Domains entries. Check for conflicting website A, AAAA, CNAME or URL Redirect rows at the affected host. Investigate any unfamiliar row with the owner before changing it.
- For a pending certificate, check both names, DNS propagation and Vercel's validation message. Check restrictive CAA records if Vercel reports an issuance problem. Keep certificate validation in place during testing.
- If a push does not deploy, check GitHub app access, the project’s connected repository, the Production environment's tracked branch and deployment build logs. Verify the Vercel project ID is `prj_UxITWQE38SxwIs5v3AY8lRQvRXeq` before using CLI deployment commands. See [Vercel's GitHub integration](https://vercel.com/docs/git/vercel-for-github).
- If SEO shows the previous hostname, verify the Production value of `SITE_ORIGIN` and build a fresh deployment. If a stylesheet or image fails, check its exact filename and letter case against the files inside `dist`.
- If the form submits without mail arriving, check Formspree submissions, allowed origins, delivery settings and the recipient's spam folder. The form endpoint is a public submission URL.
- For a deployment regression, identify the last successful deployment in Vercel and use **Instant Rollback** if available, or revert the offending Git commit and push the revert. Retain the previous deployment and the registrar record snapshot.
