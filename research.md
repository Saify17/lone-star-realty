# Competitor Research — Real-Estate Listing Websites
**Project:** Multan Homes (fictional property agency, Multan, Pakistan) — Fiverr portfolio sample
**Date:** 2026-12-04
**Sites studied:** Zameen.com (Pakistan), Property Finder (UAE), Rightmove (UK), Zillow (USA)
**Purpose:** Patterns to copy as *ideas* for our own original design — NOT copying any one site's layout, branding or copy.

---

## 1. Zameen.com — Pakistan's No.1 portal (most relevant: same market, same units)

- **Buy / Rent toggle first.** Purpose (buy vs rent) is the first choice, before anything else — it changes the whole search.
- **Pakistani units everywhere.** Prices in PKR, area in **Marla / Kanal / sq ft** (3-Marla, 5-Marla, 10-Marla, 1-Kanal). A Multan buyer thinks in Marla/Kanal, not sq ft alone — show both.
- **Search by area/society.** Location search is by famous societies (DHA Multan, Bahria Town, Wapda Town, Gulgasht, Bosan Road…) with a "Popular Locations" strip that changes with the property type.
- **Property-type-first filters.** Homes / Plots / Commercial, then sub-types: Houses, Flats, Upper/Lower Portions, Farm Houses, Rooms, Penthouses. Plots get their own filters (corner plot, possession, on installment).
- **Smart filters:** price range, area, beds/baths, plus ready-made shortcuts ("house under PKR 15,000 rent", "new houses", "plots on installment").
- **Trust:** "Verified listings" badge is a headline feature; verified = documents checked.
- **Extras that keep people coming back:** Price Index (price trends by area), Home Loan Calculator (monthly installment), Plot Finder (society maps), New Projects section, property news.
- **Agent contact:** call / email / SMS straight from the listing; save favourites + search history.

## 2. Property Finder — UAE (best trust-badge system)

- **Verified badge = the product.** "Verified" listings (documents checked by a QC team) get prominent placement and ~4–6× more leads than unverified ones. Verification has an expiry (45 days rentals / 90 days sales) — trust is shown as *fresh*, not permanent.
- **SuperAgent badge.** Agents earn a monthly badge for: verified profile, 5+ active listings, quality score >85%, WhatsApp replies within 2 hours, response rate >80%, rating 4.0+. Badge is lost if standards slip — buyers learn to filter by it.
- **Listing quality score.** Every listing is scored (title length 30–47 chars, description 750–2,000 chars, **at least 10 real photos**, full location). Higher score = higher ranking. Lesson: completeness *is* the design.
- **Filters:** beds, baths, price, location, amenities (balcony, pool, gym, chiller-free…). Amenity chips are a first-class filter, not an afterthought.
- **Contact:** phone, SMS, WhatsApp, email — WhatsApp is the primary action, not a buried link.
- **Saved searches + alerts:** save criteria, get notified when a match appears. FOMO engine.

## 3. Rightmove — UK (best search UX)

- **Hero = one search panel over a big photo.** Dark panel, Buy / Rent / Sold tabs, one location box. Placeholder teaches the input: *"Bath, NW3, or Leeds station"* — town, postcode **or station**. For Multan: *"DHA, Gulgasht, or Bosan Road"*.
- **Draw-a-search on the map.** Buyers draw an irregular area on the map instead of picking a postcode. Commute-time search too.
- **Listing page anatomy:** big photo gallery first, then price + beds/baths/floor area at the top, description, floor plan, video/3D tour, location, agent contact. **"Book a viewing" / "Contact agent" button stays visible while scrolling** (sticky CTA).
- **Detail that builds confidence:** floorplans, transport links, nearby schools with ratings, price history, council tax band. Local context sells the *area*, not just the house.
- **Account hook, explained plainly:** sign-in prompt lists the benefit (saved properties, alerts, enquiries in one place) — not just "log in".
- **Saved properties + instant alerts** when a match appears; easy sharing with family (buying is a family decision).

## 4. Zillow — USA (best listing-page richness + map)

