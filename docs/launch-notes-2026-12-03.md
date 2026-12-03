# Birdsong launch — 3 December 2026

Authorized by the owner: “this can go live or to git for vercel etc whatever we always do here.” Published through the existing Jessie2e/birdsong main branch and existing Vercel project. No domain, DNS, original private quiz Site access, or external account settings changed.

## Release and final-domain verification

- Application release: `1c7320559b660a986b271ed037d469d9ab3cc80d`.
- Vercel production deployment: `8271209965`, success. Deployment address: `https://birdsong-rkmtgb073-jessie2es-projects.vercel.app`.
- Established live address: **https://birdsong-iota.vercel.app/**. Verified on the primary address, not substituted with the unique deployment address.
- Unique deployment address returns a 302 to Vercel protection and `X-Robots-Tag: noindex`. Public primary address returns HTTP 200 and no noindex header. Canonical URL and sitemap use the primary address.
- This follow-up documentation/QA commit records completed launch checks; it does not alter the shipped application or social image.

## Gameplay, quiz and responsive checks

84 repository tests pass; production build passes. Complete local 46-question journeys passed at 360×640, 390×844, 768×1024 and 1440×1000, including required answers, keyboard selection, back/edit, pause/reload/resume, optional profile, all four correct results, report sections, review/retake, corrupt/blocked saves and preservation of game storage. Imported scoring/data match source bytes and 300 generated assessments match the original complete ranking and contributions.

Existing flight regression passed: correct/incorrect answers, answer before playback, audio failure/retry and native replay, all ten questions, low/high/perfect results, accurate new collection/recognition/badge presentation, no duplicate rewards, practice/visit/Keep Flying routes and saved progress after reload.

Animated Nest card checks passed at 360×640, 390×844, 768×1024, 1081×1046 and 1440×1000. Original Birdsong illustrations, functional pause/resume, reduced-motion still scene, keyboard entry and no page-level overflow/runtime errors. Exact footer credit remains “Designed by 2e Studio”. No audio autoplay was added.

Production browser checks passed at 390×844, 768×1024 and 1440×1000. The complete 46-question live quiz returned the expected source-engine results and preserved existing game storage. Live Home/Nest/quiz routes, animation pause/replay, reduced-motion, report reading and responsive bounds passed. Screens are browser-emulated; physical iPhone/Android testing remains a separate follow-up.

## Required social sharing preview

| Item | Verified evidence |
| --- | --- |
| Editable/reproducible source | `scripts/social-preview.html` and `scripts/build-social-preview.mjs`; uses approved Birdsong CSS illustrations and typography |
| Production image | `public/social/birdsong-og-v1.png` |
| Public image URL | https://birdsong-iota.vercel.app/social/birdsong-og-v1.png |
| Dimensions / file size | 1200×630 PNG, 69,118 bytes; under 300 KB |
| SHA-256 | `88a26bc3a06db567176d7515f2d7046ba5d53cff380bee9126f585cd806091af` |
| Metadata | All required Open Graph/Twitter fields in initial production HTML, including image dimensions, MIME type, descriptive alt, canonical page and absolute HTTPS image URLs |
| Layout/readability | Inspected full card, true 600×315 thumbnail and 40px-per-edge crop. Wordmark and key message remain readable; meaningful content is inside safe margins. Main text is forest green on cream; secondary green text also exceeds WCAG 4.5:1 contrast. Bird art/moon/stars are decorative; descriptive image alt supplied. Existing owned/approved artwork is reused. |
| HTTP / MIME / dimensions | Public root and exact PNG return HTTP 200 to Facebook, Twitter/X and LinkedIn crawler user agents. PNG MIME and binary dimensions verified, response checksum matches source, no login/challenge on primary address. |
| Robots / sitemap | `robots.txt` permits root and image crawling, excludes API paths, references production sitemap; sitemap includes the single public root route. App activities share that route; personal answers/results are browser-local and are not published as personalized URLs. |
| Preview protection | Unique Vercel deployment retains protected redirect and noindex header; primary is public and canonical. |

## Social debugger limitation — explicit manual follow-up

Meta Sharing Debugger was accessible but displayed **“Log into Facebook to use this tool.”** LinkedIn Post Inspector accepted the public URL, then redirected to **`https://www.linkedin.com/post-inspector/login`**. Neither debugger could complete its authenticated inspection in the available anonymous session. This is an account-access limit, not a failed site crawler response.

Platform cache refresh and the final in-platform rendered card are **not verified**. HTTP/crawler checks do not establish that Facebook, X or LinkedIn caches have refreshed. With an account, inspect the primary URL in Meta Sharing Debugger and choose Scrape Again if needed; paste the same URL into LinkedIn Post Inspector and choose Inspect. The versioned image URL supports future intentional image updates. No platform account credentials were requested or changed.

## Reproduce and retained evidence

- `npm test`; `npm run build`.
- `scripts/avian-browser.mjs`, `scripts/sky-quiz-browser.mjs`, `scripts/stage-a-browser.mjs`: local regression.
- `scripts/release-browser.mjs`: production quiz and responsive verification.
- `scripts/verify-social.mjs`: real-domain HTML/image/robots/crawler checks.
- Ignored local artifacts: `artifacts/avian-quiz`, `artifacts/sky-quiz`, `artifacts/avian-live`, and `artifacts/social-preview` contain screenshots, reports, print example, crop/thumbnail and debugger-access evidence.

The original private quiz Site remains unchanged. Existing bird-learning criteria, collection, personal audio, scoring and saved mixes are preserved. No accounts, purchases or new monetization were introduced in this release.

## Follow-up — Nest ordering and crescent face

Owner-requested refinement: the Avian Big Three card now appears directly beneath the Your Nest header, followed by the existing Bird Bestie/Pip panel. The crescent has two closed eyes and a smile positioned in the filled interior. Browser geometry checks include the face's stroke margins inside the moon path.

Local build and interaction checks passed at 360×640, 390×844, 624×1046, 768×1024, 1081×1046 and 1440×1000: section order, face containment, sky animation pause/resume, reduced motion, keyboard quiz entry and no horizontal overflow/runtime errors. Social image, production metadata, domain and providers are unchanged. `scripts/sky-quiz-browser.mjs` accepts `BIRDSONG_PREVIEW_URL` for final-domain verification. This follow-up is published through the same main-branch deployment workflow; existing debugger login/cache limits remain as documented above.
