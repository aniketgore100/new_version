# Tickiot website

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## Layout

- `src/pages/`: Home and one component per product
- `src/components/`: header, footer, sliders, spec tabs
- `src/data/`: product text, specs and navigation
- `src/styles/global.css`: shared styles
- `public/assets/`: images

Datasheet links point to `#`: the PDFs were missing from the design export.

A host must serve `index.html` for unknown paths, so that product URLs load directly.
