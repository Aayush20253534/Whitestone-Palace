# The White Stone Palace

Next.js website for the hotel in Naini, Prayagraj. The homepage and /rooms open enquiries on WhatsApp. The optional dates and guest count only populate the message. There is no payment processing, availability database or booking confirmation.

## Run locally

```sh
npm ci
npm run build
npm run check
npx playwright install chromium
npm test
npm run start
```

Visit http://localhost:3000 or run `npm run dev` for editing. The video tests require H.264 and AAC support. To use a specific local browser set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its absolute executable path.

## Palace in Light

The 16-second landscape and portrait films in `public/film` use the three cleaned hotel photographs in `public/images`. Camera projection, depth, light, sky, foreground foliage and instrumental audio were rendered locally. Neither film depicts a continuous physical walkthrough. Keep the portrait and landscape MP4s the same length, at 24 fps, with matching first-frame WebP posters. Chapter timings are in `app/motion.tsx`.

The homepage uses the browser's video decoder and a sticky section. It loads only the matching format automatically. Reduced motion, data-saving mode where detected, no JavaScript and missing video support all leave the poster, contact links and room gallery available. Sound starts only on a playback request. The room gallery links open the source stills without JavaScript.

The temporary brand mark is a crop of the hotel façade. Maps opens a Google Maps search. Search indexing remains disabled.
