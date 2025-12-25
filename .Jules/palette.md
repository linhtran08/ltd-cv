## 2024-05-23 - Accessibility for Responsive Buttons
**Learning:** When a button's text label is hidden on mobile (e.g., `hidden sm:inline`), it effectively becomes an icon-only button for screen reader users on mobile devices.
**Action:** Always provide an explicit `aria-label` for buttons that hide their text content responsively, ensuring the label is available regardless of the visual state. This is safer than relying on the `span` content which might be effectively hidden.
