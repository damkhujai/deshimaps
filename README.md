# Deshi Maps — ভাই, আশেপাশে কোথাও আছে নাকি?

A Bangla + English map of street food, thrifting shops and everyday places in Bangladesh. This build uses fake, admin-controlled demo data: no database, no external data APIs, no search or generation services.

> **Aethermind 2026 — National Innovation Challenge** (BRAC University Computer Club)
> Theme: *AI and Software for Social Good with a Sustainable Business Model*

## Competition Details

| | |
| --- | --- |
| **Team name** | [YOUR TEAM NAME] |
| **Team members** | [Name — University — GitHub @handle] <br> [Name — University — GitHub @handle] <br> [add up to 4] |
| **Category** | Daily Goods (FMCG) and Retail *(confirm: matches your registered category)* |
| **UN SDG target** | [Target 8.3 — promote policies that support productive activities, decent job creation and growth of micro-, small- and medium-sized enterprises. Replace with the exact target you named in your pitch deck.] |
| **Live prototype** | https://deshimaps.vercel.app |
| **Pitch deck / Video** | [Google Drive link] / [YouTube link] |

### The problem

Small neighbourhood vendors (street-food stalls, thrift shops, mudi dokans) are hard to find online, and they have no affordable way to reach nearby customers. [Add 1–2 sentences of your own evidence/numbers from your pitch deck.]

### Project status

- **Round 1 (Dec 5, 2026):** frontend-only prototype using generated fake data. No real backend, database, or AI/ML model.
- **Round 3 (Dec 11–20, 2026):** backend, database and AI features will be written and committed only during the official build window. *(Update this section as you build.)*

## Business Model: weekly ad bidding

- Both sellers and general people can list shops on the map (each shop has a *Listed by* tag in the admin).
- Shop owners bid money, in taka, each week (Saturday to Friday) for the advertisement banner. The page is `/bidding`.
- The highest bid of the week gets the banner. Its money is split **75% profit** and **25% prizes**: the week's top 3 contributors on the leaderboard each get a voucher for free products from that shop.
- Only the winning bid is counted for the split. Change `SHARE` in `lib/bidding.ts` to change the 75 / 25.

## AI and Third-Party Tools Disclosure

*Required by Rulebook §7.2. Keep this list accurate and up to date.*

**AI tools used in development**

| Tool | Used for |
| --- | --- |
| [e.g. Claude / ChatGPT / GitHub Copilot — fill in, or write "None"] | [e.g. code assistance, debugging, writing fake data text] |

**AI-generated media:** [None / list any image, video or audio made fully by AI. Each must carry a visible label or watermark.]

**AI features inside the product:** None in the Round 1 prototype. [List AI/ML features here once built in Round 3.]

**Open-source libraries**

