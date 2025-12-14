## 2024-05-23 - Accessibility Gaps in Navbar
**Learning:** Found critical accessibility issues in the main navigation bar.
- Icon-only buttons (Mobile Menu, Theme Toggle) lacked `aria-label`, making them invisible or confusing to screen reader users.
- Interactive elements lacked visible focus indicators, making keyboard navigation difficult.
**Action:** Always check `aria-label` for icon-only buttons and ensure `focus-visible` styles are present for all interactive elements.

## 2024-05-23 - Tailwind Focus States
**Learning:** Default browser focus rings can be inconsistent.
**Action:** Use Tailwind's `focus-visible:ring` utilities to create consistent, accessible focus indicators that match the design theme.
