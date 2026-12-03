# Birdsong: where we are and what comes next

Prepared 3 December 2026. This is a proposed sequence, not a committed delivery schedule. Estimates assume one developer working roughly 10–15 focused hours each week, one weekly owner review, and prompt access to test users/content decisions. External permissions and licensing can add time. Holiday availability will affect December dates; use weeks from approval as the reliable schedule.

## My recommendation

Position Birdsong as a friendly bird-learning game with a creative, personal world around it. Keep the central repeatable activity clear: hear birds, identify them, celebrate learning, keep flying. Use the Avian Big Three as an optional invitation into that world. Do not make identity quiz completion, music, companions, or outdoor identification a requirement for learning.

The strongest near-term move is a small, observable beta with the existing experience. We already have enough activities to test whether people enjoy returning. More modes, currencies, or subscriptions would increase work before answering that question.

## What exists now

| Area | Current implementation | Practical limit |
| --- | --- | --- |
| Learning | Ten-question flights, illustrated choices, feedback and mnemonics, celebratory results, collection, recognition/mastery, missed-bird practice, sound-alikes, advanced listening | Progression works in code; enjoyment and actual learning need real-user evidence. |
| Recording variety | Eight additional credited song examples; additional song eligibility comes from six consecutive familiar-recording successes across three completed flights | Broader catalog, different environments and sound quality still need content curation. |
| Music | Nine approved chirps for eight birds; songs/phrases remain available; four-lane DJ defaults to 120 BPM and Woodland tap; named arrangements and phrase editing | There are no shared/cloud music libraries or audio-file exports for finished mixes. |
| Explore | In-browser recording and identification, automatic Find Birds after stop, nearby/field guide features, personal saved calls | Outdoor recognition is a noncommercial beta. Physical iPhone/Android capture and inference reliability need testing; this is not a claim of Merlin-equivalent accuracy. Live nearby results depend on the host eBird key. |
| Your Nest | Flock, Bird Bestie, care, small activities and original reflective oracle | Many activities exist; navigation and return value should be tested with newcomers. |
| Avian quiz, this update | Original v3's 46 prompts, 35 symbolic species, exact scoring, optional profile and full readings adapted into Birdsong; separate local answers; no game rewards | Local review build, not yet published. The 35 quiz species do not expand the 22-species game catalog. Personality profiles are designed symbols, not validated measurements. |
| Product infrastructure | Working React/Vite app and established Vercel deployment | No accounts, cross-device sync, checkout, entitlement service, or verified retention funnel. Browser data clearing can remove progress and personal recordings. |

Existing production before this review: https://birdsong-iota.vercel.app, main branch release 27762e6. The private quiz source remains separate and unchanged. Its answers cannot automatically transfer between origins.

## A practical twelve-week path

| When, from approval | Milestone | Concrete deliverable | Exit goal |
| --- | --- | --- | --- |
| Week 1 | Review and release the quiz integration | Owner approves wording, placement, all four result types, and treatment of symbolic inputs; test real phones; complete the studio launch checklist and social preview; publish only with release authorization | Original answers/scoring preserved, no game-progress side effects, and no blocking phone/navigation bugs. |
| Weeks 2–3 | Learn from a small beta | Invite 10–15 people across casual bird-curious users and newer birders; observe first use; send one follow-up a week later through an owner-approved process | At least 8 observed sessions; at least 6/8 can start and finish a flight without help. Record where quiz respondents stop. Aim for 5 of 10 follow-up participants to choose to return within a week; treat this as an exploratory target, not statistical proof. |
| Weeks 4–5 | Improve repeat play | Fix the three largest observed frictions; curate the next high-confusion bird pair and recording examples; make the next learning goal clear using current progression | Participants can explain why they would take another flight; repeat-play and confusion measures improve against the beta baseline. No arbitrary XP layer is needed to meet this goal. |
| Weeks 6–7 | Protect progress and harden mobile | Scope and deliver local progress export/import with format validation; make the save behavior legible; verify microphone, backgrounding, interruptions, and storage on real Safari/Chrome phones | Restore a representative progress backup without duplicates or lost ownership; document whether personal audio is included. Do not call a progress-only file a full recording backup. |
| Weeks 8–9 | Choose the next business experiment | Complete an asset/provider rights inventory; interview 5–10 interested users about a specific paid bird-learning pack or original print product; choose one offer | Clear rights path, a defined customer/use case, and a testable offer. Interest is evidence to investigate, not a revenue forecast. |
| Weeks 10–12 | Run one bounded commercial pilot, if gates pass | Either a rights-cleared learning-pack prototype or a small original-design merchandise preorder test; establish support/refund and fulfillment steps first | Actual purchase intent, delivery cost/time and support effort recorded. If rights or audience evidence are weak, use this period for learning improvements instead. |

