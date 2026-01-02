## 2024-05-24 - Responsive Icon-Only Buttons
**Learning:** Buttons that hide text responsively (e.g., `hidden sm:inline`) become icon-only buttons on smaller screens. Without an `aria-label`, these buttons become inaccessible to screen reader users on mobile devices, as the visual text is removed from the accessibility tree.
**Action:** Always add `aria-label` to buttons that might become icon-only, even if they have text on desktop. Alternatively, ensure the text is visually hidden but accessible (e.g., `sr-only` class) instead of `display: none`.
