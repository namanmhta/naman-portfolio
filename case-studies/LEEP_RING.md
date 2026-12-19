# Leep Ring · M06 implementation

**Route** `/work/leep-ring` · Ready for owner review after verification. Public release requires separate approval.

The case uses the shared editorial rail, static App Router rendering, the existing chapter index, and responsive image exhibits. The supplied dark composition opens the study and links to it from Featured Projects, and the closing links lead to Selected Work, Contact and HomePro. No project year is shown without verified dates.

## Narrative and evidence

| Section | What the case establishes |
|---|---|
| Overview and product | Naman was Product Designer for 2–3 months, working on the iOS and Android companion app with a developer, QA and a project manager. The ring artwork provides product context. |
| Challenge and discovery | The live-app and Figma audit found a hierarchy dominated by headline scores. Measurements already existed. Mobbin, client review and informal feedback guided priorities for context and findability. |
| Home | The original led with scores. The exploration tried imagery and a countdown. The final export shows a 7 hr 23 min sleep-duration ring and the previous night’s highlights. The owner’s handoff describes a shipped three-stat summary separately. The supplied export’s exact release status is unverified. |
| Vitals | The first dedicated overview groups charts through tabs and gives the headline heart-rate reading a clear starting point. The owner cleared the supplied overview and scroll screens, including incidental launcher cards. The selected crops omit those launchers. Dedicated live heart-rate and oxygen measurement flows remain private. |
| Sleep and Activity | Sleep pairs duration with a usual range and rest check-in, and the routines section shows design explorations. Activity reuses the overview pattern for active time, steps, goals and heart-rate zones. Feature-level release status for the sleep window and other prototype controls is unverified. |
| Outcomes and reflection | Naman reported three redesigns and a new overview launched, plus client satisfaction. Two paraphrased App Store reviews describe scrolling and findability issues, including a temperature-conversion concern. The review dates and app versions are unverified. The reviews do not establish chronology, attribution or measured impact. Post-launch analytics were unavailable. |

All shown app readings and names are illustrative data in owner-cleared presentations. The case makes no claims of clinical accuracy, measured improvements or hardware design ownership. The optional product website is omitted because the Cloud proxy denied the connection. No store destination was supplied for verification.

## Asset register

The source column uses exact paths from the attached archive. Crop coordinates are `left, top, width, height` in source pixels. Dimensions are the resulting WebPs. Deliveries live under `public/media/leep-ring/`, except the fingerprinted hero and cover imports in `src/assets/`. Full frames use the repository’s Sharp settings. Crops use Sharp extraction at the listed box, then WebP quality 92, alpha quality 100, effort 6 and smart subsampling. The hero and cover use quality 90 and the product illustration uses quality 89.

| Source PNG | WebP | Frame | Dimensions | PNG bytes | WebP bytes |
|---|---|---|---|---:|---:|
| `hero 1.png` | `leep-hero.webp` | Full | 2560 × 1440 | 1,665,088 | 106,060 |
| `hero 2.png` | `leep-cover.webp` (former cover) | Full | 2560 × 1440 | 1,627,633 | 122,612 |
| `leep-ring-product.png` | `product.webp` | Full | 1920 × 949 | 682,945 | 117,860 |
| `home/ex home.png` | `home-before.webp` | Full | 750 × 1790 | 791,795 | 81,328 |
| `home/ex home.png` | `home-score-detail.webp` | 0, 210, 750, 1434 | 750 × 1434 | 791,795 | 66,904 |
| `home/home iteration.png` | `home-exploration.webp` | Full | 804 × 1790 | 1,132,555 | 116,668 |
| `home/home final.png` | `home-refined.webp` | Full | 804 × 1782 | 490,151 | 92,788 |
| `vitals/Vitals.png` | `vitals-overview.webp` | 0, 0, 804, 1256 | 804 × 1256 | 858,186 | 54,930 |
| `vitals/Vitals scroll.png` | `vitals-heart-rate.webp` | 0, 254, 804, 1116 | 804 × 1116 | 824,322 | 40,736 |
| `vitals/Vitals scroll 2.png` | `vitals-other-metrics.webp` | 0, 268, 804, 1114 | 804 × 1114 | 794,907 | 48,244 |
| `sleep/Dashboard.png` | `sleep-overview.webp` | Full | 804 × 2252 | 758,314 | 114,104 |
| `sleep/Restorative sleep.png` | `sleep-restorative.webp` | 0, 0, 804, 1216 | 804 × 1216 | 560,568 | 50,800 |
| `sleep/how rested you feel 1.png` | `sleep-rest-trends.webp` | 28, 1156, 748, 824 | 748 × 824 | 603,278 | 24,278 |
| `sleep/steady night.png` | `sleep-steady-nights.webp` | Full | 804 × 2122 | 379,890 | 96,344 |
| `sleep/sleep window 2.png` | `sleep-window.webp` | Full | 804 × 1926 | 1,116,017 | 64,644 |
| `activity/activity.png` | `activity-overview.webp` | 0, 0, 804, 1392 | 804 × 1392 | 604,607 | 57,040 |
| `activity/movement.png` | `activity-movement.webp` | Full | 804 × 1922 | 486,826 | 86,182 |
| `activity/hr zone.png` | `activity-heart-rate-zones.webp` | Full | 804 × 1924 | 521,081 | 139,866 |

The full archive contains 27 PNGs totalling **19,189,166 bytes** uncompressed. The 17 unique selected PNGs total **13,898,163 bytes**. The 18 WebP deliveries total **1,481,388 bytes**, including a second crop of the original Home. Responsive variants are served through Next.js. The hero is the sole preloaded image on the case route.

The Vitals crops isolate the overview and chart summaries. The skin-temperature crop displays Celsius. The heart-rate crop displays beats per minute, with Heart Rate Variability and Oxygen Saturation visible as inactive tabs where applicable. The restorative crop stops above the ambiguous time labels, and the rest-trend crop isolates the chart from the briefing copy’s conflicting score. Crops preserve the original pixels and add no replacement readings.

## Sources kept out of the delivery

- `review before.png` and `review after.png` inform the HTML paraphrases. Review images and identifiers stay private.
- `sleep/how rested you feel 2.png`, `sleep/how rested you feel 3.png`, `sleep/naps.png`, `sleep/resting hr.png`, `sleep/sleep debt.png` and `sleep/sleep window 1.png` are omitted to keep the Sleep story focused. The debt export also has conflicting sample durations.
- `activity/active time.png` and `activity/Distance.png` are omitted. The chosen Activity overview already shows progress toward a goal, and the Movement and HR Zones figures explain the distinct detail views.
- The raw archive, source PNGs, private prototypes, Figma locations and research handoff are excluded from the repository.