Do not schedule accounts, subscriptions, marketplace sharing, broad content expansion, and merchandise production all at once. A secure account/sync/payment release is a separate project, roughly another 4–8 focused development weeks after its scope and provider choices are approved; migration, privacy, security, purchase recovery, and testing can extend that estimate.

## What to measure

Start with observations and voluntary feedback before adding analytics software. Suggested product events, if later approved, are flight start/completion, Keep Flying, return session, quiz start/completion and entry into learning after the quiz. Avoid sending raw quiz answers, birth details, audio, or outdoor location as routine analytics. Choose a retention definition before interpreting the numbers; browser-local storage cannot identify someone across devices.

The first questions are: Can a newcomer finish a flight? Do they understand the difference between welcoming a bird and recognizing its voice? Does anyone choose another round? Does the quiz introduce people who then enjoy the game? Does the DJ feel rewarding without an explanation? What brings them back after a week?

## Opportunities, in order

1. **A stronger learning product.** Regional/seasonal learning packs, more carefully chosen recordings and better sound-alike teaching fit the core product. Start with one clear audience and one small pack. Monetization depends on cleared content rights and a reliable purchase/restore system.
2. **Quiz-led discovery.** The Avian Big Three can offer a distinctive reason to visit and share. Next experiments could be a downloadable results card and optional routes to meet matching catalog birds. Do not imply a personality match proves a biological connection, or unlock collection birds just for taking it.
3. **Original Birdsong goods.** Stickers, art prints, journals or a user's four-bird card could use approved original artwork. Test demand before stocking inventory. New quiz-only species need consistent, approved artwork before selling species-specific designs. Never substitute a look-alike species illustration as an accurate depiction.
4. **Small-group learning.** Bird clubs, nature centers, educators and local events could pilot a guided listening activity and original print materials. Validate accessibility, age/privacy needs, content rights and organizer value before building administration dashboards.
5. **Membership later.** A membership needs recurring value—regularly maintained content, deeper learning or useful saved services—and reliable accounts/billing. It is not the first thing I would build while repeat use is unproven.
6. **A creator workbench.** Audio curation and illustration previews are useful internal tools. Improve them when they shorten content production. A public creator marketplace would introduce rights, moderation, storage and support work and should remain a future decision.

## Commercial and launch gates

- The current BirdNET 2.4 model is CC BY-NC-SA 4.0. Before a commercial release, confirm an appropriate license or replacement with the provider. A separate free feature or separate paid area does not by itself settle the licensing question. Official model documentation: https://birdnet-team.github.io/BirdNET-Analyzer/stable/models.html
- Open-Meteo's public free API is noncommercial; its commercial offering uses a licensed customer endpoint. Confirm the terms applicable to the geocoding service Birdsong uses. https://open-meteo.com/en/pricing
- Review each recording and derivative's actual license/attribution. Do not assume every recording has the same terms. CC BY-SA and public-domain assets have different conditions from noncommercial material. Keep approved source/license/edit metadata with the files and confirm any commercial packaging approach before launch.
- Complete `docs/website-launch-checklist.md` before the next launch: branded 1200 × 630 OG image, complete absolute production metadata, real-domain/crawler checks and a debugger check where accessible. The existing index currently has only basic title/favicon metadata; this launch work is outstanding and no production publication is claimed in this update.
- Physical-device testing, backup/recovery, clear privacy/save explanations and ongoing content QA matter more than more rewards right now.

## Decisions for our review

Approve the quiz's invitation on Home and its home in Your Nest; decide whether the full optional symbolic-profile form stays as shown; review the original result prose in Birdsong styling. Then choose a small beta date and participants. My preferred next development milestone is fixing beta friction and making progress recoverable, followed by one focused content pack—not a broad app rebuild.
