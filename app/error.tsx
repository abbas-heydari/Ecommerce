"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function Error({ error, unstable_retry }: ErrorProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-16 text-center">
      <div className="rounded-lg border border-rose-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-rose-600">
          Something went wrong
        </p>
        <h1 className="mt-2 text-2xl font-black text-zinc-950">
          SnappStore could not load this page.
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          The request may have failed temporarily. Try again to refresh the
          route and re-render the segment.
        </p>
        <button
          type="button"
          onClick={() => {
            unstable_retry();
            router.refresh();
          }}
          className="mt-6 min-h-11 rounded-md bg-rose-600 px-5 text-sm font-bold text-white transition hover:bg-rose-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

/*
BREAKDOWN

- Error is a Client Component because Next.js error boundaries require client
  components and this file uses useRouter for recovery.
- useEffect logs the error during development without rendering sensitive
  details into the UI.
- The retry button calls unstable_retry() and router.refresh() to recover from
  temporary server render or fetch failures.
*/
