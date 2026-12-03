# Avian Big Three v3 import

Source: Birdsong • Avian Big Three v3, https://birdsong-avian-big-three-v3.jessieh2e.chatgpt.site/

Retrieved 3 December 2026 from owned Site appgprj_6b0606acc8388191a8b20a56b41a1ae0 at commit b71838201eb82fcfb00d07aa4336c7064e215992. The original private Site and its access policy were not changed.

`src/avian/questions.json`, `birds.json`, `ecology.json`, `scoring.mjs`, and `symbolic.mjs` preserve the original 46 prompts, answer signals, 35 species, four profile vectors, weights, optional symbolic inputs, daily-rhythm context exclusion, and tie behavior. `report-v3.mjs` retains the original readings and evidence with Birdsong artwork slots replacing its original card portrait call. Other species use the original quiz's stylized symbolic portraits with Birdsong colors; they do not become game species or unlock rewards.

The original v3 itself is a functioning reconstruction, not an import of the unavailable original Gemini matrix. Profile weights are provisional design choices, not validated personality measurements. Natural-history source links remain separate from symbolic interpretations.

The React shell adds explicit answer selection and next/back navigation, pause/resume, a separate local save key (`birdsong-avian-big-three-v3`), optional profile, a compact browsable report, review/retake, and print. Retaking affects only the quiz. Existing game storage keys and progression rules are unchanged. Answers on the separate private Site cannot automatically transfer across origins.

Integration is available through the home invitation and Your Nest. The four existing homepage destinations remain. Source secrets and authoring credentials are not included in the app.

Verification: data/scoring/symbolic files match source bytes. Three hundred seeded full assessments, including optional-profile cases, matched the source engine exactly (complete rankings, contributions and margins). Local regression tests cover complete/invalid saves, contrasting results, daily-rhythm neutrality and symbolic weights.
