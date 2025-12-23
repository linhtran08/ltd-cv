## 2024-05-23 - Accessible Mobile/Icon Buttons
**Learning:** Buttons that hide text responsively (e.g., `hidden sm:inline`) become icon-only buttons on smaller screens. Without an `aria-label`, these buttons are inaccessible to screen reader users on mobile devices.
**Action:** Always add `aria-label` to buttons that might become icon-only. The label is redundant but harmless when text is visible, and essential when it's not.
