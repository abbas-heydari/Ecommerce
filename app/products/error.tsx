"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProductsErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function ProductsError({
  error,
  unstable_retry,
}: ProductsErrorProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-rose-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-rose-600">
          Catalog unavailable
        </p>
        <h1 className="mt-2 text-2xl font-black text-zinc-950">
          We could not fetch the product list.
        </h1>
        <p className="mt-3 text-sm text-zinc-600">
          Keep the filters as they are and try the request again.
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

- ProductsError is a Client Component because it is a route error boundary with
  router-based recovery.
- The copy is specific to product-list fetch failures, which is more helpful
  than a generic app-wide error message.
- Try again preserves the current URL filters while revalidating the failed
  route render.
*/
