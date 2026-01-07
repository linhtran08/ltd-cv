## 2024-05-24 - Responsive Icon Buttons
**Learning:** Buttons that hide text labels with responsive classes (e.g., `hidden sm:inline`) become inaccessible icon-only buttons on small screens if they lack an `aria-label`.
**Action:** Always add `aria-label` to buttons that responsively hide their text labels, ensuring the label is present for screen readers even when the visual text is hidden.
