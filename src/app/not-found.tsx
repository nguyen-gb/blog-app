import type { Metadata } from "next";
import Link from "next/link";
import path from "@/constants/path";

export const metadata: Metadata = {
  title: "404 | NHub",
  description: "Page not found – the page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="flex h-screen w-full flex-col items-center justify-center bg-background px-4">
      <h1 className="text-6xl sm:text-9xl font-extrabold tracking-widest text-primary">
        404
      </h1>
      <div className="absolute rotate-12 rounded bg-primary px-2 text-sm text-background">
        Not Found
      </div>

      <Link
        href={path.home}
        className="mt-5 group relative inline-block text-sm font-medium text-primary cursor-pointer focus:outline-none focus:ring"
      >
        <span className="absolute inset-0 translate-x-0.5 translate-y-0.5 bg-background transition-transform group-hover:translate-x-0 group-hover:translate-y-0" />
        <span className="relative block border border-current px-8 py-3">
          Go Home
        </span>
      </Link>
    </main>
  );
}
