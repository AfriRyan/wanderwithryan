import Link from "next/link";
import { destinations } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Destinations" };

export default function DestinationsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="mb-12">
        <h1 className="text-4xl font-medium tracking-tight text-gray-900 mb-3">Destinations</h1>
        <p className="text-gray-500 text-base max-w-xl">
          Every country I&apos;ve explored — with honest stories, practical tips, and full trip itineraries.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {destinations.map((d) => (
          <Link key={d.slug} href={`/destinations/${d.slug}`} className="card group hover:border-gray-200 transition-colors">
            <div className="h-48 relative flex flex-col justify-between p-5" style={{ background: d.heroColor }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="text-4xl">{d.flag}</span>
              <div className="relative z-10">
                <p className="text-white font-medium text-lg">{d.name}</p>
                <p className="text-white/60 text-sm">{d.region}</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">{d.description}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{d.storyCount} stories</span>
                <span className="text-forest-600 group-hover:text-forest-700 transition-colors">Explore →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
