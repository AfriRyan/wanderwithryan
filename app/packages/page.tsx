import Link from "next/link";
import { packages } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Trip Packages" };

export default function PackagesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <div className="mb-12">
        <h1 className="text-4xl font-medium tracking-tight text-gray-900 mb-3">Trip packages</h1>
        <p className="text-gray-500 text-base max-w-xl">
          Every itinerary on this page is a trip I&apos;ve personally done. Real costs, real routes, zero fluff.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((p) => (
          <Link key={p.slug} href={`/packages/${p.slug}`} className="card group hover:border-gray-200 transition-colors">
            <div className="h-44 relative flex items-end p-5" style={{ background: p.heroColor }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="relative z-10">
                <span className={`region-badge badge-${p.region.toLowerCase()} mb-2 inline-block`}>{p.region}</span>
                <h2 className="text-white font-medium text-lg leading-tight">{p.title}</h2>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{p.description}</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-4">
                {[
                  ["🕐", `${p.days} days`],
                  ["🗺", p.destination],
                  ["👥", p.groupType],
                  ["💰", p.budget],
                ].map(([icon, val]) => (
                  <div key={val} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span>{icon}</span><span>{val}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-sm font-medium">{p.estimatedCost} <span className="text-xs font-normal text-gray-400">est./person</span></span>
                <span className="text-xs text-forest-600 group-hover:text-forest-700 transition-colors">View itinerary →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
