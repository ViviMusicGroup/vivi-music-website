# VIVI Music Website

Official website for **[VIVI Music](https://github.com/vivizzz007/vivi-music)** — built with vanilla HTML, CSS, and JavaScript following **Material 3 Expressive** design principles.

## Structure

```text
vivimusicwebsite/
├── index.html          # Main landing page
├── roadmap.html        # Platform roadmap & contributor guide
├── 404.html            # Custom 404 page
├── css/
│   ├── tokens.css      # M3 Expressive colors, typography, shapes & motion tokens
│   └── styles.css      # Layout, components & responsive styles
├── js/
│   └── main.js         # Theme switch, M3 shapes, GitHub stats, FAQ & transitions
└── assets/             # App icon, developer portrait, screenshots & self-hosted fonts
```

## Highlights

- **Zero build tools or frameworks** — pure HTML, CSS, and vanilla JS.
- **Material 3 Expressive** — connected button groups, organic shape geometry, and self-hosted `Google Sans Flex` + `Material Symbols Rounded`.
- **Automatic & manual theming** — detects OS/browser theme preference with a circular View Transition toggle.
- **Live GitHub integration** — fetches latest release tag, star count, combined `.apk` download total across releases, and direct **GMS** / **FOSS** APK links.
- **Responsive** — adapted for desktop, tablet, and mobile screens.

## Local Preview

Open `index.html` directly in a browser, or serve the folder with any static server:

```sh
npx serve .
```

## License

GPL-3.0 — independent open-source project. Not affiliated with YouTube or Google LLC.
