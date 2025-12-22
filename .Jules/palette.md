## 2025-12-22 - Focus Styles for Toggle Switches
**Learning:** For custom toggle switches where the input is nested inside a label, using `has-[:focus-visible]` on the parent label provides a better focus ring placement (around the container) compared to `peer-focus-visible` on the sibling element (which might just be the moving knob).
**Action:** Prefer `has-[:focus-visible]` on the container for nested input patterns in Tailwind v4.
