# ViviMusic Website — Project Rules

## Project Structure

Keep the project simple and organized with vanilla HTML, CSS, and JavaScript (no unnecessary frameworks or build tools):

```text
vivimusicwebsite/
├── index.html          # Main entry point
├── css/                # All stylesheets (e.g., styles.css)
├── js/                 # All JavaScript files (e.g., main.js)
├── assets/             # Other static resources (images, icons, fonts, screenshots, etc.)
└── AGENTS.md           # Project rules automatically loaded by agents
```

- Always keep `index.html` in the project root as the main entry point.
- Place all CSS files inside `css/`.
- Place all JavaScript files inside `js/`.
- Place all other static files (images, icons, fonts, media, etc.) in `assets/` (or subfolders inside `assets/`).

## Coding Principles

- **Do not over-engineer**: Write straightforward, clean, and maintainable HTML, CSS, and vanilla JS.
- **No unnecessary dependencies**: Avoid frameworks, bundlers, or complex tooling unless explicitly requested.
- **Keep it modular and readable**: Use semantic HTML, clean CSS (with CSS variables for theming), and simple, well-structured JS.
- **Responsive by default**: Ensure layouts work cleanly on both mobile and desktop viewports.

## Design Reference

- `refference/m3exp-web--kyralabs-m3exp-web-1.8.0/` is the **Material 3 Expressive** (`@kyralabs/m3exp-web`) design reference.
- Follow its Material 3 Expressive design tokens, color roles, typography, expressive shapes, and spring-like motion principles in our vanilla CSS/JS implementation (and do not modify files inside `refference/`).


