import { vlogs, destinations, packages } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return vlogs.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vlog = vlogs.find((v) => v.slug === params.slug);
  if (!vlog) return {};
  return { title: vlog.title, description: vlog.description };
}

export default function VlogPage({ params }: Props) {
  const vlog = vlogs.find((v) => v.slug === params.slug);
  if (!vlog) notFound();

  const dest        = destinations.find((d) => d.name === vlog.destination);
  const relatedPkgs = packages.filter((p) => p.destination.toLowerCase().includes(vlog.destination.toLowerCase()));
  const otherVlogs  = vlogs.filter((v) => v.slug !== vlog.slug).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Main */}
        <div className="md:col-span-2">
          <div className="mb-5">
            <Link href="/vlogs" className="text-sm text-gray-400 hover:text-gray-700 transition-colors">← All vlogs</Link>
          </div>

          {/* YouTube embed */}
          <div className="rounded-2xl overflow-hidden aspect-video bg-gray-900 mb-6">
            <iframe
              src={`https://www.youtube.com/embed/${vlog.youtubeId}`}
              title={vlog.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          <div className="flex items-center gap-3 mb-4">
            {dest && <span className="text-2xl">{dest.flag}</span>}
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest">{vlog.region}</p>
              <p className="text-sm text-gray-500">{vlog.publishedAt} · {vlog.duration} · {vlog.views} views</p>
            </div>
          </div>

          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-4">{vlog.title}</h1>
          <p className="text-gray-600 text-base leading-relaxed mb-8">{vlog.description}</p>

          {relatedPkgs.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Plan this trip</h2>
              <div className="space-y-4">
                {relatedPkgs.map((p) => (
                  <Link key={p.slug} href={`/packages/${p.slug}`} className="card flex group hover:border-gray-200 transition-colors">
                    <div className="w-20 flex-shrink-0 flex items-center justify-center text-3xl" style={{ background: p.heroColor }}>
                      {dest?.flag ?? "🌍"}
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
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          {dest && (
            <div className="card p-5">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Destination guide</h3>
              <Link href={`/destinations/${dest.slug}`} className="flex items-center gap-3 group">
                <span className="text-2xl">{dest.flag}</span>
                <div>
                  <p className="text-sm font-medium group-hover:text-forest-700 transition-colors">{dest.name}</p>
                  <p className="text-xs text-gray-400">{dest.region} · {dest.storyCount} stories</p>
                </div>
              </Link>
            </div>
          )}

          <div className="card p-5">
            <h3 className="text-sm font-medium text-gray-900 mb-4">More vlogs</h3>
            <div className="space-y-4">
              {otherVlogs.map((v) => (
                <Link key={v.slug} href={`/vlogs/${v.slug}`} className="flex gap-3 group">
                  <div className="w-16 h-12 rounded-lg flex-shrink-0 flex items-center justify-center text-white text-sm" style={{ background: v.heroColor }}>▶</div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-900 group-hover:text-forest-700 transition-colors line-clamp-2 leading-snug">{v.title}</p>
                    <p className="text-xs text-gray-400 mt-1">{v.duration}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
