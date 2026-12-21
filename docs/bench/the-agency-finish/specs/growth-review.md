# Growth review: index.html

Checked on a local static server at 1440x900 and 390x844 (headless Chromium).

## Answers in brief

1. **CTA above the fold: yes.** At 1440x900 both hero buttons sit at y=446-494. At 390x844 the primary is at y=430-478 and the secondary at y=488-536. The gap is on mobile: the header has no CTA (`Book a demo` is `hidden md:inline-flex`), so once a phone visitor scrolls past the hero, the only way to convert is to scroll to the bottom or open the menu.
2. **Value prop in 5 seconds: mostly.** The lede does the work ("Cuarto is a robot that plays padel..."). The two things read first don't: the pill says only the brand ("Cuarto by Rebote Robotics"), and the H1 "Never short a fourth." only makes sense to someone who already plays padel. At 1440x900 the court panel's CUARTO marker sits below the fold (about y=995), so nothing visible in the first screen says "robot" except the lede.
3. **Signup friction:**
   - (a) After a hero or pricing CTA click the email field is not focused. I checked: focusing inside the click handler gets reset by the `#signup` hash jump, but deferring it with `setTimeout(..., 0)` keeps focus on `#email`.
   - (b) The player path promises "We'll email you the partner clubs near you" but never asks where the player is, so the promise can't be kept.
   - (c) The form records no source, so you can't tell which CTA or campaign produced a lead.
   - (d) The form collects an email in the EU with no privacy notice.
   - (e) On submit, a local 501 shows the error message correctly. That 501 is expected.
4. **A/B tests:** see the second part. Do not apply them now.
5. **SEO:**
   - Title (66 chars) is over the roughly 60-char cutoff.
   - The description is fine but doesn't mention price or clubs.
   - Missing: `canonical`, `og:url`, `og:image`, `og:site_name`, `og:locale` and the Twitter card tags.
   - No structured data.
   - One `h1` and `lang="en"` are correct.

---

## Part 1: Changes to apply now

The domain `https://rebote.robotics/` is taken from the contact email in specs/copy.md.

**1. Replace the `<title>` (line 6)** with this (58 chars):
```html
<title>Cuarto, the robot that plays padel as your fourth | Rebote</title>
```

**2. Replace the meta description (line 7)** with this (144 chars, adds price and proof):
```html
<meta name="description" content="Cuarto is a robot that plays padel as your fourth on any standard court. From €9 an hour at 86 clubs in 7 countries, or lease one for your club.">
```

**3. Replace the three `og:` lines (lines 9-11)** with the block below, which also adds canonical and Twitter tags:
```html
<link rel="canonical" href="https://rebote.robotics/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rebote Robotics">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="https://rebote.robotics/">
<meta property="og:title" content="Cuarto by Rebote Robotics: never short a fourth">
<meta property="og:description" content="A robot that plays padel as a real fourth player on any standard court. Playing at 86 clubs in 7 countries.">
<meta property="og:image" content="https://rebote.robotics/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Top-down padel court where Cuarto, the Rebote robot, plays the fourth position against three players.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Cuarto by Rebote Robotics: never short a fourth">
<meta name="twitter:description" content="A robot that plays padel as a real fourth player on any standard court.">
<meta name="twitter:image" content="https://rebote.robotics/og.png">
```
To make `og.png`, screenshot the page's own hero, rendered in code, at a 1200x630 viewport from the local server. Save it as `og.png` in the run folder. This uses no image generation and no stock photos. If you don't want a raster file, delete the five `og:image*`/`twitter:image` lines and set `twitter:card` to `summary`.

