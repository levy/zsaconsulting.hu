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
- Contact: `info@zsaconsulting.hu` (Microsoft 365), shown as a `mailto:`
  link. The request form of the design stays, but it has no server:
  `docs/js/site.js` writes the fields into an e-mail and opens it in the
  visitor's e-mail program, and the visitor sends it. Without JavaScript,
  the form action `mailto:` is the fallback. No outside form service
  gets client data.
- The MX and TXT records do not change.
- Design: the artboard "Epiteszeti (fekete-fehér)" (`design/Epiteszeti.dc.html`).
  The canvas opens on it. The other 4 artboards are one other layout in
  4 colors. The site has no extra content that is not in the design.
- The design values are CSS classes in `docs/css/site.css`, shared by
  both languages. The pages use only relative links, so they also work
  in a preview at `https://levy.github.io/zsaconsulting.hu/`
  (`docs/404.html` is the exception: it needs the custom domain).
- Fonts: Archivo and Inter (variable, `latin` and `latin-ext`) are copies
  in `docs/fonts/` with their OFL licenses. The site does not load fonts
  from Google, because that sends visitor IP addresses to Google (GDPR).
- Responsive layout:
  - Below 900px, a menu button opens the navigation. Without JavaScript,
    the navigation stays open below the header.
  - Cards and process steps: 4 columns, 2 below 1100px, 1 below 560px.
  - About: photo next to the text and figures from 1100px; from 700px
    the photo is next to the text and the figures are below both; below
    700px one column.
  - Phones (600px and below) get less spacing and smaller headings.
- The English text is a translation of the Hungarian design text. She
  must check it. Her name in English is "Dr. Anikó Zsigó".

## Steps

- [x] 1. Create the repository `levy/zsaconsulting.hu` and add this plan.
- [x] 2. Get the design as an export: `design/` (without the editor
      runtime `_runtime/`).
- [x] 3. Get the e-mail address that the site shows: `info@zsaconsulting.hu`.
- [x] 4. Write the Hungarian page `docs/index.html`, `docs/css/site.css`,
      `docs/js/site.js` and the privacy page `docs/adatkezeles/`.
- [x] 5. Write the English page `docs/en/index.html` and `docs/en/privacy/`.
- [x] 6. Add `docs/.nojekyll`, `docs/404.html`, `docs/robots.txt`,
      `docs/sitemap.xml` and `docs/favicon.svg`.
- [ ] 6a. Get the missing content from her and replace the placeholders:
      - phone number (`[TELEFONSZÁM]`, `[PHONE NUMBER]`), or remove the line
      - the number of working days for a quote (`[X]`)
      - registered office and tax number (`[székhely]`, `[adószám]`); the
        Hungarian e-commerce law (2001. évi CVIII. törvény, 4. §) also asks
        for the company registration number
      - 4 black-and-white photos: hero building, building detail, land or
        cityscape, portrait
      - the text of the privacy notice (both languages)
      - her check of the English text
- [ ] 6b. Turn on GitHub Pages: branch `main`, folder `/docs`. Check the
      preview at `https://levy.github.io/zsaconsulting.hu/`.
- [ ] 6c. Add `docs/CNAME` (`zsaconsulting.hu`) together with the DNS
      change (step 8). Before that, a CNAME file sends the preview to the
      old Sybell server.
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

## Test method (2026-12-06)

The site was tested in headless Chrome (`google-chrome --headless=new`)
with a local `python3 -m http.server` on a copy of `docs/`:

- Screenshots at 320, 390, 768, 1024 and 1440px, and with the menu open.
- An overflow check on all 4 pages at 15 widths from 320 to 1440px: no
  element is wider than its box, and no page scrolls sideways.
- A form test in both languages: the `mailto:` link has the expected
  subject and body (UTF-8, CRLF line breaks, `&`, `?` and `=` in the
  message), and the page shows the status message.
