## 2024-05-23 - Accessibility in Responsive Buttons
**Learning:** Buttons that hide text labels responsively (e.g., `hidden sm:inline`) effectively become icon-only buttons on smaller screens. Without an `aria-label`, they are inaccessible to screen reader users on mobile devices.
**Action:** Always add an `aria-label` to buttons that responsively hide their text content. The `aria-label` provides a consistent name for the button across all screen sizes, even if redundant on desktop.

## 2024-05-23 - Interactive Logo
**Learning:** Users instinctively expect the site logo in the navbar to be a clickable link that returns them to the homepage.
**Action:** Wrap the logo component in a `Link` to `/` to fulfill this common UX expectation.
