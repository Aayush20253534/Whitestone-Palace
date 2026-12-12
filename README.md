# The White Stone Palace

Next.js hotel preview for Naini, Prayagraj. The homepage uses GSAP ScrollTrigger to sequence three cleaned reference stills. The movement is created in the browser. The photographs are not continuous walkthrough footage.

## Local preview

```sh
npm ci
npm run build
npm run check
npx playwright install chromium
npm test
npm run start
```

Open http://localhost:3000 and /rooms. Run `npm run dev` for live editing. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an existing Chromium binary.

Desktop screens at least 960 × 680 use a native sticky stage with scroll-linked masks. On smaller screens the chapters stack with short CSS transitions where supported. Reduced motion and failed script loads leave the document readable. All contact links are ordinary HTML anchors. WhatsApp opens an enquiry only. No payments or reservations are processed.

## Review

Check the final domain, hotel policies and media before launch. The façade crop is the temporary mark. Search indexing is intentionally disabled. Google Maps opens a search for the hotel.