**4. Add JSON-LD structured data** just before `</head>` (line 26). It has no `aggregateRating` and no `review`, because self-serving reviews aren't eligible for rich results and would be a policy risk.
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://rebote.robotics/#org",
      "name": "Rebote Robotics",
      "legalName": "Rebote Robotics S.L.",
      "url": "https://rebote.robotics/",
      "email": "hola@rebote.robotics",
      "foundingDate": "2023",
      "numberOfEmployees": { "@type": "QuantitativeValue", "value": 41 },
      "address": { "@type": "PostalAddress", "addressLocality": "Valencia", "addressCountry": "ES" },
      "founder": [
        { "@type": "Person", "name": "Lucía Ferrer", "jobTitle": "CEO" },
        { "@type": "Person", "name": "Tomás Okafor", "jobTitle": "CTO" },
        { "@type": "Person", "name": "Marta Sanchis", "jobTitle": "Head of Play" }
      ]
    },
    {
      "@type": "Product",
      "name": "Cuarto",
      "description": "A robot that plays padel as a real fourth player on any standard 20 x 10 m court, indoor or outdoor. Skill levels 1.0 to 6.0, 34-shot library including glass exits, 3 hours of play per battery.",
      "brand": { "@id": "https://rebote.robotics/#org" },
      "manufacturer": { "@id": "https://rebote.robotics/#org" },
      "offers": [
        {
          "@type": "Offer",
          "name": "Drop-in (for players)",
          "url": "https://rebote.robotics/#pricing",
          "priceCurrency": "EUR",
          "price": "9",
          "priceSpecification": { "@type": "UnitPriceSpecification", "price": "9", "priceCurrency": "EUR", "unitCode": "HUR", "valueAddedTaxIncluded": false }
        },
        {
          "@type": "Offer",
          "name": "Club lease (per court)",
          "url": "https://rebote.robotics/#pricing",
          "priceCurrency": "EUR",
          "price": "1150",
          "priceSpecification": { "@type": "UnitPriceSpecification", "price": "1150", "priceCurrency": "EUR", "unitCode": "MON", "valueAddedTaxIncluded": false }
        }
      ]
    }
  ]
}
</script>
```

**5. Put "robot" in the first thing read.** In the hero pill (line 95), change the text `Cuarto by Rebote Robotics` to:
```
A padel-playing robot by Rebote Robotics
```
Leave the H1 and lede unchanged. This makes the category clear in the first second without touching the headline. Retest the pill on one line at 390.

**6. Show a CTA in the mobile header.** On line 72 (the header `Book a demo` link), change `class="btn btn-primary btn-sm hidden md:inline-flex"` to `class="btn btn-primary btn-sm inline-flex"`. The header is sticky, so the club CTA stays reachable at every scroll position on phones. Check at 390 that the logo, theme toggle, button and menu icon fit on one row.

**7. Focus the email field after any CTA jump.** In the script's `a[data-intent]` click handler (the block that sets `r.checked = true; applyIntent();`), add this as the last line inside the handler:
```js
setTimeout(function () { email.focus({ preventScroll: true }); }, 0);
```
It has to be deferred: a synchronous `focus()` is lost to the `#signup` hash navigation (verified at 390).

**8. Ask players where they play, so "partner clubs near you" can be delivered.**
- In the form (line 559), insert this between `</fieldset>` and `<div class="mt-3 flex flex-col gap-2 sm:flex-row">`:
```html
<div id="city-row" class="mt-3" hidden>
  <label for="city" class="sr-only">Your city</label>
  <input id="city" name="city" type="text" class="field" autocomplete="address-level2" placeholder="Your city, e.g. Valencia">
</div>
```
- In `applyIntent()`, add `document.getElementById('city-row').hidden = intent() !== 'player';`
- In the `copy.player` object, change `hint` to `"Add your city and we'll email you the partner clubs near you. Nothing else."`

Leave the city field optional (no `required`). The club path stays email-only.

**9. Record which CTA and campaign produced each lead.**
- Inside `<form id="signup-form">`, right after the opening tag, add:
```html
<input type="hidden" name="cta" id="cta-source" value="direct">
<input type="hidden" name="utm" id="utm-source" value="">
```
- Add `data-cta` attributes to the existing `a[data-intent]` links:
  - header button: `data-cta="nav"`
  - mobile menu button: `data-cta="menu"`
  - hero primary: `data-cta="hero-club"`
  - hero secondary: `data-cta="hero-player"`
  - Club tier button: `data-cta="pricing-club"`
  - Drop-in tier button: `data-cta="pricing-dropin"`
