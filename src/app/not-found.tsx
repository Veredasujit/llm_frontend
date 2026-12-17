"use client";

import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F3] px-6">
      <div className="w-full max-w-lg text-center">

        {/* Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-900 text-white shadow-lg">
          <SearchX size={38} strokeWidth={1.6} />
        </div>

        {/* 404 */}
        <p className="text-7xl font-bold tracking-tight text-gray-900 sm:text-8xl">
          404
        </p>

        <h1 className="mt-5 text-2xl font-bold text-gray-900 sm:text-3xl">
          Page not found
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
          The page may have been moved, deleted, or the URL may be incorrect.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

          {/* Dashboard */}
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <Home size={18} />
            Go to Dashboard
          </Link>

          {/* Back */}
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>

        </div>
      </div>
    </main>
  );
}