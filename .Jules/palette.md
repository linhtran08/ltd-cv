## 2024-05-23 - Accessible Navbar Actions
**Learning:** Icon-only buttons and responsive hidden text often leave screen reader users without context. Using `aria-label` provides a reliable accessible name even when visual labels are hidden or missing.
**Action:** Always check "hidden" text patterns (like `hidden sm:inline`) and icon-only buttons for missing accessible names. Add explicit `aria-label` to ensure clarity.
