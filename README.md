# tanweerbaig.co.uk — v3

Next.js + TypeScript. The pages are plain HTML documents served by route handlers, styled and
animated by the taste-skill kit in `public/assets` (layout system, live UI fragments, the hero's
glass shader, two scroll moments, real tool logos).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 (or: npx next dev -p 3100)
npm run build      # production build
```

## Edit the content

All copy lives in **`content/site.ts`**: headline, services, proof, steps, questions, contact
details and CV entries. Search it for `PLACEHOLDER` for things you still need to fill in.

- `lib/page.ts` builds the home page from that content (`app/route.ts` serves it).
- `lib/cv.ts` builds `/cv` (`app/cv/route.ts`).
- The mock windows (the release list, the test run, the Lua script) are written in `lib/page.ts`.

Don't edit the files in `public/assets`: they are the design kit.

## Quote form

The form posts to `/api/quote`, which emails the brief through [Resend](https://resend.com).
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `QUOTE_TO_EMAIL` and
`QUOTE_FROM_EMAIL` (a sender on a domain you've verified in Resend). Without them the form shows
an error and nothing is sent.

## Old version

`backup-before-redesign.tar.gz` holds the v2 source (React components, the three.js hero).
