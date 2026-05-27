"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/",            label: "home" },
  { href: "/destinations", label: "destinations" },
  { href: "/packages",    label: "packages" },
  { href: "/vlogs",       label: "vlogs" },
  { href: "/about",       label: "about" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-base font-medium tracking-tight">
          wander<span className="text-forest-600">with</span>ryan
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm transition-colors ${
                pathname === l.href
                  ? "text-gray-900 font-medium"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/about"
          className="hidden md:inline-flex text-sm border border-gray-200 hover:border-gray-300 px-4 py-1.5 rounded-lg transition-colors text-gray-700"
        >
          get in touch
        </Link>
      </div>
    </header>
  );
}
