# Avian quiz integration: local review notes

3 December 2026. Local review at http://127.0.0.1:5173/ — choose Find my birds on Home or in Your Nest. Production has not been changed, no commit/push/deployment was performed for this integration, and the private source Site remains unchanged.

## Verified

- Source quiz bank, species, ecology, scoring and symbolic engine match the retrieved v3 source bytes. Three hundred generated assessments matched complete original results exactly.
- 84 repository tests pass; Vite production build passes. Quiz code/content loads in a separate ~98 KB JavaScript chunk (~27 KB gzip), rather than adding the full bank to the initial app bundle.
- Actual browser interaction through all 46 questions at 360×640, 390×844, 768×1024 and 1440×1000: exact question/answer text, explicit selection, keyboard, back, resume after reload, optional profile, correct four-bird result, artwork, anchored expandable readings, manual card controls and retake.
- Retake and result viewing do not alter existing game storage. Corrupt quiz saves and blocked writes degrade without blocking the current session.
- No page-level horizontal overflow or browser runtime errors in these checks. Next remains within the smallest-phone viewport. Footer credit remains Designed by 2e Studio.
- Print opens all readings for export and restores closed sections. Example full report PDF generated.

## Review artifacts (ignored local QA output)

`artifacts/avian-quiz/intro-{360,390,768,1440}.png`, `question-{size}.png`, `results-{size}.png`, `question-360-viewport.png`, `results.txt`, `source-parity.txt`, and `example-field-report.pdf`.

## Review choices and limits

- Owner review: invitation placement, original 15–20 minute length, optional symbolic inputs, and detailed source result prose.
- Existing game species use current Birdsong illustrations; quiz-only species use restyled symbolic source portraits, not new collectible birds or species-accurate field-guide illustrations. A dedicated consistent 35-species illustration pass is future work.
- Browser-local answers are not accounts or cross-device sync; no automatic migration of private Site answers across domains. The existing app still uses browser-local game progress/recordings.
- Physical iPhone/Android testing and participant usability studies remain. Browser QA is not evidence of long-term retention or real-world learning.
- Next authorized launch must complete the retained website launch checklist. Branded production OG art, social metadata and live crawler/debugger checks have not been performed as part of this local quiz review; the production index is unchanged.
