# GoRoyal Premium Product Discovery (Vanilla HTML/CSS/JS)

This static site implements:
- Home carousel by persona
- Category and sub-category pages
- Product results split into Top Rated and Sponsored
- Full-site search results page
- Breadcrumbs across pages
- Advertise, Archive, About, and Contact pages
- Light/Dark mode with localStorage persistence

## Notes on category source file
The requested `goroyal_categories_v1.xlsx` file was not available in this environment.
Data is currently scaffolded in `data.js` under `goRoyalData.personas` and can be replaced directly.

## Run locally
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000/index.html`.
