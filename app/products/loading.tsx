import { ProductGridSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-3">
        <div className="h-4 w-40 animate-pulse rounded-md bg-zinc-200" />
        <div className="h-10 w-80 max-w-full animate-pulse rounded-md bg-zinc-200" />
        <div className="h-5 w-full max-w-xl animate-pulse rounded-md bg-zinc-200" />
      </div>

      <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="h-11 animate-pulse rounded-md bg-zinc-200" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-96 animate-pulse rounded-lg border border-zinc-200 bg-white" />
        <section className="space-y-4">
          <div className="h-7 w-32 animate-pulse rounded-md bg-zinc-200" />
          <ProductGridSkeleton count={12} />
        </section>
      </div>
    </div>
  );
}

/*
BREAKDOWN

- Products loading UI is a Server Component that matches the listing page:
  heading, search box, filter sidebar, and product grid.
- The sidebar skeleton preserves the two-column desktop layout while products
  stream in.
- ProductGridSkeleton uses the same card proportions as the real grid to reduce
  layout shift.
*/
