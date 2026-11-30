# Labelling Workbench

A browser-based practice tool for writing and checking drug labels. Write prescribing information in PLR format, a Medication Guide, patient information, instructions for use and carton and container labels for fictional products. Then:

- run **128 rule checks** across eight markets, each naming its regulation or guidance and saying where the app simplifies;
- compare a generic label with its **reference listed drug** and complete a **section viii carve-out**, write a **biosimilar** label against its reference product, and compare an **EU generic SmPC** with its reference (Article 11 carve-out);
- convert an **older-format label to PLR**, block by block;
- **proof** a carton or container mock-up against the approved text;
- take a label through **author, reviewer and approver** sign-off with an append-only audit trail;
- export a watermarked **label PDF**, an **annotated label**, a **check report**, a **comparison report** and a **practice SPL-style XML** file;
- keep the labels in line with the **company core data sheet (CCDS)**: map every core statement, keep a **deviation register** with justifications, and see the **impact** of a new CCDS version; set the **Investigator's Brochure**'s adverse reaction tables (an IB file from the [Protocol Builder](https://github.com/randomthingsonlineatsk-cloud/protocol-builder)) against the CCDS: listed, worded differently, only in a warning or missing, plus CCDS reactions the IB does not support, and add the missing ones to a draft;
- run **labelling change requests** with a deadline per market, the **505(o)(4) clock** (supplement or rebuttal), and an **implementation tracker** (approval, first shipment, old stock out);
- work through scripted **agency comment rounds** with a response table until the labelling is agreed;
- write a one-page **Patient Medication Information** sheet to the proposed rule (a Watch item);
- send labels to the **eCTD Dossier Builder** (a Module 1.14 labelling package), a change to the **Variations Classifier** (and its rollout back), and the **CCSI** to pharmacovigilance;
- run a **class**: set drills with due dates, collect and re-score submissions (classroom server shared with the other two apps);
- write **EU product information** to the QRD template (SmPC, package leaflet, outer carton, blister) with checks for headings, the black triangle, section 4.8, excipients, Braille and the safety features;
- run a simulated **user test** of a leaflet (the 16-of-20 rule), review a **translation** against a term base with a member state's linguistic comments, implement **PRAC** safety wording, and see a simplified **ePI** view;
- write an **Indian package insert** in the CDSCO format and the **carton and strip**, with checks for the Rule 96 particulars, the Rule 97 **red-box caution** and Rx/NRx/XRx symbol, the proper name two sizes larger than the brand, the **MRP** "inclusive of all taxes" and the **Schedule H2 QR code**, then implement a CDSCO directive;
- write adverse-reaction tables that check their own rates and figure placeholders with alt text, use the app **offline** once loaded, and move around with **keyboard shortcuts** (press `?`);
- work in **five more formats**: the Canadian **product monograph**, Patient Medication Information and bilingual label, the Swiss **Fachinformation** and patient information, the Japanese **package insert** (2019 format), the Australian **PI and CMI**, and the **WHO PQ SmPC**, then take one safety signal to four markets at once.

Third app in a series with the [eCTD Dossier Builder](https://github.com/randomthingsonlineatsk-cloud/ectd-dossier-builder) and the [Variations Classifier](https://github.com/randomthingsonlineatsk-cloud/variations-classifier), using the same fictional products.

Live site: https://randomthingsonlineatsk-cloud.github.io/labelling-workbench/

**Training only.** Every product, company and person is fictional. Real regulation and guidance names are used so the practice is realistic; nothing here imitates an agency form or an approved label, exports carry a "Training use only" watermark, the XML is not validated SPL, and results are not regulatory advice.

## What is in this release (Phases 1 to 5)

**US pack 1.1.0, dated 2026-10-17.** Document kinds: PLR prescribing information, older-format prescribing information, Medication Guide, Patient Information (PPI), Instructions for Use, carton and container. Built from:

| Source | Used for |
|---|---|
| 21 CFR 201.56, 201.57 | PLR format: Highlights, contents, the 17 FPI sections, Boxed Warning, Recent Major Changes, PLLR (8.1 to 8.3) |
| 21 CFR 201.80 | Older-format labelling and the conversion exercise |
| 21 CFR 208 | Medication Guide headings and content |
| 21 CFR 201.1, 201.10, 201.17, 201.18, 201.25, 201.51, 201.100, 207.33 | Carton and container particulars, established-name prominence, net quantity, Rx only, barcode, NDC format |
| 21 CFR 314.94(a)(8), 314.127(a)(7); FD&C Act 505(j)(2)(A)(viii) | Generic labelling: same as the RLD, permitted differences, carve-outs |
| FDA guidance: Safety Considerations for Container Labels and Carton Labeling Design (May 2022) and the ISMP error-prone abbreviation list | Medication-error checks |
| FDA PLR, patient labelling, SPL and biosimilar labelling resources | Section guidance, patient labelling, practice XML |
| FDA proposed rule on Patient Medication Information (May 2023); Federal Register 2026-13346 | Watch item: taught, never required |

**Watch items** (taught in lessons, never flagged as errors): the one-page Patient Medication Information rule (still proposed), the 12-digit NDC, and biosimilar interchangeability statements.

**Samples:** a clean Ostrevia label set; the same set with about 25 planted errors; a Talmisartan generic to compare with its reference (Corvenza) and carve out; a Nelvaprox older-format label to convert; Brezovent patient labelling.

**Samples added in 1.1.0:** Selvanta, a biosimilar to Arventa, with the biosimilarity statement and footnote to add and the reference's name to remove.

**Learning:** 11 lessons, an 89-question quiz bank, 8 drills (including the capstone: a safety signal taken through to approved labels), a glossary, a progress page and a certificate with a verification code.

**Core module 1.1.0, dated 2026-10-17.** The company core data sheet and change management, built from:

| Source | Used for |
|---|---|
| CIOMS Working Groups III and V, Core Clinical-Safety Information | CCDS and CCSI, mapping, deviations |
| ICH E2C(R2) | CCSI as reference safety information (listed and unlisted) |
| FDA guidance: Safety Labeling Changes, Implementation of Section 505(o)(4) (July 2013) | The 30-day response, discussions and orders |
| 21 CFR 314.70(c)(6)(iii) | CBE-0 for strengthening safety labelling |
| FDA eCTD Module 1 headings (1.14 Labeling) | Placement in the labelling package |
| FDA proposed rule on Patient Medication Information (2023) | The PMI template and checks (Watch) |

Company targets (30 days to submit a safety change, 90 for others, first shipment 90 days and old stock out 180 days after approval) are training defaults, the same as the Variations Classifier's, and the app says so wherever it shows them.

**Core samples:** Ostrevia mapped against CCDS 3.0 (with two deliberate gaps), Ostrevia rolling out CCDS 4.0 (hepatitis B reactivation), Ostrevia responding to a 505(o)(4) notification (hypersensitivity, with six scripted agency comments and a promotional sentence to remove), and a blank PMI to write.

**Core learning:** 5 lessons (12 to 15, and 37: from the IB to the CCDS), 40 quiz questions, 5 drills (1.1.0 adds mapping the EU SmPC and leaflet to the CCDS) (the capstone rolls a CCDS change out to every market) and a separate core certificate.

**EU pack 1.1.0, dated 2026-10-17.** Document kinds: SmPC (Annex I), Annex II, package leaflet (Annex IIIB), outer carton, blister and small immediate packaging (Annex IIIA), for a centrally authorised product. Built from:

| Source | Used for |
|---|---|
| EMA QRD template v10.4 (February 2024) and annotated template | Headings, order, standard statements |
| SmPC guideline Rev. 2 (2009) | Section 4.8 frequency convention and content |
| Annex to the excipients guideline, Rev. 2 (2019, updated 2022) | Excipient statements in the SmPC, leaflet and carton |
| Readability guideline Rev. 1 (2009) and a national agency summary | User testing and the 16-of-20 standard |
| Regulation 1235/2010 and Implementing Regulation 198/2013 | Additional monitoring and the black triangle |
| Directive 2001/83/EC Articles 54 to 59, 56a, 57, 62 | Labelling particulars, Braille, blue box, no promotion |
| Delegated Regulation (EU) 2016/161 | Unique identifier and anti-tampering device |
| EMA linguistic review process; PRAC signal recommendations; PSUSA variation instructions | Translation review; PRAC and PSUSA triggers (C.3.a/b/c) |
| EMA ePI page (September 2026) | Watch item: the simplified ePI view |

**EU Watch items:** QRD version 11 and the key information section (consulted on in 2025), and ePI under the new EU legislation.

**EU samples:** Ostrevia's clean product information; the same set with about 20 planted errors; a jargon-heavy leaflet to user test; a French translation with three errors and linguistic review comments; a lactose reformulation (excipients); the capstone, a PRAC signal recommendation on DRESS with a 60-day deadline; and, in 1.1.0, an Annex II with planted errors, a 5 mL vial label with the minimum particulars, and a generic SmPC (Talmisartan Ashvale) compared with its reference with an indication left out under Article 11.

**EU learning:** 9 lessons (16 to 24), 73 quiz questions, 9 drills and an EU certificate.

**India pack 1.0.1, dated 2026-10-11 (change log 2026-10-17).** Document kinds: package insert (prescribing information), carton, and strip or container label, for a Schedule H new drug made under a manufacturing licence. Built from:

| Source | Used for |
|---|---|
| Drugs Rules, 1945, Rule 96 | Label particulars and their prefixes (B. No., Mfg. Lic. No., Mfg. Date, Exp. Date) |
| Drugs and Cosmetics (Fifth Amendment) Rules, 2018 (Rule 97) | Schedule G, H, H1 and X cautions in a red box; Rx, NRx and XRx symbols |
| Amendment in force 1 April 2019 | Proper name at least two font sizes larger than the brand name |
| Drugs (Eighth Amendment) Rules, 2022 (Schedule H2) | QR code with eight data elements on the top 300 brands |
| New Drugs and Clinical Trials Rules, 2019, and the package insert format of CDSCO-approved prescribing information | Insert headings 1 to 12, the RMP statement, permission number with date |
| Drugs (Prices Control) Order, 2013 | MRP inclusive of all taxes on the smallest retail pack |
| Schedule J | No claims to prevent or cure the listed diseases |

Where a check follows common practice rather than a rule text (the insert heading set, the RMP statement), its rule card says so.

**India Watch items:** Schedule H2 extended to vaccines, anti-cancer and NDPS drugs (2027) and antimicrobials (2028); excipient details in QR codes (amendment announced). Neither is checked as an error.

**India samples:** Ostrevia's clean insert, carton and strip; the same set with 14 planted errors (the pre-2018 schedule wording, a missing Rx, a brand name larger than the proper name, Rule 96 prefixes, the MRP wording, the permission date and more); and the capstone, a fictional CDSCO directive: tuberculosis screening wording, Schedule H2 inclusion and a revised ceiling price, within 30 days.

**India learning:** 5 lessons (25 to 29), 40 quiz questions, 3 drills and an India certificate.

**More-markets packs 1.0.1, dated 2026-10-17.** Five small region packs that share one learning module:

| Region | Document kinds | Signature checks | Built from |
|---|---|---|---|
| Canada | Product monograph (Part I and II), Patient Medication Information, outer label (and the PMI as a separate document) | Master template headings (numbers never shift), title page with Pr and the date of authorization, Serious Warnings and Precautions box with cross-references (and its plain-language version), Recent Major Label Changes kept 24 months, the PMI overdose and reporting statements, Pr symbol, eight-digit DIN, proper name at least half the brand size, English and French, plain language labelling contact | PM master template (2020, modified 2025); Food and Drug Regulations C.01.004, C.01.004.01, C.01.005, A.01.015 |
| Switzerland | Fachinformation, Patienteninformation | AMZV Annex 4 and 5.1 headings (German), black triangle (Art. 14a), ElViS reporting text, authorisation number "(Swissmedic)", dispensing category, date of the information | AMZV; Swissmedic black triangle and Wegleitung Arzneimittelinformation |
| Japan | Package insert (English practice text) | Header items A to G, sections 1 to 26 with numbers kept when a section is left out, boxed Warnings, reasons for contraindications | PSEHB Notification No. 0608-1 (2017, applied from April 2019); PMDA electronic inserts (August 2021) |
| Australia | Product Information, Consumer Medicine Information | PI form headings 1 to 10 and title line, black triangle statements, 4.8 reporting address, Poisons Information Centre 13 11 26, schedule in section 7, CMI template and summary page, CMI standard statements | PI form (s. 7D); CMI template (Schedule 12); black triangle scheme |
| WHO PQ | SmPC (WHOPAR Part 4) | Headings 1 to 10 with Supplier, WHO reference number, date of prequalification and revision; scope statement; MedDRA frequency terms | WHOPAR structure and Part 4 section guidance; published WHOPARs |

**More-markets Watch items:** ElViS 2.0 replacing Swissmedic's ElViS (planned for 21 December 2026) and structured Japanese electronic package inserts (ePI-JP).

**More-markets samples:** a clean and an error set for each region (Ostrevia in Canada, Switzerland, Japan and Australia; Malvaren, a fictional antimalarial, for WHO PQ), and the capstone: an interstitial lung disease signal (CCDS 4.1) taken into the Canadian monograph, the Fachinformation, the Japanese insert and the Australian PI and CMI, with four submissions tracked within 60 days.

**More-markets learning:** 6 lessons (30 to 35), 48 quiz questions, 7 drills and a more-markets certificate.

**United Kingdom pack (MHRA).** The SmPC, the patient information leaflet and the outer carton for a UK-wide marketing authorisation (Windsor Framework, from 1 January 2025): the same headings as the EU documents, with UK wording where it differs. Ten rule cards check the UK black triangle statements, Yellow Card reporting in SmPC 4.8 and leaflet section 4 (not Appendix V), the PL number (with a warning for PLGB and PLNI numbers from before 2025), a holder established in the UK, no EU-only references, "UK Only" on the pack (at least 7 point, no stickers after 30 June 2025), the legal category (POM, P, GSL) and no EU safety-features claims. A clean and an error sample (11 planted errors), lesson 35, eight quiz questions and a drill. UK SmPCs and leaflets map to the core data sheet with the EU targets, and the UK is a market for labelling changes, as in the Variations Classifier's UK pack. Sources: MHRA Windsor Framework labelling guidance and explainer, the Black Triangle Scheme, the Yellow Card guidance and the Human Medicines Regulations 2012.

**China pack (NMPA).** The package insert (说明书) of a chemical drug or therapeutic biological product in the general format CDE published in 2022, and the outer label under the Provisions for Drug Package Inserts and Labels (SFDA Order No. 24, 2006). Eleven rule cards check the item headings in 【】 and their order, required items (pregnancy, children, elderly, interactions and overdose explain a lack of data rather than being left out), the approval and revision dates, the title and the reading line "请仔细阅读说明书并在医师或药师指导下使用", the boxed warning statement, the four names in 【药品名称】, the shelf life in months, the 国药准字 approval number (HJ, SJ or ZJ for imported drugs), the holder, manufacturer and, for an imported drug, the domestic contact the 2026 Implementing Regulations require (Article 25), the label expiry date format (Article 23) and the common and trade name display (Articles 25 and 26). The practice text is an English rendering under the Chinese headings. A clean and an error sample (11 planted errors), lesson 36, eight quiz questions and a drill. Sources: Order No. 24, the CDE general format (2022), the 2006 detailed rules and the Implementing Regulations of the Drug Administration Law (State Council Order No. 828, in force 15 May 2026).

**Label drift monitor.** For one product, a heatmap of how far each market's label has drifted from the core data sheet: the CCDS version each market is mapped to, every statement of the current CCDS (aligned, a justified deviation, or missing), the labelling changes still open, how old they are and which safety changes are past their target, with one harmonisation score per market (the formula and weights are shown, as training defaults) and a list of gaps to close, worst first, downloadable as CSV. It runs on a practice portfolio (Ostrevia in eight markets after CCDS 4.0) or on the user's own projects.

**FDA Patient Medication Information (Watch).** Corrected: the 1 July 2026 Federal Register notice (2026-13346) is a paperwork notice for the existing Medication Guide information collection, not a final rule; the PMI rule is still proposed (checked 9 November 2026).

**Classroom:** the shared classroom server in the eCTD Dossier Builder repository serves this app under `/lw/v1` (`lw_` tables). Assignments are drills; students send the drill project, the instructor re-scores it in their own browser and comments. Email reminders use the same setup as the other apps.

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Engine and US pack: editor, checks, comparison and carve-outs, conversion, proof check, review and audit, exports, lessons, quiz, drills, certificate | Done |
| 2 | Company core data sheet, mapping and deviations, change requests and the 505(o)(4) path, implementation tracking, agency comment rounds, Module 1 labelling package for the eCTD Dossier Builder, exchange with the Variations Classifier, CCSI file, classroom on the shared Worker (/lw/v1), PMI one-page drill | Done |
| 3 | EU pack: QRD templates, 4.8 frequencies, excipients, black triangle, blue box, Braille, safety features, user-testing simulator, translations and linguistic review, PRAC and PSUSA triggers, ePI view | Done |
| 4 | India pack: package insert, carton and strip, Rules 96 and 97, schedule red boxes and symbols, proper-name size, Schedule H2 QR codes, MRP, CDSCO directive capstone | Done |
| 5 | Canada (product monograph, PMI, label), Switzerland (Fachinformation, patient information), Japan (package insert), Australia (PI, CMI), WHO PQ (SmPC) packs; four-market capstone | Done |
| 6 | United Kingdom pack (Windsor Framework), Label drift monitor, PMI watch item corrected | Done |
| 7 | China pack (NMPA): package insert and outer label | Done |
| Completion pass | The spec items still open after Phase 5: adverse-reaction table and figure blocks; offline use and keyboard shortcuts; a change log and "About this pack" per pack, and a notice on projects whose rules changed since they were made; EU Annex II and small immediate packaging; biosimilar labelling (US) and the EU generic comparison; EU documents mapped to the CCDS; Module 1 labelling packages for the EU, India, Canada, Switzerland and Japan; change requests started from a pharmacovigilance signal file; links from a classification to its lesson; at least 8 quiz questions per lesson; a test for every rule card | Done |

## How it works

- `src/packs/<region>/`: a content pack (`us`, `eu`, `in`, `ca`, `ch`, `jp`, `au`, `who`, `intl` for their shared module, and `core` for the CCDS and change-management module). All are merged at load; document kinds, rule ids and lesson ids are distinct, and each project names its region. `pack.json` holds the version, date, sources and Watch items; `templates.json` the document kinds; `rules.json` the rule cards; `vocab.json` controlled terms; `samples.json`, `lessons.json`, `quiz.json`, `drills.json` and `glossary.json` the practice content.
- `tools/packs/`: the Python generators that write each pack (`npm run pack`), so every rule and sample can be reviewed and rebuilt.
- `src/engine/`: checks, comparison and diff, conversion, drills, practice SPL, PDFs, storage and project files; `ccds.js` (mapping, deviations, impact), `changes.js` (change requests, 505(o)(4), tracker, the classifier exchange), `agency.js` (comment rounds), `handoff.js` (labelling package, CCSI file, eCTD project files), `classroom.js`, and for the EU `checks-eu.js` (QRD, excipients, labelling, translation review), `usertest.js` (the simulator) and `epi.js`, for India `checks-in.js` (insert format, Rule 96 and 97, MRP, Schedule H2), and for the other markets `checks-intl.js`. No UI code.
- `src/screens/`: the app. Labels open in tabs: Edit, Preview, Checks, Review, Versions, Core data sheet, Changes, Export, plus Compare, Convert, Proof, Agency comments, User test and Translation review where they apply.

### Files exchanged with the other apps

| File | Kind | From → to |
|---|---|---|
| Labelling package | `labelling-workbench/labelling-package` | This app → eCTD Dossier Builder (Sequences: "Import labelling package") |
| CCDS change | `labelling-workbench/ccds-change` | This app → Variations Classifier (Labelling rollout: "Import a change from the Labelling Workbench") |
| Rollout | `variations-classifier/ccds-rollout` | Variations Classifier → this app (Changes: "Import rollout file") |
| CCSI | `labelling-workbench/ccsi` | This app → a pharmacovigilance app (reference safety information) |
| eCTD project | `ectd-dossier-builder/project` | eCTD Dossier Builder → this app (Projects: "From an eCTD project file"; US, EU, India, Canada, Switzerland and Japan projects) |
| Labelling signal | `pv-app/labelling-signal` | A pharmacovigilance app → this app (Changes: "Fill from a signal file") |

The labelling package goes to the Module 1 node of the project's region: 1.14 (US), 1.3.1 (EU, one combined product information document), 1.3 (India), 1.3.1 and 1.3.2 (Canada and Switzerland) and 1.8 (Japan). Australia and WHO PQ have no package. Every format is described in [docs/handoff-formats.md](docs/handoff-formats.md).
- Work is saved in the browser (IndexedDB). Every record carries `userId` and `classId`, so classroom mode can be switched on without a migration. A project downloads and imports as one JSON file with its pack versions, a stamp of the rules it was checked against, and a checksum; opening it after a pack update lists the rules that were added, changed or removed.
- After the first visit a service worker keeps the app's files, so it opens and works without a network connection (the classroom still needs one).

## Run it locally

```
npm install
npm test
npm run dev
```

`npm run build` writes the static site to `dist/`; it uses relative paths, so it works from any GitHub Pages path.

## Accessibility

Every control works from the keyboard, form fields have labels, check results are listed as text (colour is never the only signal), there is a light, dark and system theme, and every screen works at 360 px width.

## Licence

Apache License 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Built by Khan Gulrez Shagufa Fazal Ahmed.
