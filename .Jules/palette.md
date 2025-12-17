## 2024-05-23 - Accessibility Improvements
**Learning:** This codebase relies heavily on icon-only buttons (like the theme toggle and mobile menu) which often lack `aria-label` attributes, making them inaccessible to screen readers. Also, custom toggle components built with checkboxes need explicit focus management since the input is often hidden with `sr-only`.
**Action:** Always verify icon-only buttons have descriptive `aria-label`s. When using `sr-only` inputs for custom controls, ensure the visible container receives focus styles using `peer-focus-visible` or similar techniques.
