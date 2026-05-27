# wanderwithryan

Personal travel vlog & trip packages site built with Next.js 14 + Tailwind CSS.

## Getting started

### Prerequisites
- Node.js 18+ ([download](https://nodejs.org))

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Project structure

```
wanderwithryan/
├── app/
│   ├── page.tsx              ← Homepage
│   ├── layout.tsx            ← Root layout (navbar + footer)
│   ├── globals.css           ← Global styles
│   ├── not-found.tsx         ← 404 page
│   ├── destinations/
│   │   ├── page.tsx          ← Destinations index
│   │   └── [slug]/page.tsx   ← Individual destination page
│   ├── packages/
│   │   ├── page.tsx          ← Packages index
│   │   └── [slug]/page.tsx   ← Individual package page
│   ├── vlogs/
│   │   ├── page.tsx          ← Vlogs index
│   │   └── [slug]/page.tsx   ← Individual vlog page
│   └── about/
│       └── page.tsx          ← About page
├── components/
│   ├── Navbar.tsx
│   └── Footer.tsx
└── lib/
    └── data.ts               ← ← ALL YOUR CONTENT LIVES HERE
```

## Adding your own content

Everything — destinations, packages, vlogs, your bio, stats, social links — is in **`lib/data.ts`**. You don't need to touch any other file to update content.

### Add a destination
```ts
{
  slug: "ghana",           // URL: /destinations/ghana
  name: "Ghana",
  region: "West Africa",
  flag: "🇬🇭",
  heroColor: "#1a2a1a",   // dark bg color for the hero panel
  storyCount: 3,
  description: "...",
  highlights: ["Accra", "Cape Coast Castle", "Kakum National Park"],
  bestTime: "November – March",
  currency: "Ghanaian Cedi (GHS)",
  language: "English, Twi",
}
```

### Add a vlog
```ts
{
  slug: "accra-guide",
  title: "First time in Accra — everything you need",
  destination: "Ghana",      // must match a destination name
  region: "West Africa",
  youtubeId: "YOUR_VIDEO_ID", // from the YouTube URL: ?v=THIS_PART
  heroColor: "#1a2a1a",
  views: "5k",
  duration: "12:30",
  publishedAt: "March 2025",
  description: "...",
}
```

### Add a package
Follow the existing pattern in `lib/data.ts` — the itinerary array drives the day-by-day timeline on the package page.

## Deploying to Vercel (free)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → import your repo
3. Click Deploy — it just works
4. Add your custom domain in Vercel's project settings

## Swapping placeholder images

The hero panels currently use solid `heroColor` backgrounds. To add real photos:
- Upload to [Cloudinary](https://cloudinary.com) (free tier is generous)
- Replace the `style={{ background: dest.heroColor }}` divs with `<Image>` from `next/image`
- Add your Cloudinary hostname to `next.config.mjs` (already set up for you)
