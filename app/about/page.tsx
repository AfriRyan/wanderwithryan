import Link from "next/link";
import { siteConfig, destinations, packages } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Ryan — the traveler behind wanderwithryan.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">

      {/* Profile */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-14">
        <div className="w-24 h-24 rounded-full bg-forest-100 border-2 border-forest-200 flex items-center justify-center text-3xl font-medium text-forest-800 flex-shrink-0">
          R
        </div>
        <div>
          <h1 className="text-3xl font-medium text-gray-900 tracking-tight mb-2 text-center sm:text-left">
            Hey, I&apos;m Ryan.
          </h1>
          <p className="text-gray-500 text-base leading-relaxed mb-4">{siteConfig.bio}</p>
          <div className="flex flex-wrap gap-3">
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">Instagram ↗</a>
            <a href={siteConfig.social.youtube}   target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">YouTube ↗</a>
            <a href={`mailto:${siteConfig.social.email}`} className="btn-outline text-sm">Email me →</a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14">
        {siteConfig.stats.map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-xl p-4 text-center">
            <div className="text-2xl font-medium text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="prose prose-gray max-w-none mb-14">
        <h2 className="text-xl font-medium text-gray-900 mb-4">How this started</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          I started keeping travel notes for myself — obsessive spreadsheets of costs, what to eat, what to skip, which guesthouse has hot water. Friends kept asking to see them, so I turned them into something shareable.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          Everything on this site is a trip I&apos;ve personally done. The itineraries are real, the costs are real, and the opinions are mine. I&apos;m not sponsored by anyone.
        </p>
        <p className="text-gray-600 leading-relaxed">
          If a package helps you plan a trip — even one detail — that&apos;s the whole point.
        </p>
      </div>

      {/* Destinations */}
      <div className="mb-14">
        <h2 className="text-xl font-medium text-gray-900 mb-6">Places I&apos;ve been</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {destinations.map((d) => (
            <Link key={d.slug} href={`/destinations/${d.slug}`} className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl hover:border-gray-200 transition-colors group">
              <span className="text-xl">{d.flag}</span>
              <div>
                <p className="text-sm font-medium text-gray-900 group-hover:text-forest-700 transition-colors">{d.name}</p>
                <p className="text-xs text-gray-400">{d.storyCount} stories</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-medium text-gray-900 mb-3">Get in touch</h2>
        <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
          Collabs, questions about a trip, or just want to say hi — I read every email.
        </p>
        <a href={`mailto:${siteConfig.social.email}`} className="btn-primary mx-auto w-fit">
          Send me an email →
        </a>
      </div>
    </div>
  );
}
