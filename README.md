# Wholesale Mobile Accessories Catalogue

React + TypeScript + Tailwind CSS + Vite catalogue website.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

No API key, backend, or database is required.

The 25 real product images are stored in `src/assets/products/` and are bundled by Vite through `src/data/productImages.ts`. This prevents missing image files in production deployments.
