"use client";

import { Metadata } from "next";
import { useEffect } from "react";
import Link from "next/link";

import path from "@/constants/path";

export const metadata: Metadata = {
  title: "Error | NHub",
  description: "Something went wrong. Please try again later.",
};

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Uncaught error:", error);
  }, [error]);

  return (
    <main className="flex h-screen w-full flex-col items-center justify-center bg-background">
      <h1 className="text-9xl font-extrabold tracking-widest text-primary">
        500
      </h1>
      <div className="absolute rotate-12 rounded bg-primary px-2 text-sm text-background">
        Error!
      </div>

      <button
        onClick={reset}
        className="mt-5 group relative inline-block text-sm font-medium text-primary cursor-pointer focus:outline-none focus:ring"
      >
        <span className="absolute inset-0 translate-x-0.5 translate-y-0.5 bg-background transition-transform group-hover:translate-x-0 group-hover:translate-y-0" />
        <span className="relative block border border-current px-8 py-3">
          Retry
        </span>
      </button>

      <Link
        href={path.home}
        className="mt-3 group relative inline-block text-sm font-medium text-primary cursor-pointer focus:outline-none focus:ring"
      >
        <span className="absolute inset-0 translate-x-0.5 translate-y-0.5 bg-background transition-transform group-hover:translate-x-0 group-hover:translate-y-0" />
        <span className="relative block border border-current px-8 py-3">
          Go Home
        </span>
      </Link>
    </main>
  );
}
