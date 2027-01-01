import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-[#f6f8fb] px-4 py-16">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm font-bold text-[#0d9488]">404</p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0a1d3a]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0a1d3a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1d5fff]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-[#c6d3e3] bg-white px-5 py-2.5 text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff]"
          >
            Contact PK-TANK
          </Link>
        </div>
      </div>
    </section>
  );
}
