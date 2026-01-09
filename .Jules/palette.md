## 2024-05-23 - Responsive Button Text & A11y
**Learning:** Buttons that hide text responsively (e.g., hidden sm:inline) become icon-only buttons on smaller screens. They MUST have an aria-label that provides the text equivalent, even if the text is visible on larger screens.
**Action:** Always check responsive visibility classes on buttons and ensure aria-label is present if text can be hidden.
