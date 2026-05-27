import Link from "next/link";
import { destinations, packages, vlogs, siteConfig } from "@/lib/data";

export default function HomePage() {
  const featuredDests   = destinations.slice(0, 5);
  const featuredPkgs    = packages.slice(0, 3);
  const featuredVlogs   = vlogs.slice(0, 3);
  const heroStory       = vlogs[0];
  const sideStories     = vlogs.slice(1, 4);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative bg-gray-900 overflow-hidden" style={{ minHeight: 520 }}>
        <div className="absolute inset-0 grid grid-cols-3 gap-0.5">
          {[destinations[0], destinations[1], destinations[2]].map((d) => (
            <div key={d.slug} className="relative flex items-end p-4" style={{ background: d.heroColor }}>
              <div className="absolute inset-0 bg-black/40" />
              <span className="relative z-10 text-xs font-medium tracking-widest text-white/40 uppercase">{d.region}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-16">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-1.5 rounded-full bg-forest-400" />
            <span className="text-xs tracking-widest text-white/50 uppercase">personal travel journal &amp; curated itineraries</span>
          </div>
          <h1 className="text-5xl font-medium text-white leading-tight tracking-tight max-w-xl mb-4">
            Every trip is a story<br />
            <em className="font-serif italic text-white/70">worth telling.</em>
          </h1>
          <p className="text-sm text-white/50 max-w-md leading-relaxed mb-8">
            Real adventures, honest reviews, and detailed itineraries so you can experience the world the way I did — or better.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/destinations" className="btn-primary">
              Explore destinations →
            </Link>
            <Link href="/vlogs" className="btn-secondary">
              ▶ Watch latest vlog
            </Link>
          </div>
          <div className="flex gap-10 mt-12 pt-8 border-t border-white/10">
            {siteConfig.stats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-medium text-white">{s.value}</div>
                <div className="text-xs text-white/40 tracking-wider uppercase mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED STORIES ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">Featured stories</h2>
            <p className="section-subtitle">Handpicked journeys from recent travels</p>
          </div>
          <Link href="/vlogs" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            All stories →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 card group cursor-pointer">
            <div className="h-52 relative flex items-end p-5" style={{ background: heroStory.heroColor }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className={`relative z-10 region-badge badge-${heroStory.region.toLowerCase().includes('africa') ? 'africa' : heroStory.region.toLowerCase().includes('europe') ? 'europe' : 'asia'}`}>
                {heroStory.destination}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-medium text-gray-900 mb-2 group-hover:text-forest-700 transition-colors">{heroStory.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{heroStory.description}</p>
              <div className="flex gap-5 text-xs text-gray-400">
                <span>📅 {heroStory.publishedAt}</span>
                <span>⏱ {heroStory.duration}</span>
                <span>👁 {heroStory.views} views</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            {sideStories.map((v) => (
              <Link key={v.slug} href={`/vlogs/${v.slug}`} className="card flex group cursor-pointer hover:border-gray-200 transition-colors">
                <div className="w-20 flex-shrink-0 flex items-center justify-center text-2xl" style={{ background: v.heroColor }}>
                  {destinations.find(d => d.name === v.destination)?.flag ?? "🌍"}
                </div>
                <div className="p-3 min-w-0">
                  <p className="text-sm font-medium text-gray-900 leading-snug group-hover:text-forest-700 transition-colors line-clamp-2">{v.title}</p>
                  <p className="text-xs text-gray-400 mt-1.5">{v.duration} · {v.destination}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DESTINATIONS ─────────────────────────────────────── */}
      <section className="border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Destinations</h2>
              <p className="section-subtitle">Places I&apos;ve explored, stories I&apos;ve gathered</p>
            </div>
            <Link href="/destinations" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {featuredDests.map((d) => (
              <Link key={d.slug} href={`/destinations/${d.slug}`} className="card group cursor-pointer hover:border-gray-200 transition-colors">
                <div className="h-28 relative flex flex-col justify-between p-3" style={{ background: d.heroColor }}>
                  <span className="text-3xl">{d.flag}</span>
                  <span className="text-xs font-medium tracking-wide text-white/80 bg-black/30 px-2 py-0.5 rounded-full self-end">
                    {d.storyCount} stories
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-900 group-hover:text-forest-700 transition-colors">{d.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{d.region}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">Trip packages</h2>
            <p className="section-subtitle">Full itineraries built from my own experiences</p>
          </div>
          <Link href="/packages" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
            All packages →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPkgs.map((p) => (
            <Link key={p.slug} href={`/packages/${p.slug}`} className="card group hover:border-gray-200 transition-colors">
              <div className="h-36 relative flex items-end p-4" style={{ background: p.heroColor }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className={`relative z-10 region-badge badge-${p.region.toLowerCase()}`}>{p.region}</span>
              </div>
              <div className="p-5">
                <h3 className="font-medium text-gray-900 mb-2 group-hover:text-forest-700 transition-colors">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{p.description}</p>
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>🕐</span><span>{p.days} days · {p.destination}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>👥</span><span>{p.groupType}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>💰</span><span>{p.budget}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm font-medium text-gray-900">{p.estimatedCost} <span className="text-xs font-normal text-gray-400">est. per person</span></span>
                  <span className="text-xs text-forest-600 group-hover:text-forest-700 transition-colors">View itinerary →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── VLOGS ────────────────────────────────────────────── */}
      <section className="border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Latest vlogs</h2>
              <p className="section-subtitle">Video diaries from the road</p>
            </div>
            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              YouTube ↗
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredVlogs.map((v) => (
              <Link key={v.slug} href={`/vlogs/${v.slug}`} className="card group hover:border-gray-200 transition-colors">
                <div className="h-36 relative flex items-center justify-center" style={{ background: v.heroColor }}>
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="relative z-10 w-12 h-12 rounded-full border-2 border-white/60 bg-white/15 flex items-center justify-center">
                    <span className="text-white text-lg">▶</span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-0.5 rounded">{v.duration}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-900 leading-snug mb-2 group-hover:text-forest-700 transition-colors line-clamp-2">{v.title}</h3>
                  <div className="flex gap-4 text-xs text-gray-400">
                    <span>👁 {v.views} views</span>
                    <span>{v.publishedAt}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ──────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="card p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 rounded-full bg-forest-100 border border-forest-200 flex items-center justify-center text-xl font-medium text-forest-800 flex-shrink-0">
            R
          </div>
          <div className="flex-1 text-center md:text-left">
            <p className="font-medium text-gray-900 mb-2">Ryan — traveler, storyteller, itinerary obsessive</p>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xl">{siteConfig.bio}</p>
            <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs">Instagram ↗</a>
              <a href={siteConfig.social.youtube}   target="_blank" rel="noopener noreferrer" className="btn-outline text-xs">YouTube ↗</a>
              <Link href="/about" className="btn-outline text-xs">About me →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
