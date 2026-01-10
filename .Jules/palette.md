## 2024-05-22 - Navbar Logo Accessibility

**Learning:** Main logos in navigation bars are often implemented as static `div` elements, which makes them inaccessible to keyboard users and screen readers. Wrapping the logo in a semantic `Link` (or `a` tag) with an `aria-label="Home"` is a high-impact, low-effort accessibility pattern that ensures all users can easily return to the start of the application.

**Action:** When auditing a site for accessibility, always verify the main logo is a semantic link and part of the tab order.
