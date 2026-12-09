<div align="center">
  <img src="assets/icon.png" alt="VIVI Music Icon" width="96" height="96" />

  <h1>VIVI Music Website</h1>

  <p>
    <strong>Official web showcase for <a href="https://github.com/vivizzz007/vivi-music">VIVI Music</a></strong><br />
    Crafted with pure HTML, CSS, and vanilla JavaScript following <strong>Material 3 Expressive</strong> design principles.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Material%203-Expressive-6750A4?style=for-the-badge&logo=materialdesign&logoColor=white" alt="Material 3 Expressive" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JavaScript" />
    <img src="https://img.shields.io/badge/License-GPL--3.0-3DDC84?style=for-the-badge" alt="GPL-3.0 License" />
  </p>

  <p>
    <a href="#-preview">Preview</a> •
    <a href="#-design--features">Design & Features</a> •
    <a href="#-pages">Pages</a> •
    <a href="#-project-structure">Structure</a> •
    <a href="#-local-preview">Local Preview</a>
  </p>
</div>

---

## 📱 Preview

> Featured Android app screens showcased on the landing page:

<table>
  <tr>
    <td align="center"><img src="assets/screenshots/1.png" alt="VIVI Music Screenshot 1" width="180" /></td>
    <td align="center"><img src="assets/screenshots/2.png" alt="VIVI Music Screenshot 2" width="180" /></td>
    <td align="center"><img src="assets/screenshots/3.png" alt="VIVI Music Screenshot 3" width="180" /></td>
    <td align="center"><img src="assets/screenshots/4.png" alt="VIVI Music Screenshot 4" width="180" /></td>
  </tr>
</table>

---

## ✨ Design & Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎨 Material 3 Expressive</h3>
      <p>Built around M3E design tokens in <code>css/tokens.css</code> — expressive color roles, connected button groups, organic SVG shape geometry, spring-like motion curves, and self-hosted <strong>Google Sans Flex</strong> &amp; <strong>Material Symbols Rounded</strong>.</p>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Zero Build Overhead</h3>
      <p>Pure semantic HTML, modular CSS, and vanilla JavaScript. No frameworks, no bundlers, and no runtime dependencies — fast to load and simple to maintain.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🌗 Circular Theme Transitions</h3>
      <p>Follows OS/browser color-scheme preference automatically and supports manual Light/Dark switching with a smooth circular View Transition reveal.</p>
    </td>
    <td width="50%" valign="top">
      <h3>📦 Live GitHub Releases</h3>
      <p>Dynamically fetches the latest release tag, repository star count, combined <code>.apk</code> download totals, and direct <strong>GMS</strong> / <strong>FOSS</strong> APK download links from <code>vivizzz007/vivi-music</code>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🫧 Expressive Motion &amp; Loader</h3>
      <p>Desktop viewports feature a Material 3 Expressive <code>ContainedLoadingIndicator</code> with font-ready synchronization and a circular reveal transition, while mobile skips the overlay for instant rendering.</p>
    </td>
    <td width="50%" valign="top">
      <h3>📐 Responsive by Default</h3>
      <p>Floating pill topbar, horizontal screenshot strip, connected 2-column feature grids, and smooth FAQ accordion adapted cleanly across desktop, tablet, and mobile.</p>
    </td>
  </tr>
</table>

---

## 📄 Pages

| Page | File | Description |
| :--- | :--- | :--- |
| **Landing Page** | [`index.html`](index.html) | Hero with live GitHub stats, horizontal screenshots strip, feature highlights, developer section, FAQ accordion, and GMS/FOSS APK downloads. |
| **Roadmap** | [`roadmap.html`](roadmap.html) | Platform roadmap (Android, Web, Windows, macOS, Linux, Wear OS, Android TV) and contributor guide. |
| **Not Found** | [`404.html`](404.html) | Custom Material 3 Expressive 404 fallback page. |

---

## 📁 Project Structure

```text
vivimusicwebsite/
├── index.html                  # Main landing page
├── roadmap.html                # Platform roadmap & contributor guide
├── 404.html                    # Custom 404 page
├── AGENTS.md                   # Project structure & design rules
├── css/
│   ├── tokens.css              # M3 Expressive colors, typography, shapes & motion tokens
│   └── styles.css              # Layout, components & responsive styles
├── js/
│   └── main.js                 # Theme switch, M3 shapes, GitHub stats, FAQ & transitions
└── assets/
    ├── icon.png                # VIVI Music app icon
    ├── dev.jpg                 # Developer portrait
    ├── fonts/                  # Self-hosted Google Sans Flex & Material Symbols Rounded
    └── screenshots/            # App screenshots showcased on the site
```

---

## 🚀 Local Preview

Open `index.html` directly in your browser, or serve the directory with any static file server:

```sh
npx serve .
```

Or with Python:

```sh
python -m http.server 8080
```

---

## 📜 License

Released under the **GPL-3.0** License — an independent open-source project.  
Not affiliated with YouTube or Google LLC.
