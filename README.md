# OnlineWorks website

Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Motion and hand-built SVG.

```bash
npm install
npm run dev      # develop
npm run build    # production build
npm start        # serve the build
```

| To change | Edit |
| --- | --- |
| Copy, phone, email, domain, services | `src/content/site.ts` |
| Colours, type sizes, easing | `@theme` in `src/app/globals.css` |
| Storefront story timing and composition | `src/animation/storyline.ts` |
| How characters walk | `src/animation/walkRig.ts` |
| Scroll behaviour of the service chapters | `src/animation/useChapterTimeline.ts` |
| Form validation and how enquiries are sent | `src/lib/enquiry.ts` |

## Connecting a form backend

The form hands enquiries to an `EnquiryTransport`. Write one that POSTs to your API and
returns `"sent"`, then use `<ContactForm transport={yourTransport} />`. The form already
handles the sent and failed states. The default transport opens the visitor's email app.
