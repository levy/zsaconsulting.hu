# Missing content of zsaconsulting.hu

## Goal

Replace all placeholders of the site with her real content, so that the
site can go live (step 8 of `plan/pending/website.md`, the DNS change).

## Facts (2026-12-06)

The placeholders are in these files:

| Content | Hungarian page | English page |
|---|---|---|
| phone number | `docs/index.html:133` `[TELEFONSZÁM]` | `docs/en/index.html:133` `[PHONE NUMBER]` |
| working days for a quote | `docs/index.html:119` `[X]` | `docs/en/index.html:119` `[X]` |
| registered office, tax number | footer of `docs/index.html:190`, `docs/adatkezeles/index.html:37` | footer of `docs/en/index.html:190`, `docs/en/privacy/index.html:37` |
| hero photo | `docs/index.html:63` | `docs/en/index.html:63` |
| building detail, land or cityscape | `docs/index.html:94-95` | `docs/en/index.html:94-95` |
| portrait | `docs/index.html:101` | `docs/en/index.html:101` |
| privacy notice | `docs/adatkezeles/index.html:30` | `docs/en/privacy/index.html:30` |

Photo sizes on the site (from `docs/css/site.css`; `object-fit: cover`
crops each photo to its box):

| Photo | Box on a desktop | Box on a phone | Ratio range |
|---|---|---|---|
| hero | 1232 × 547 px | 350 × 240 px | 1.46:1 to 2.5:1 |
| building detail, land or cityscape | 604 × 380 px | 350 × 240 px | about 1.5:1 |
| portrait | 300 × 375 px | up to 420 × 525 px | 4:5 |

For sharp photos on high-density screens, the files must be 2 times the
box size.

Facts for the privacy notice:

- The site sets no cookies and has no analytics. So it needs no cookie
  banner.
- The request form sends no data to a server. The client sends the
  e-mail with their own e-mail service (Gmail, Outlook.com,
  Microsoft 365, the e-mail program of the device, or a copy of the
  text), and Microsoft 365 receives it at `info@zsaconsulting.hu`.
- The fonts are local files. The site loads nothing from other servers.
- GitHub Pages hosts the site. The GitHub documentation says: "When a
  GitHub Pages site is visited, the visitor's IP address is logged and
  stored for security purposes"
  (https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages,
  section "Data collection").

## Questions for her

These questions are in Hungarian, ready to send:

> 1. **Telefonszám:** Szerepeljen telefonszám az oldalon? Ha igen, melyik?
>    Ha nem, a telefonsort töröljük.
> 2. **Ajánlat határideje:** Hány munkanapon belül küldesz ajánlatot?
>    Ez kerül az „[X] munkanapon belül” helyére.
> 3. **Cégadatok a láblécbe:** a ZS & A Consulting Kft. székhelye,
>    cégjegyzékszáma és adószáma. Az elektronikus kereskedelmi törvény
>    (2001. évi CVIII. tv. 4. §) szerint ezeknek szerepelniük kell a
>    cég honlapján.
> 4. **Értékbecslői nyilvántartás:** Szerepelsz ingatlanvagyon-értékelői
>    névjegyzékben? Ha igen, kiírjuk a nyilvántartási számot az oldalra?
> 5. **Fotók (4 db), lehetőleg saját vagy jogtiszta (licencelt) képek.**
>    Színes is lehet, fekete-fehérre alakítjuk.
>    - Nyitókép (épület): fekvő, legalább 2500 px széles. A lényeg
>      középen legyen, mert telefonon a két szélét levágjuk.
>    - Épületrészlet: fekvő, 3:2 arányú, legalább 1300 px széles.
>    - Telek vagy városkép: fekvő, 3:2 arányú, legalább 1300 px széles.
>    - Portré: álló, 4:5 arányú, legalább 900 × 1125 px.
> 6. **Adatkezelési tájékoztató:** Van már kész szöveged? Ha nincs,
>    készítünk egy tervezetet az oldal tényei alapján, és te átnézed.
> 7. **Angol szöveg:** Kérlek, nézd át az angol oldalt:
>    https://levy.github.io/zsaconsulting.hu/en/
> 8. **Dizájn:** Az oldal az „Építészeti (fekete-fehér)” változatra
>    épül. Ez a végleges választás?
>
> Az oldal előnézete: https://levy.github.io/zsaconsulting.hu/

## Steps

- [ ] 1. Send the questions to her.
- [ ] 2. Design (question 8). If she selects another artboard, make a
      new plan for the change. Do this step first, because the other
      steps change the same files.
- [ ] 3. Contact data (questions 1 and 2), on both pages:
      - Phone: replace the placeholder with a `tel:` link in the
        international format (`+36 …`), or remove the line.
      - Working days: replace `[X]` with the number.
- [ ] 4. Company data (questions 3 and 4): put the registered office,
      the company registration number and the tax number into the 4
      footers. If she gives a valuer register number, add it to the
      footers or to the "Rólam" section. Check that the footer still
      wraps correctly on phones.
- [ ] 5. Photos (question 5):
      - Look at each photo, and check that it has the minimum size.
      - Convert to black and white with ImageMagick if necessary, and
        crop to the ratio.
      - Make JPEG files in 3 widths (for example 640, 1280 and 2400 px
        for the hero) in `docs/img/`, and remove all metadata, mainly
        GPS location data.
      - Replace each placeholder `div.photo` with an `<img>` that has
        `srcset`, `sizes`, `width`, `height`, and `loading="lazy"`
        (not for the hero). The CSS rule `.photo:has(img)` already
        removes the padding.
      - Write the alt text in both languages from what each photo shows.
      - Make a 1200 × 630 px social sharing image from the hero photo
        and add `og:image` to both pages.
- [ ] 6. Privacy notice (question 6):
      - If she has a text, put it into both privacy pages. If it is only
        in Hungarian, translate it, and she checks the translation.
      - If she has no text, write a draft from the facts above, with the
        items of GDPR Article 13: the controller and its contact data,
        the purposes and the legal bases, the processors (Microsoft for
        e-mail, GitHub for hosting), the storage periods, the rights of
        the data subject, and the right to complain to NAIH. She decides
        the storage periods and checks the text.
- [ ] 7. English text (question 7): apply her changes to
      `docs/en/index.html` and keep the Hungarian and English pages in
      the same structure.
- [ ] 8. Check:
      - No placeholder text is left: `grep -rn '\[' docs --include=*.html`
        finds nothing. On 2026-12-06 it finds only the placeholders.
      - Run the overflow check and take screenshots at 320, 390, 768,
        1024 and 1440 px (see "Test method" in `plan/pending/website.md`).
      - Look at the preview at https://levy.github.io/zsaconsulting.hu/
        after the push.
- [ ] 9. Mark step 6a of `plan/pending/website.md` done and move this
      plan to `plan/done/`.