- In the same click handler as change 7, add `document.getElementById('cta-source').value = a.getAttribute('data-cta') || 'unknown';`
- After `applyIntent();` (the call at the end of the signup setup), add `document.getElementById('utm-source').value = location.search.slice(1);`

Without this, none of the tests in Part 2 can be read.

**10. Add a privacy line under the form.** After `<p id="email-hint" ...>...</p>` (line 566), and inside the form so it hides on success, add:
```html
<p class="mt-2 text-center text-[13px] text-fg-3">By sending this you agree to our <a href="/privacy" style="color:var(--fg-2);text-decoration:underline">privacy policy</a>.</p>
```
It's a separate element because JS rewrites `#email-hint` with `textContent`, which would wipe a link placed inside it. The page collects emails from EU visitors, so it needs this.

**11. Don't present one club's result as a network average.**
- In the stat strip (section `#clubs`, the first `<dt>`), change `Off-peak occupancy at partner clubs` to `Off-peak occupancy at Club Pádel Turia`.
- The quote above it says 52% to 81% was one club in one season. Showing it as an average across "partner clubs" is the claim a club owner will check first, and it undermines the testimonials if they do.

This deviates from specs/copy.md on purpose, for credibility.

---

## Part 2: A/B test plan (later, do not apply now)

Before testing, change 9 must be live. There are two goals:
- **Clubs:** the primary metric is demo requests per visitor (`intent=club`). Judge on booked demos, not form submits.
- **Players:** the metric is player signups per visitor (`intent=player`).

Run one test per page area at a time, with at least two full weeks per test. Club traffic is low-volume B2B, so set the minimum detectable effect at a 20% relative lift and stop only at the pre-set sample size.

1. **Hero headline.** Control: "Never short a fourth." Variant: "The robot that plays padel as your fourth." Metric: hero CTA click-through, then submits. Hypothesis: naming the category in the H1 helps visitors who don't play padel and arrive from ads.
2. **Club-side lede.** Control: the current player-framed lede. Variant: "Cuarto is a robot that plays padel as a real fourth player. Clubs fill cancelled and off-peak courts; players always get a full game." Metric: `cta=hero-club` submits. Hypothesis: the primary CTA targets clubs, but the lede only speaks to players.
3. **Club price framing.** Control: "€1,150 / court / month". Variant: the same price plus a sub-line "Covered by 128 Cuarto-hours a month at €9/hour". Metric: `cta=pricing-club` submits. Hypothesis: showing payback beats showing a bare monthly cost.
4. **Club form depth.** Control: email only. Variant: email plus optional "Club name" and "Number of courts". Metric: booked-demo rate per visitor, not submit rate. Hypothesis: a few lost submits are worth faster qualification and a higher show rate.
5. **Player path.** Control: an email form that sends a club list. Variant: a city dropdown that shows matching partner clubs inline, with the email optional ("Email me when Cuarto comes to my club"). Metric: player engagement and email capture. Hypothesis: the instant answer beats waiting for an email for players who want to "play tonight".
6. **Proof placement.** Control: the Javier Montoya quote and 52%→81% stat in section 03. Variant: a one-line version of the quote and stat directly under the hero proof line. Metric: hero club CTA click-through.
7. **Mobile sticky bar.** Control: the header button from change 6. Variant: a bottom sticky bar on phones with two buttons ("Book a demo" / "Find a court") that appears after the hero scrolls out. Metric: mobile submits per visitor.
8. **Referral loop on success.** On player success, add a share button (`navigator.share`, falling back to copying a link) with the text "Found us a fourth: Cuarto plays padel at clubs near you" and a `?ref=` id. Compare it to no button. Metric: invites sent per signup and signups from `ref` links (K-factor). Hypothesis: every padel player has a group of three who need this.
