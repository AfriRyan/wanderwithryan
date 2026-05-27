import Link from "next/link";
import { vlogs, destinations } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Vlogs" };

export default function VlogsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="mb-12">
        <h1 className="text-4xl font-medium tracking-tight text-gray-900 mb-3">Vlogs</h1>
        <p className="text-gray-500 text-base max-w-xl">
          Video diaries from the road — unfiltered, honest, and (hopefully) useful.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {vlogs.map((v) => {
          const dest = destinations.find((d) => d.name === v.destination);
          return (
            <Link key={v.slug} href={`/vlogs/${v.slug}`} className="card group hover:border-gray-200 transition-colors">
              <div className="h-44 relative flex items-center justify-center" style={{ background: v.heroColor }}>
                <div className="absolute inset-0 bg-black/30" />
                <div className="relative z-10 w-14 h-14 rounded-full border-2 border-white/60 bg-white/15 flex items-center justify-center text-white text-2xl group-hover:scale-105 transition-transform">
                  ▶
                </div>
                <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-0.5 rounded">{v.duration}</span>
                {dest && <span className="absolute top-3 left-3 text-2xl">{dest.flag}</span>}
              </div>
              <div className="p-5">
                <h2 className="text-sm font-medium text-gray-900 leading-snug mb-2 group-hover:text-forest-700 transition-colors line-clamp-2">{v.title}</h2>
                <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{v.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>👁 {v.views} views</span>
                  <span>{v.publishedAt}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
