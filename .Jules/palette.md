## 2024-05-23 - Accessibility Patterns for Responsive Buttons
**Learning:** Buttons that hide text labels on mobile (using `hidden sm:inline`) effectively become icon-only buttons on small screens. Without an `aria-label`, they are inaccessible to screen reader users on mobile devices.
**Action:** Always add `aria-label` to buttons that have responsive text visibility. The `aria-label` will provide the name when the visible text is hidden (and `display: none` content is ignored by AT).

## 2024-05-23 - Focus Styles for Custom Toggles
**Learning:** When creating custom toggle switches where the `input` is `sr-only`, focusing the input via keyboard (Tab) doesn't show a visible ring by default because the input is hidden.
**Action:** Use `has-[:focus-visible]:ring` on the parent `<label>` container to show a focus ring when the hidden input inside it receives focus. This ensures keyboard users know where they are.