| Library | Purpose | License |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | Web framework | MIT |
| [React](https://react.dev) / React DOM | UI | MIT |
| [lucide-react](https://lucide.dev) | Icons | ISC |
| [TypeScript](https://www.typescriptlang.org), [ESLint](https://eslint.org) | Tooling | Apache-2.0 / MIT |

**Outside APIs and services**

| Service | Purpose | Terms |
| --- | --- | --- |
| [Mapbox GL JS](https://github.com/mapbox/mapbox-gl-js) + Mapbox Directions API | Interactive map and in-app directions (requires a token) | Mapbox Terms of Service |
| Google Maps Embed API | Embedded place maps (works without a key) | Google Maps Platform Terms |
| Google Fonts (via `next/font`) | DM Sans, Manrope, Noto Sans Bengali, Hind Siliguri | SIL Open Font License |
| Vercel | Hosting | Vercel Terms |

Shop names, reviews, ratings, members and avatars are **fake, generated data** for demonstration only. Any resemblance to real people or businesses is coincidental.

## License

This project is open source under the [MIT License](./LICENSE). Copyright (c) 2026 [YOUR TEAM NAME].

---

## Run it

```bash
npm install
echo 'NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here' > .env.local
npm run dev
```

Open http://localhost:3000. The admin portal is at `/admin` (default password `deshimaps`; set `NEXT_PUBLIC_ADMIN_PASSWORD` to change it).

## Environment variables (all optional except the Mapbox token)

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Public Mapbox token for the map and in-app directions |
| `NEXT_PUBLIC_MAPBOX_STYLE` | Optional Mapbox style URL |
| `NEXT_PUBLIC_GOOGLE_EMBED_KEY` | Optional Google Maps Embed key (works without one) |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Password for `/admin` (default `deshimaps`) |

## Adding a stall (public)

Anyone can add a stall from **Menu → Add a stall** (`/add-stall`). They pick a type, an area (or use their location) and optionally enter their name to earn leaderboard points. With no database, the stall is saved in that visitor's browser; it only reaches everyone once the admin publishes `site.json`.

## What the admin portal does (`/admin`)

- **Fake data** — add 5 / 10 / any number of fake shops, fake member contributions (members add shops, write reviews, give ratings and move the leaderboard) and fake reviews, in one click. "Remove all fake data" clears them.
- **Shops** — add, edit, hide or delete shops. Set the star rating and review count shown for each shop, or leave them empty to use the average of its reviews.
- **Reviews** — write reviews by hand or generate a batch for one shop (pick the typical star rating).
- **Leaderboard** — insert a person with any number of points, shops, reviews and ratings; give custom titles; delete entries.
- **Bidding** — weekly advertising bids in taka. Add bidding windows (Saturday to Friday), add fake bids (count + top amount, e.g. 10 bids with a top of ৳2,000), add a bid by hand, delete bids. Starter windows: 05.12.26–11.12.26 (10 fake bids, top ৳2,000) and 12.12.26–18.12.26 (5 fake bids, top ৳1,500).
- **Advertisement** — the look of the banner under the map and on the leaderboard (button, link, emoji, colour). The banner always shows the shop with the highest bid of the current week.
- **Pages** — create extra pages (`/p/your-address`), show them in the menu, publish or keep as draft.
- **Filters & text** — choose which vendor types and Google place filters appear in the map's Filter drawer, turn "See more" on or off, edit the tagline.
- **Publish / backup** — export, import, reset.

## How the data works (no database)

The starting data is generated in code (`lib/fake.ts`) unless `data/site.json` contains a snapshot. Admin edits are saved in the **admin's browser** (localStorage). To show your edits to every visitor:

1. `/admin` → **Publish / backup** → **Download site.json**
2. Replace `data/site.json` in the project with that file and commit it
3. Vercel redeploys and everyone sees the new data

## Using one domain

`next.config.ts` redirects old deployment addresses (`damkhujai-….vercel.app`) to `https://deshimaps.vercel.app` in production, and `lib/site.ts` holds the canonical URL.

## Starter data

- 1,700 shops: 1,000 centred on about 25 cities (Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Barishal, Rangpur, Mymensingh, Cox's Bazar and more), plus 2,200 more at random coordinates across all 64 districts, some sharing a name with another shop ("… ভাইয়ের চানাচুর ২"). Every shop has a vendor type, and the type gives it its map icon. Shops without a type are removed automatically, and the admin must pick a type for every shop.
- A leaderboard of 50 people. Sakib Al Hasan is number 1. Titles follow the ladder: এলাকায় নতুন → এলাকার ছোট ভাই → এলাকার বড় ভাই → নাম তো শুনা হি হোগা. Only the top 4 hold the last title; everyone else is বড় ভাই or ছোট ভাই. Faces are drawn in code (lib/profiles.ts, components/Avatar.tsx), handed out at random, and the first ten places always have male faces.
- The map draws the 150 nearest shops at a time. Use Filter → শহর to jump to another city.
- Visitor **Log in** is in the menu but intentionally does not work (no accounts, no database).
