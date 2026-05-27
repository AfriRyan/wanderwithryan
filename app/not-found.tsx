import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-6xl mb-6">🗺</p>
        <h1 className="text-2xl font-medium text-gray-900 mb-3">Page not found</h1>
        <p className="text-gray-500 mb-8 max-w-sm">Looks like this trail doesn&apos;t exist. Let&apos;s get you back on the map.</p>
        <Link href="/" className="btn-primary inline-flex">Back to home →</Link>
      </div>
    </div>
  );
}
