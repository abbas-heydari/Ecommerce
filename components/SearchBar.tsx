"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useTransition } from "react";

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const currentQuery = searchParams.get("q") ?? "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("q") ?? "").trim();
    const nextParams = new URLSearchParams(searchParams.toString());

    if (query) {
      nextParams.set("q", query);
    } else {
      nextParams.delete("q");
    }

    nextParams.delete("page");

    startTransition(() => {
      router.push(`${pathname}?${nextParams.toString()}`);
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3 sm:flex-row"
      role="search"
      aria-label="Search products"
    >
      <label className="sr-only" htmlFor="product-search">
        Search products
      </label>
      <input
        id="product-search"
        name="q"
        type="search"
        defaultValue={currentQuery}
        placeholder="Search phones, perfume, groceries..."
        className="min-h-11 flex-1 rounded-md border border-zinc-300 bg-white px-4 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
      />
      <button
        type="submit"
        disabled={isPending}
        className="min-h-11 rounded-md bg-emerald-600 px-5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
      >
        {isPending ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

/*
BREAKDOWN

- SearchBar is a Client Component because it uses useSearchParams, usePathname,
  useRouter, and useTransition for browser navigation.
- The form keeps the input accessible and supports Enter-key submission.
- URLSearchParams clones the current query string so search can preserve filters
  like category and sort while resetting pagination.
- defaultValue comes from the URL, making refreshes and shared links restore the
  visible search term without useState-only filtering.
*/
