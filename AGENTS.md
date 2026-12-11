# Lander

A landing page for paid ads, on Hono: one page, one offer, one action. Every lead is saved first, with the ad it came
from, then sent on to the client's CRM if they have one. The team reads leads and a report at `/admin`.

It starts as a complete example business, Harborline Auto Detailing, a made-up mobile car detailer with its own offer, reviews, guarantee and legal pages and stock photos from Pexels. To make it a real business's own, first read their site with the `brand` skill (`tt-crawl brand <url> --places` fills `brand/` and `public/`), then replace `src/offer.ts`, `src/legal.ts`, `static/images/lander/` and the colours and fonts in `design/system.yaml`, and the form's questions with `node scripts/forms.mjs show estimate` and `save` (`FORMS` at the end of `src/offer.ts` only seeds a new database). Never add a review or a figure the business did not give.

## Ads and posts

This one app makes the ads, sends people to the landers, saves the leads, sends them on and reports. Which skill, by the ask:

- "change the headline", "add a section", "make this page ours": `lander`
- "write me ads", "a set to test", "new creatives for this page", ad ideas
  or angles: `ads`; competitors, customers' words: `research`
- "a post", "a caption", "this week's posts", a carousel, a weekly post:
  `social-post`
- a generated picture: `images`
- "how did the ads do": the Reports page, for leads and cost per lead
- every word: `writing`, then `tropes`

An ad goes to a lander page. A new angle with no page of its own gets a campaign in `src/offer.ts` first, its headline echoing the hook. The coupon band is on every lander, so an offer ad can go to a page that exists. The business's facts are in `src/offer.ts`.

**A headline is a clear offer.** What it is, and its price or its deal. Clever, cute or mysterious lines lose here.

```bash
python3 .claude/skills/social-post/social_mockup.py <folder> […]  # what the feed shows; --send "<line>" makes each a deliverable for the owner
```

The owner's photos are in `uploads/` and `static/images/`. A page's share image goes in `static/images/share/` and is named as its campaign's `share:` in `src/offer.ts`.

## The three landers

- `/`: **stepped.** The first question in the hero, then a focused page per question.
- `/estimate`: **button.** A button in the hero goes down to the whole form, lower on the page.
- `/offer`, `/interior`: **a headline per campaign.** A stepped page with its own headline, line and photo. Add one in `CAMPAIGNS`, and point each ad campaign at its own.

The pages are in `src/lander.tsx`. The forms are rows: `node scripts/forms.mjs show estimate`, `--help` for the rest.

A service area is `src/service-zips.json`, a list of five-digit ZIPs (`["78701", "78702"]`). With any in it, the form's `zip` question takes only those; empty, it takes every ZIP.

## Commands

```bash
npm run dev                          # the site at localhost:3000, and /admin
node scripts/forms.mjs list          # the forms and what came in; show, save, submissions, destination-save
node scripts/reports.mjs summary     # the lead report's figures; spend saves ad costs, outcome a lead's status, activity what happened to it
npm run check                        # before showing work
npm test
npm run deploy
```

## Skills

- `lander`: writing one, from the offer to the proof. Read it before changing the page.
- `forms`: questions, answer cards, steps, sending leads to a CRM or webhook.
- `reports`: the lead report; `references/daily-numbers.md` for the morning job that brings in ad costs and a client CRM's statuses.
- `booking`, `payments`: a calendar or a payment as a step of the form. `customers`, `admin`, `data`, `brand`, `writing`, `tropes`.

## Rules

- A phone number and a rating at the top of every page. No menu: nothing to wander off to.
- The form works with JavaScript off.
- Colours, fonts, sizes and whether headings are capitals (`case.heading`) are tokens: change `design/system.yaml`, then `npm run apply-design`.
- Clients seeing only their report isn't built yet. `/admin` is for the team.
