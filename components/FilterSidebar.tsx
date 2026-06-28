"use client";

import type { Category, ProductSortField, SortOrder } from "@/types/product";
import { FormEvent, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface FilterSidebarProps {
  categories: Category[];
}

function formatCategoryName(name: string) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function FilterSidebar({ categories }: FilterSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function replaceParams(nextParams: URLSearchParams) {
    const query = nextParams.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname);
    });
  }

  function handleCategoryChange(category: string) {
    const nextParams = new URLSearchParams(searchParams.toString());

    if (category) {
      nextParams.set("category", category);
    } else {
      nextParams.delete("category");
    }

    nextParams.delete("page");
    replaceParams(nextParams);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const nextParams = new URLSearchParams(searchParams.toString());
    const minPrice = String(formData.get("minPrice") ?? "").trim();
    const maxPrice = String(formData.get("maxPrice") ?? "").trim();
    const sortBy = String(formData.get("sortBy") ?? "") as ProductSortField | "";
    const order = String(formData.get("order") ?? "") as SortOrder | "";

    if (minPrice) nextParams.set("minPrice", minPrice);
    else nextParams.delete("minPrice");

    if (maxPrice) nextParams.set("maxPrice", maxPrice);
    else nextParams.delete("maxPrice");

    if (sortBy) nextParams.set("sortBy", sortBy);
    else nextParams.delete("sortBy");

    if (order) nextParams.set("order", order);
    else nextParams.delete("order");

    nextParams.delete("page");
    replaceParams(nextParams);
  }

  function handleClear() {
    replaceParams(new URLSearchParams());
  }

  const selectedCategory = searchParams.get("category") ?? "";

  return (
    <aside className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-zinc-950">Filters</h2>
        <button
          type="button"
          onClick={handleClear}
          className="text-sm font-semibold text-rose-600 hover:text-rose-700"
        >
          Clear
        </button>
      </div>

      <div className="mt-5">
        <label
          className="mb-2 block text-sm font-semibold text-zinc-800"
          htmlFor="category"
        >
          Category
        </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(event) => handleCategoryChange(event.target.value)}
          disabled={isPending}
          className="min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {formatCategoryName(category.name)}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold text-zinc-800">
            Min price
            <input
              name="minPrice"
              type="number"
              min="0"
              defaultValue={searchParams.get("minPrice") ?? ""}
              className="mt-2 min-h-11 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />
          </label>
          <label className="text-sm font-semibold text-zinc-800">
            Max price
            <input
              name="maxPrice"
              type="number"
              min="0"
              defaultValue={searchParams.get("maxPrice") ?? ""}
              className="mt-2 min-h-11 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />
          </label>
        </div>

        <label className="block text-sm font-semibold text-zinc-800">
          Sort by
          <select
            name="sortBy"
            defaultValue={searchParams.get("sortBy") ?? ""}
            className="mt-2 min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          >
            <option value="">Default</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
            <option value="title">Title</option>
            <option value="stock">Stock</option>
          </select>
        </label>

        <label className="block text-sm font-semibold text-zinc-800">
          Order
          <select
            name="order"
            defaultValue={searchParams.get("order") ?? ""}
            className="mt-2 min-h-11 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          >
            <option value="">Default</option>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>

        <button
          type="submit"
          disabled={isPending}
          className="min-h-11 w-full rounded-md bg-zinc-950 px-4 text-sm font-bold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {isPending ? "Applying..." : "Apply filters"}
        </button>
      </form>
    </aside>
  );
}

/*
BREAKDOWN

- FilterSidebar is a Client Component because category, price, and sort changes
  update the browser URL through useRouter.
- The component reads from useSearchParams so filter controls reflect refreshed
  or shared product URLs.
- Price and sort inputs are submitted together, while category changes instantly
  because category is a high-level browsing action.
- replaceParams centralizes URL navigation and avoids duplicating push logic.
*/
