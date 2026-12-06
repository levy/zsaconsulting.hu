# zsaconsulting.hu website

## Goal

A simple company website for zsaconsulting.hu in Hungarian and English.
Clients use the website to find the contact e-mail address. The website
has no other function.

## Facts (2026-12-06)

- The initial design is a Design canvas on claude.ai in another
  organization: `https://claude.ai/artifact/VJZUM3UQCfTVgQBSqatvQF#play-29deb5c9aedd`.
  A copy is at `https://claude.ai/artifact/36kqWD4xtBGHvbbaNHd4LM#play-29deb5c9aedd`.
  Both canvases are outside the organization of the Claude Code session,
  and without a login their canvas files give HTTP 403. We need an
  export of the design.
- The DNS servers are `ns1.sybell.hu` and `ns2.sybell.hu`.
- The apex A record is `79.172.249.237` (`cpanel17.sybell.hu`). That
  server shows a 163-byte placeholder page and has no valid HTTPS
  certificate for the domain.
- `www.zsaconsulting.hu` is a CNAME to `zsaconsulting.hu`.
- E-mail goes to Microsoft 365:
  - MX `0 zsaconsulting-hu.mail.protection.outlook.com.`
  - TXT `v=spf1 include:spf.protection.outlook.com -all`
  - TXT `MS=ms38931409`

## Decisions

- Hosting: GitHub Pages from the public repository `levy/zsaconsulting.hu`.
  A free GitHub plan needs a public repository for Pages.
- Pages publishes the `docs/` folder of `main`. The README and `plan/`
  stay outside the published site.
- The site is plain HTML with one shared CSS file. There is no build
  step. `docs/.nojekyll` stops the Jekyll build.
- Languages: Hungarian at `/` (`docs/index.html`), English at `/en/`
  (`docs/en/index.html`). Each page links to the other language and has
  `hreflang` tags.
- Contact: a `mailto:` link to `info@zsaconsulting.hu` (Microsoft 365). No contact
  form, because a form needs an outside service that handles client data.
- The MX and TXT records do not change.

## Steps

- [x] 1. Create the repository `levy/zsaconsulting.hu` and add this plan.
- [ ] 2. Get the design as an export (HTML or zip) or as screenshots.
- [x] 3. Get the e-mail address that the site shows: `info@zsaconsulting.hu`.
- [ ] 4. Write the Hungarian page `docs/index.html` and `docs/css/site.css`
      from the design.
- [ ] 5. Write the English page `docs/en/index.html`.
- [ ] 6. Add `docs/CNAME` (`zsaconsulting.hu`) and `docs/.nojekyll`.
      Turn on GitHub Pages: branch `main`, folder `/docs`.
- [ ] 7. Verify the domain in the GitHub account settings
      (Pages, verified domains): add the TXT record at Sybell.
- [ ] 8. Change the DNS records at Sybell:
      - apex A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
        `185.199.111.153`
      - apex AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`,
        `2606:50c0:8002::153`, `2606:50c0:8003::153`
      - `www` CNAME: `levy.github.io`
      - Do not change MX and TXT.
- [ ] 9. Set the custom domain in the Pages settings and turn on
      "Enforce HTTPS".
- [ ] 10. Check: both languages load over HTTPS, `www` goes to the apex,
       the `mailto:` link opens a new message, and e-mail still arrives.
- [ ] 11. If the Sybell cPanel plan is only for the website, tell her that
       she can cancel it.
