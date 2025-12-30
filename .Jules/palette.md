## 2024-05-23 - Navbar Accessibility & Navigation
**Learning:** Icon-only buttons (or responsive ones that become icon-only on mobile) require `aria-label` to be accessible. Decorative icons inside interactive elements should have `aria-hidden="true"` to avoid redundant announcements.
**Action:** Always check `md:hidden` or similar responsive hiding classes on text labels within buttons. If the text disappears, the button needs an `aria-label`.
