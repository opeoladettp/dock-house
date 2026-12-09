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
│   │   ├── founder-david-mba-dock.webp
│   │   ├── founder-studio-01.webp
│   │   ├── founder-studio-02.webp
│   │   ├── founder-studio-03.webp
│   │   ├── founder-studio-04.webp
│   │   ├── founder-studio-05.webp
│   │   ├── founder-studio-06.webp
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
    ├── reference-2.jpg
    ├── atelier-original.jpg
    └── founder-originals
        ├── founder-lead.jpeg
        └── founder-01.jpeg … founder-06.jpeg
```

The `references` folder holds the visual reference posters, the unprocessed founder photographs and the retired atelier image used during art direction. It is not part of the site and should not be uploaded.

## Contact form

The form posts to FormSend at `https://api.formsend.ezeroandone.io/submit`. The API key is stored in the hidden `api_key` field in `index.html`; it is client-side configuration, not a server secret. FormSend requires the exact production hostname to be registered in the dashboard and the notification email to be verified. Set that notification address to `contact@dockhouseatelier.co.uk` so enquiries reach the new inbox.

Submissions are sent as JSON by `assets/js/main.js`. FormSend returns a JSON response; the site shows its success panel when `success` is true and offers a pre-filled email fallback if the request fails. A `403 Origin not allowed` response is expected on `file://` or `localhost` until that origin is registered.

To rotate the key, replace the hidden `api_key` value. Phone, interest and consent are forwarded by FormSend as extra rows. No backend is required.

## Content and assets

- Contact: `contact@dockhouseatelier.co.uk` · `+44 7916 481261`
- Studios: Accra, Ghana · United Kingdom
- Founder portraits: seven studio photographs of David Mba Dock, supplied by the house and cropped/toned to warm monochrome. `founder-david-mba-dock.webp` is the lead portrait; `founder-studio-01.webp` to `founder-studio-06.webp` form the portrait study.
- Campaign portraits (hero and the three collection images) are AI-assisted concept imagery created for this project.
- The Kente weaving and ceremony photographs are documentary images used under CC BY-SA 4.0. They illustrate the craft and occasions the house designs for; they are not photographs of Dock House commissions. Attribution is included in the site footer:
  - Benbaahi — [Adewale Stephen in Agbada on Chair](https://commons.wikimedia.org/wiki/File:ADEWALE_STEPHEN_IN_AGBADA_ON_CHAIR.jpg)
  - Dappasolomon001 — [Traditional Marriage Rites Images From Anjola & Dr Nengi Sim 11](https://commons.wikimedia.org/wiki/File:Traditional_Marriage_Rites_Images_From_Anjola_%26_Dr_Nengi_Sim_11.jpg) and [128](https://commons.wikimedia.org/wiki/File:Traditional_Marriage_Rites_Images_From_Anjola_%26_Dr_Nengi_Sim_128.jpg)
  - Ibn Dagara — [Kente weave 02](https://commons.wikimedia.org/wiki/File:Kente_weave_02.jpg)

The retired atelier image, archived at `references/atelier-original.jpg`, is by Martin Hipangwa — [A woman tailoring men clothes from African printed materials](https://commons.wikimedia.org/wiki/File:A_woman_tailoring_men_clothes_from_African_printed_materials.jpg), also CC BY-SA 4.0.

The documentary images have been cropped and toned to match the site art direction. If you reuse or redistribute them, retain the attributions and the [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) licence.

## Deployment

Upload `index.html`, `site.webmanifest` and the `assets` folder to any static host. Do not upload the `references` folder. No server-side code is needed. Before publishing on a custom domain, update the relative Open Graph and Twitter image paths in `index.html` to absolute URLs so social previews resolve correctly. Register the exact hostname (including `www` if used) with FormSend and verify the notification email before testing the form.

## Browser support

Modern evergreen browsers. Uses `<dialog>`, CSS custom properties, `aspect-ratio`, `:focus-visible` and `IntersectionObserver`. In older browsers the mobile menu falls back to a plain open dialog and content remains readable without motion.
