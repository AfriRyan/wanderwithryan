import { destinations, packages, vlogs } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const dest = destinations.find((d) => d.slug === params.slug);
  if (!dest) return {};
  return { title: dest.name, description: dest.description };
}

export default function DestinationPage({ params }: Props) {
  const dest = destinations.find((d) => d.slug === params.slug);
  if (!dest) notFound();

  const relatedPkgs  = packages.filter((p) => p.destination.toLowerCase().includes(dest.name.toLowerCase()));
  const relatedVlogs = vlogs.filter((v) => v.destination === dest.name);

  return (
    <>
      {/* Hero */}
      <section className="relative h-80 flex items-end" style={{ background: dest.heroColor }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-10 w-full">
          <p className="text-white/50 text-sm mb-2 tracking-widest uppercase">{dest.region}</p>
          <h1 className="text-5xl font-medium text-white tracking-tight">
            {dest.flag} {dest.name}
          </h1>
          <p className="text-white/60 mt-2 text-sm">{dest.storyCount} stories</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Main content */}
          <div className="md:col-span-2">
            <p className="text-gray-700 text-base leading-relaxed mb-8">{dest.description}</p>

            <h2 className="text-lg font-medium text-gray-900 mb-4">Highlights</h2>
            <ul className="space-y-2 mb-10">
              {dest.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-gray-600">
                  <span className="text-forest-500 mt-0.5">✓</span>
                  {h}
                </li>
              ))}
            </ul>

            {relatedVlogs.length > 0 && (
              <>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Vlogs from {dest.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {relatedVlogs.map((v) => (
                    <Link key={v.slug} href={`/vlogs/${v.slug}`} className="card group hover:border-gray-200 transition-colors">
                      <div className="h-28 relative flex items-center justify-center" style={{ background: v.heroColor }}>
                        <div className="absolute inset-0 bg-black/30" />
                        <div className="relative z-10 w-10 h-10 rounded-full border-2 border-white/60 bg-white/15 flex items-center justify-center text-white">▶</div>
                        <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded">{v.duration}</span>
                      </div>
                      <div className="p-3">
                        <p className="text-sm font-medium text-gray-900 group-hover:text-forest-700 line-clamp-2">{v.title}</p>
                        <p className="text-xs text-gray-400 mt-1">{v.views} views · {v.publishedAt}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {relatedPkgs.length > 0 && (
              <>
                <h2 className="text-lg font-medium text-gray-900 mb-4">Trip packages for {dest.name}</h2>
                <div className="space-y-4">
                  {relatedPkgs.map((p) => (
                    <Link key={p.slug} href={`/packages/${p.slug}`} className="card flex group hover:border-gray-200 transition-colors">
                      <div className="w-24 flex-shrink-0 flex items-center justify-center text-3xl" style={{ background: p.heroColor }}>
                        {dest.flag}
                      </div>
                      <div className="p-4 flex-1 min-w-0">
                        <p className="font-medium text-gray-900 group-hover:text-forest-700 transition-colors">{p.title}</p>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-1">{p.description}</p>
                        <div className="flex gap-4 text-xs text-gray-400 mt-2">
                          <span>{p.days} days</span>
                          <span>{p.estimatedCost} est.</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card p-5">
              <h3 className="text-sm font-medium text-gray-900 mb-4">Quick facts</h3>
              <dl className="space-y-3">
                {[
                  { label: "Best time to visit", value: dest.bestTime },
                  { label: "Currency",            value: dest.currency },
                  { label: "Language",            value: dest.language },
                  { label: "Region",              value: dest.region },
                ].map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs text-gray-400 uppercase tracking-wide">{f.label}</dt>
                    <dd className="text-sm text-gray-700 mt-0.5">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card p-5">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Browse all destinations</h3>
              <div className="space-y-2">
                {destinations.filter((d) => d.slug !== dest.slug).map((d) => (
                  <Link key={d.slug} href={`/destinations/${d.slug}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-forest-700 transition-colors">
                    <span>{d.flag}</span><span>{d.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
