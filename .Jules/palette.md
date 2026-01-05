# Palette's Journal

## 2024-05-22 - Missing ARIA on responsive buttons
**Learning:** Buttons that hide their text label on mobile (e.g., `hidden sm:inline`) effectively become icon-only buttons. They must have an `aria-label` to be accessible on mobile devices.
**Action:** Always check `hidden` classes on button text spans and ensure `aria-label` is present on the parent button.

## 2024-05-22 - Logo as Navigation
**Learning:** Users expect the main logo to be a link to the homepage. Static logos frustrate this core navigation pattern.
**Action:** Always wrap the logo in a `Link` component pointing to `/`.
