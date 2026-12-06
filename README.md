# zsaconsulting.hu

Source of the https://zsaconsulting.hu website, in Hungarian and English.

- `docs/` holds the published site. GitHub Pages serves this folder from
  the `main` branch.
- `docs/index.html` is the Hungarian page, `docs/en/index.html` is the
  English page.
- `plan/` holds the plans for the site.

A push to `main` publishes the changes.

To see the site on your computer, run
`python3 -m http.server --directory docs` and open http://localhost:8000/.