- **Map + list, side by side, synced.** Price-labelled pins on the map; listing cards on the left. Zooming the map updates the list in real time. Neither view alone is enough — the *coordination* is the feature.
- **Listing card = photo + price + beds/baths + sq ft.** One glance, one decision: keep scrolling or open it. Cards carry a one-line highlight.
- **Detail page is a mosaic:** big photo grid at top (primary photo + map locator + video/3D tour if available), key features as **bullets** (fast to scan), then price & tax history, monthly-cost estimate, similar homes.
- **Zestimate (value estimate):** a branded estimate tool that brings people back repeatedly to check values. Local equivalent for Multan Homes: a simple "estimated value / price trend" line per area, or a home-loan/monthly-cost calculator.
- **Neighbourhood as a unit of experience:** walkability, schools, price trends, nearby amenities — not just a pin on a map.
- **Saved homes + push alerts** (FOMO), and a clear split between listing *facts* vs *estimates* vs third-party info.

---

## Patterns to apply in the Multan Homes build

1. **Hero search panel:** Buy / Rent toggle + location box (placeholder teaches: "DHA Multan, Gulgasht, Bosan Road…") + price + beds, over a strong hero photo. One search box is the most-used element on the whole site.
2. **PKR + Marla/Kanal first:** prices in PKR (lakh/crore formatting, e.g. "PKR 1.25 Crore"), area in Marla/Kanal with sq ft alongside. This is what makes it feel Pakistani, not a generic clone.
3. **Listing cards: photo-led, one-glance facts.** Big photo, price in bold, beds/baths/area icons in one row, society + area name, one-line highlight, "Verified" badge where applicable. Photo count badge ("12 photos") on the card.
4. **Filters that match how Multan buyers think:** purpose, type (House / Flat / Plot / Portion / Commercial), society/area, price range, beds, area (Marla/Kanal), plus shortcuts ("under 50 Lakh", "new houses", "corner plots", "on installment").
5. **Map + list view (even a simple one):** a map section with price pins next to the results, or at minimum a location block with nearby landmarks (schools, hospitals, main roads) per listing.
6. **Sticky agent contact:** WhatsApp button as the primary CTA (green, always visible on listing pages), plus tap-to-call. In Pakistan, WhatsApp *is* the enquiry channel.
7. **Trust row on every listing + homepage:** Verified badge, agent name/photo, response-time note ("Replies within 1 hour"), review stars, counts ("250+ properties sold", "15 years in Multan"). Trust is a designed element, not a footer line.
8. **Listing detail page anatomy:** photo gallery → price + key facts → bullet-point features/amenities → description → location/nearby → agent card with sticky contact → similar properties. Add a small monthly-cost / home-loan calculator as a Zestimate-style hook.
9. **Saved favourites + alerts (light version):** heart a listing to save it (localStorage), and a "notify me" saved-search prompt — the retention loop every portal relies on.
10. **Content that proves local expertise:** area guides (DHA Multan, Gulgasht, Bosan Road, Wapda Town…), a simple price-trend strip per area, and a "New Projects" / featured section. This is what makes an *agency* site different from a bare listings grid.

## What NOT to copy
- No portal's logo, colours, name, or exact layout. No fake "Zameen-style" branding.
- No invented live data presented as real (no fake Zestimate numbers, no fake review counts that pretend to be a real platform's). All Multan Homes content is clearly a fictional agency sample: invented-but-plausible PKR prices, invented agent names, real photos used as sample imagery.

## Sources (researched 2026-12-04)
- Zameen.com app listing + blog (zameen.com) — features, filters, Plot Finder, Price Index
- Property Finder — SuperAgent / Verified / TruCheck criteria (Property Finder Partner Hub via bmmarketing.ae, majliscrm.com, angelindubai.com)
- Rightmove — search UX, draw-a-search, listing anatomy (inkyy.com, em99technologies.com, wpprodevs.com)
- Zillow — map+list, Zestimate, listing richness (redkite.com.ph, gummble.com, miracuves.com, theappsolutions.com, ascendixtech.com)
