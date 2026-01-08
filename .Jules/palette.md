## 2024-05-23 - Responsive Icon Buttons
**Learning:** Buttons that use responsive classes like `hidden sm:inline` for text labels become icon-only buttons on small screens. These MUST have an `aria-label` to be accessible on mobile devices, even if they have visible text on desktop.
**Action:** Always add `aria-label` to buttons that hide their text label responsively.

## 2024-05-23 - Logo Navigation
**Learning:** Users expect the main logo in the navigation bar to be a clickable link to the homepage. A static `div` logo breaks this fundamental mental model.
**Action:** Always wrap the brand/logo component in a `Link` to `/`.
