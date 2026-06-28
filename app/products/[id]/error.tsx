"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProductDetailErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function ProductDetailError({
  error,
  unstable_retry,
}: ProductDetailErrorProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="rounded-lg border border-rose-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-rose-600">
          Product unavailable
        </p>
        <h1 className="mt-2 text-2xl font-black text-zinc-950">
          We could not load this product.
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          The product API may be slow or temporarily unavailable.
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

- ProductDetailError is a Client Component because error boundaries and
  useRouter-based retry actions run in the browser.
- The UI is scoped to product detail failures, so users understand that the rest
  of the catalog may still be available.
- The button combines Next's retry function with router.refresh() for a clear
  fetch recovery path.
*/
