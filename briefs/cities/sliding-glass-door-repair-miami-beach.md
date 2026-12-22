# Brief: `/sliding-glass-door-repair-miami-beach`

- **Primary keyword:** sliding glass door repair Miami Beach
- **Check date for every source:** 2026-12-22
- **Page:** `content/pages/sliding-glass-door-repair-miami-beach.mdx` (about 880 words incl. checklist figure). Meta: `sliding-glass-door-repair-miami-beach.meta.json`.

## 1. Search intent

A Miami Beach condo owner, often on a high floor facing the ocean, whose balcony slider let water in during a storm, whistles in the wind, or won't open after the unit sat empty for the season. Two questions: "is my door broken or did the storm just beat it?" and "what do I need to do before and after I'm away?". A smaller group owns in a historic district and wants to know what review a door change triggers.

## 2. SERP note

Search "sliding glass door repair Miami Beach" (2026-12-22): HomeAdvisor and Angi lead-gen pages (Angi cost average), a Thumbtack listing, HomeGuide, a competitor location page with generic same-day and flat-rate claims, and a spun page hosted on a storage bucket. Nothing explains why high-floor sliders leak in wind (back dam vs. wind pressure), nothing on seasonal units, nothing on Miami Beach's historic district review. We add those, sourced, with an honest "a repair can't make a sill taller".

## 3. Unique angle

Miami Beach is a barrier island where almost half the homes are in 50+ unit buildings and one in five is kept for seasonal use, so the page explains why oceanfront high-floor sliders take water over the sill (and which parts a repair can actually fix), how to close up and reopen a seasonal unit's door, and what the city's historic district review means for repair vs. a new door.

Kept distinct from: Miami (condo association rules, salt on the balcony track, milestone inspections), Hollywood (sill-first diagnosis on old houses, FEMA Ian finding), Fort Lauderdale (king tides), Pompano Beach (barrier island salt, screens).

## 4. Facts and sources

| # | Fact | Source | Status |
|---|---|---|---|
| 1 | "Miami Beach is one of the most urbanized barrier islands in the United States." | https://www.miamibeachfl.gov/city-hall/environmental-resources/ | Verified |
| 2 | Housing units in 50+ unit structures: 30,765 of 63,243 = 48.6% ("almost half"); 20+ units 65.4%; 1-unit detached 8.8% | ACS 2020-2024 5-year, B25024, Miami Beach city (16000US1245025), read via Census Reporter API: https://api.censusreporter.org/1.0/data/show/latest?table_ids=B25024&geo_ids=16000US1245025 ; table: https://data.census.gov/table/ACSDT5Y2024.B25024?g=160XX00US1245025 | Verified |
| 3 | Vacant "for seasonal, recreational, or occasional use": 13,380 of 63,243 units = 21.2% ("about one home in five") | ACS 2020-2024 5-year, B25004 (same route) | Verified |
| 4 | Median year built 1969; occupied units 41,600, owner-occupied 17,002 | ACS 2020-2024 5-year, B25035, B25003 | Verified (brief only, not on page) |
| 5 | "The City has 14 local historic districts"; all buildings in a district, contributing or not, are reviewed under the Certificate of Appropriateness criteria; a COA can be issued by the HPB or Planning staff; "repairs, window and storefront replacement, awnings ..." may be approved by staff if the scope satisfies the COA criteria. Doors are not named. | https://miamibeachfl.gov/?p=268702 (Planning FAQs) | Verified. Page tells readers to ask planning about a new door |
| 6 | Sliding doors rely on a back dam at the rear of the sill and are more susceptible to leakage in severe wind than out-swinging products; one inch of back dam height resists about 5.2 psf; industry default water resistance is a fraction of structural design pressure, typically 15% to 20%; design pressure depends on exposure category and building height | SGH topic brief "Wind-Driven Fenestration Leakage": https://sgh.com/wp-content/uploads/2023/11/Topic-Brief-–-Wind-Driven-Fenestration-Leakage-1.pdf (PDF text extracted) | Verified (consultant source; page states it without naming) |
| 7 | TAS 202 tests water penetration at 15% of positive design pressure; FEMA Ian MAT: some SGDs lacked adequate sill risers; typical 15% DP protocols underestimate what a slider faces in real hurricanes | Florida Building Commission research report (FIU/UF), "Reviewing the Standards for WDR Intrusion through Tracks of Sliding Glass Door Systems during Hurricanes", rev. Nov 6, 2024: https://floridabuilding.org/fbc/commission/FBC_1124/HRAC/Final_Report_Draft_edits_OMN_11-6-2024.pdf | Verified (supports "often 15%") |
| 8 | HVHZ = Broward and Miami-Dade; new door needs permit and HVHZ product approval | Reused: `briefs/sliding-glass-door-replacement.md` items 3, 5, 12-17 | Verified per that brief |
| 9 | Product approvals list water test pressure alongside design pressure (supports "ask what water rating the new door carries") | Example Florida product approval installation doc: https://www.floridabuilding.org/upload/PR_Instl_Docs/FL16755_R19_II_SGD8100-SM-HVHZ - REV 0.pdf (search snippet: "water test pressure of 15% of the (+) DP unless noted otherwise") | PARTIAL (snippet only); page wording kept general |
| 10 | Sill height vs. max design pressure table (1-3/4 in ≈ +45 psf, 3 in ≈ +80 psf, 4-1/4 in ≈ +125 psf) | same product approval (search snippet) | UNVERIFIED (product-specific, snippet only), not on page |
| 11 | Visitor counts (6 million vs. 28 million on different city pages) | city pages | Conflicting, not used |

## 5. Business experience used

- Joseph, answer 2: homes near the ocean need more frequent maintenance; salt, humidity, sand (paraphrased, attributed).
- Joseph, answer 6: the biggest DIY mistake is forcing a sliding door (paraphrased, attributed).
- Joseph, answer 5: replacement line (badly damaged frame, compromised glass, corrosion across several parts).
- Site practice: repair before replace; honest about limits ("no repair makes a sill taller").
Nothing invented: no Miami Beach jobs, buildings, neighborhoods, prices or response times.

## 6. Infographic

Checklist figure (different type from the city tables): two short lists, "Before you leave for the season" and "When you get back", inside `figure` with a `figcaption` stating the takeaway (most of what goes wrong while the unit sits empty starts in the track).

## 7. FAQ (meta.json, 5)

1. My high-floor Miami Beach slider leaked during a storm. Is it broken?
2. How should I leave my slider when I close up a Miami Beach unit for the summer?
3. Does fixing a sliding door in a Miami Beach historic district need city approval?
4. My slider won't open after months away. What should I do?
5. Why does my Miami Beach balcony door whistle when the wind picks up?

Checked against `content/faq-registry.json`: avoids "Why does water come in under my sliding glass door when it rains?", "Why does my Hollywood slider leak only when rain blows sideways?", "Does a house in a Hollywood historic district need approval...", the West Palm Beach COA questions, and the hurricane-season checklist question, by framing around high floors, seasonal units and Miami Beach's staff-level review.

## 8. Internal links

Out (body): `/sliding-door-track-repair` (damaged rail after forcing), `/sliding-glass-door-repair-north-miami` (contrast: older houses across the bay with shutters), `/sliding-glass-door-repair-homestead` (contrast: younger city of mostly houses, far from the beaches; median year built 2002 per ACS 2024 1-year B25035, brief only).
In (suggested): North Miami page (done), Miami page, Pompano Beach page (barrier island), `/sliding-door-track-repair`.
