import Link from "next/link";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <Link href="/" className="text-sm font-medium">
            wander<span className="text-forest-600">with</span>ryan
          </Link>
          <p className="text-xs text-gray-400 mt-1">© {new Date().getFullYear()} · All rights reserved</p>
        </div>
        <nav className="flex gap-6">
          {[
            { href: "/destinations", label: "destinations" },
            { href: "/packages",    label: "packages" },
            { href: "/vlogs",       label: "vlogs" },
            { href: "/about",       label: "about" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-4">
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">instagram</a>
          <a href={siteConfig.social.youtube}   target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">youtube</a>
          <a href={`mailto:${siteConfig.social.email}`} className="text-xs text-gray-400 hover:text-gray-700 transition-colors">email</a>
        </div>
      </div>
    </footer>
  );
}
