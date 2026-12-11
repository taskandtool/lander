The privacy policy and terms are in `src/legal.ts`, at the paths
`src/offer.ts` names (`/privacy`, `/terms`), and the landers link them.
This folder is for any further legal page, verbatim, at a path of its own.
Each file is one page: `cookies.md`, `returns.md`, whatever the business
has. Frontmatter names the route and the title; the body is the owner's text, copied from the old
site or supplied by them, and never rewritten by the AI (it may point out
gaps). `npm run content` turns them into routes; `src/pages/legal.tsx`
renders them with the page shell around the text.

```
---
path: /cookies
title: Cookie policy
updated: 2026-09-07
---
```
