import { packages, destinations } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pkg = packages.find((p) => p.slug === params.slug);
  if (!pkg) return {};
  return { title: pkg.title, description: pkg.description };
}

export default function PackagePage({ params }: Props) {
  const pkg = packages.find((p) => p.slug === params.slug);
  if (!pkg) notFound();

  const relatedDest = destinations.find((d) =>
    pkg.destination.toLowerCase().includes(d.name.toLowerCase())
  );

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 flex items-end" style={{ background: pkg.heroColor }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-10 w-full">
          <span className={`region-badge badge-${pkg.region.toLowerCase()} mb-3 inline-block`}>{pkg.region}</span>
          <h1 className="text-4xl font-medium text-white tracking-tight">{pkg.title}</h1>
          <p className="text-white/60 text-sm mt-2">{pkg.destination} · {pkg.days} days · {pkg.estimatedCost} est. per person</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Itinerary */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <p className="text-gray-700 text-base leading-relaxed">{pkg.summary}</p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-6">Day-by-day itinerary</h2>
              <div className="space-y-0">
                {pkg.itinerary.map((item, i) => (
                  <div key={i} className="flex gap-5 pb-8">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-forest-100 border border-forest-200 flex items-center justify-center text-xs font-medium text-forest-700 flex-shrink-0">
                        {i + 1}
                      </div>
                      {i < pkg.itinerary.length - 1 && (
                        <div className="w-px flex-1 bg-gray-200 mt-2" />
                      )}
                    </div>
                    <div className="pt-1 pb-2">
                      <p className="text-xs font-semibold text-forest-600 tracking-widest uppercase mb-1">{item.day}</p>
                      <h3 className="text-base font-medium text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-medium text-gray-900 mb-4">What&apos;s included</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-forest-500 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 bg-amber-50 border-amber-100">
              <h2 className="text-base font-medium text-gray-900 mb-4">💡 Ryan&apos;s tips</h2>
              <ul className="space-y-3">
                {pkg.tips.map((tip) => (
                  <li key={tip} className="text-sm text-gray-700 leading-relaxed">{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="card p-5">
              <h3 className="text-sm font-medium text-gray-900 mb-4">Trip at a glance</h3>
              <dl className="space-y-3">
                {[
                  { label: "Duration",     value: `${pkg.days} days` },
                  { label: "Destination",  value: pkg.destination },
                  { label: "Group type",   value: pkg.groupType },
                  { label: "Budget level", value: pkg.budget },
                  { label: "Est. cost",    value: pkg.estimatedCost + " per person" },
                ].map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs text-gray-400 uppercase tracking-wide">{f.label}</dt>
                    <dd className="text-sm text-gray-700 mt-0.5">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {relatedDest && (
              <div className="card p-5">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Destination guide</h3>
                <Link href={`/destinations/${relatedDest.slug}`} className="flex items-center gap-3 group">
                  <span className="text-2xl">{relatedDest.flag}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900 group-hover:text-forest-700 transition-colors">{relatedDest.name}</p>
                    <p className="text-xs text-gray-400">{relatedDest.region} · {relatedDest.storyCount} stories</p>
                  </div>
                </Link>
              </div>
            )}

            <div className="card p-5">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Other packages</h3>
              <div className="space-y-3">
                {packages.filter((p) => p.slug !== pkg.slug).map((p) => (
                  <Link key={p.slug} href={`/packages/${p.slug}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-forest-700 transition-colors group">
                    <span className={`region-badge badge-${p.region.toLowerCase()} text-[10px] py-0.5 px-2`}>{p.region}</span>
                    <span className="line-clamp-1 group-hover:text-forest-700">{p.title}</span>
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
