import { Suspense } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import { ProductGridSkeleton } from "@/components/Skeleton";
import { getCategories, getProducts } from "@/lib/api";
import type { ProductFilters, ProductSortField, SortOrder } from "@/types/product";

type ProductsPageSearchParams = Promise<{
  q?: string | string[];
  category?: string | string[];
  minPrice?: string | string[];
  maxPrice?: string | string[];
  sortBy?: string | string[];
  order?: string | string[];
  page?: string | string[];
}>;

interface ProductsPageProps {
  searchParams: ProductsPageSearchParams;
}

const PAGE_SIZE = 12;
const SORT_FIELDS: ProductSortField[] = ["title", "price", "rating", "stock"];
const SORT_ORDERS: SortOrder[] = ["asc", "desc"];

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function parseNumberParam(value: string | string[] | undefined) {
  const parsed = Number(firstParam(value));

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function parseFilters(
  params: Awaited<ProductsPageSearchParams>,
): ProductFilters {
  const page = Math.max(Number(firstParam(params.page) ?? "1"), 1);
  const sortBy = firstParam(params.sortBy);
  const order = firstParam(params.order);

  return {
    search: firstParam(params.q),
    category: firstParam(params.category),
    minPrice: parseNumberParam(params.minPrice),
    maxPrice: parseNumberParam(params.maxPrice),
    sortBy: SORT_FIELDS.includes(sortBy as ProductSortField)
      ? (sortBy as ProductSortField)
      : undefined,
    order: SORT_ORDERS.includes(order as SortOrder)
      ? (order as SortOrder)
      : undefined,
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const filters = parseFilters(resolvedSearchParams);
  const [categories, productsResponse] = await Promise.all([
    getCategories(),
    getProducts(filters),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Product catalog
        </p>
        <h1 className="mt-2 text-3xl font-black text-zinc-950 sm:text-4xl">
          Browse SnappStore products
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
          Search and filter DummyJSON products with URL-based state that survives
          refreshes and can be shared.
        </p>
      </div>

      <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <Suspense fallback={<div className="h-11 animate-pulse rounded-md bg-zinc-200" />}>
          <SearchBar />
        </Suspense>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Suspense fallback={<div className="h-80 animate-pulse rounded-lg bg-zinc-200" />}>
          <FilterSidebar categories={categories} />
        </Suspense>
        <section aria-labelledby="products-heading">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="products-heading" className="text-lg font-bold text-zinc-950">
              {productsResponse.total} products
            </h2>
          </div>
          <Suspense fallback={<ProductGridSkeleton count={PAGE_SIZE} />}>
            <ProductGrid products={productsResponse.products} priorityCount={4} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}

/*
BREAKDOWN

- ProductsPage is a Server Component because it fetches products/categories and
  renders the initial results from URL search params.
- searchParams is awaited because this Next version exposes route params as
  promises in App Router pages.
- parseFilters normalizes URL strings into typed ProductFilters before calling
  lib/api.ts.
- SearchBar and FilterSidebar are isolated Client Components for URL updates,
  while the page remains server-rendered for data fetching.
*/
