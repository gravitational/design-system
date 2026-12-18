---
"@gravitational/design-system": patch
---

Disable transitions during theme changes with a class instead of an injected `<style>` element, so ThemeProvider works under a Content Security Policy without `'unsafe-inline'` styles.
