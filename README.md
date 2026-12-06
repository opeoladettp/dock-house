# Dock House of Fashion

A one-page brand site for Dock House of Fashion — contemporary West African menswear by David Mba Dock, working between Accra and the United Kingdom.

The site is hand-built with semantic HTML, mobile-first CSS and vanilla JavaScript. There are no build steps or dependencies.

## Run locally

From this folder, start any static server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

Opening `index.html` directly in a browser also works. The web app manifest is attached only when the site is served over HTTP(S), so direct file opening does not trigger browser CORS warnings for the manifest.

## Structure

```text
.
├── index.html
├── site.webmanifest
├── README.md
├── assets
│   ├── css
│   │   └── styles.css
│   ├── favicon
│   │   ├── favicon.svg
│   │   ├── favicon-16.png
│   │   ├── favicon-32.png
│   │   ├── apple-touch-icon.png
│   │   ├── favicon-192.png
│   │   └── favicon-512.png
│   ├── images
│   │   ├── hero-portrait.webp
│   │   ├── atelier.jpg
│   │   ├── collection-kente.jpg
│   │   ├── collection-adinkra.jpg
│   │   ├── collection-print.jpg
│   │   ├── craft-kente.jpg
│   │   ├── client-groom.jpg
│   │   ├── client-engagement.jpg
│   │   ├── client-celebration.jpg
│   │   └── og-image.jpg
│   └── js
│       └── main.js
└── references
    ├── reference-1.jpg
    └── reference-2.jpg
```

The `references` folder holds the visual reference posters used during art direction. It is not part of the site and should not be uploaded.

## Contact form

The form posts to FormSubmit at `https://formsubmit.co/ajax/mbadavid050@gmail.com`. FormSubmit requires the recipient to confirm the address on the first submission; after that, messages arrive by email.

If the service is unavailable, the form shows a direct email fallback with the enquiry pre-filled. No backend is required.

To change the recipient, update both the form `action` and `data-ajax-endpoint` in `index.html`, plus the mailto links in the header menu, contact section and footer.

## Content and assets

- Contact: `mbadavid050@gmail.com` · `+44 7916 481261`
- Studios: Accra, Ghana · United Kingdom
- Campaign portraits (hero and the three collection images) are AI-assisted concept imagery created for this project.
- The atelier, Kente weaving and ceremony photographs are documentary images used under CC BY-SA 4.0. They illustrate the craft and occasions the house designs for; they are not photographs of Dock House commissions. Attribution is included in the site footer:
  - Benbaahi — [Adewale Stephen in Agbada on Chair](https://commons.wikimedia.org/wiki/File:ADEWALE_STEPHEN_IN_AGBADA_ON_CHAIR.jpg)
  - Dappasolomon001 — [Traditional Marriage Rites Images From Anjola & Dr Nengi Sim 11](https://commons.wikimedia.org/wiki/File:Traditional_Marriage_Rites_Images_From_Anjola_%26_Dr_Nengi_Sim_11.jpg) and [128](https://commons.wikimedia.org/wiki/File:Traditional_Marriage_Rites_Images_From_Anjola_%26_Dr_Nengi_Sim_128.jpg)
  - Martin Hipangwa — [A woman tailoring men clothes from African printed materials](https://commons.wikimedia.org/wiki/File:A_woman_tailoring_men_clothes_from_African_printed_materials.jpg)
  - Ibn Dagara — [Kente weave 02](https://commons.wikimedia.org/wiki/File:Kente_weave_02.jpg)

The documentary images have been cropped and toned to match the site art direction. If you reuse or redistribute them, retain the attributions and the [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) licence.

## Deployment

Upload `index.html`, `site.webmanifest` and the `assets` folder to any static host. Do not upload the `references` folder. No server-side code is needed. Before publishing on a custom domain, update the relative Open Graph and Twitter image paths in `index.html` to absolute URLs so social previews resolve correctly.

## Browser support

Modern evergreen browsers. Uses `<dialog>`, CSS custom properties, `aspect-ratio`, `:focus-visible` and `IntersectionObserver`. In older browsers the mobile menu falls back to a plain open dialog and content remains readable without motion.
