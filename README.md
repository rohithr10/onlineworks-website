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
| Copy, email, domain, services | `src/content/site.ts` |
| Colours, type sizes, easing | `@theme` in `src/app/globals.css` |
| Storefront story timing and composition | `src/animation/storyline.ts` |
| How characters walk | `src/animation/walkRig.ts` |
| Scroll behaviour of the service chapters | `src/animation/useChapterTimeline.ts` |
| Form validation and how enquiries are sent | `src/lib/enquiry.ts` |
| Enquiry email design | `src/server/enquiryEmail.ts` |
| Spam limits | top of `src/app/api/enquiry/route.ts` |

## Enquiry emails

The contact form posts to `/api/enquiry`, which validates the enquiry and emails it over SMTP.
Replying to that email answers the visitor.

1. `cp .env.example .env.local` and fill it in. Use the same names in your host's settings.
2. Restart the server. Submit the form once and check the inbox, including spam.

Every variable except `SMTP_PORT` (default 587) is required. Connections must be encrypted: port 465 uses
TLS, any other port must offer STARTTLS.

The site needs a Node.js server or a host that runs Next.js functions; a static export has no API.
The rate limit lives in memory, so each instance counts separately. Behind your own proxy, make sure it
sets `X-Forwarded-For` and passes the original `Host` (or `X-Forwarded-Host`).

### `POST /api/enquiry`

JSON body: `name`, `email`, `service` and `message` are required, `phone` is optional. Same-origin only.

| Status | Meaning |
| --- | --- |
| 200 | `{ "ok": true }`: the mail server accepted it |
| 400, 413, 415 | Unreadable, too large, or not JSON |
| 403 | Sent from another website |
| 422 | Invalid details, listed by field in `fields` |
| 429 | Over 5 per visitor in 10 minutes or 60 in total per hour; see `Retry-After` |
| 502 | The mail server failed or refused it |
| 503 | Email settings are missing |

Errors look like `{ "ok": false, "error": "…" }`. The server log has a line starting `[enquiry]` with the
technical code, such as `EAUTH` for a wrong SMTP password. It never contains visitor details.
