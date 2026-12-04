---
name: antigravity-design-expert
description: UI/UX design principles for modern spatial depth, frosted glass surfaces, and smooth accessible motion, adapted for Material 3 Expressive and vanilla HTML/CSS/JS.
---

# Antigravity Design Expert

Design and build clean, modern, high-craft web interfaces using Material 3 Expressive tokens alongside spatial depth and smooth motion.

## Core Principles

1. **Glassmorphism & Frosted Surfaces**: Use translucent surfaces (`color-mix` with `backdrop-filter: blur(...) saturate(...)`) for floating navigation bars and overlays.
2. **Spatial Depth & Tonal Hierarchy**: Use Material 3 surface container levels (`surface-container-low`, `surface-container`, `surface-container-high`) and organic expressive shapes rather than heavy `1px` borders.
3. **Smooth Motion & Accessibility**:
   - Use spring-based CSS transitions (`--m3e-spring-spatial`) and `IntersectionObserver` scroll-reveal animations.
   - Use native View Transitions (`document.startViewTransition`) for smooth theme switching.
   - Always respect `@media (prefers-reduced-motion: reduce)`.
4. **Project Preferences (VIVI Music)**:
   - Keep buttons stationary on hover (no drop shadows or vertical jump).
   - Keep feature icons stationary on hover (no tilt/rotation).
   - Use Material 3 Expressive connected button groups and connected vertical lists with a `2px` seam.

