import { CategoryGridSkeleton, ProductGridSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="grid gap-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-zinc-200 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
        <div className="space-y-4">
          <div className="h-4 w-44 animate-pulse rounded-md bg-zinc-200" />
          <div className="h-12 w-full max-w-2xl animate-pulse rounded-md bg-zinc-200" />
          <div className="h-12 w-4/5 animate-pulse rounded-md bg-zinc-200" />
          <div className="h-5 w-full max-w-xl animate-pulse rounded-md bg-zinc-200" />
          <div className="h-11 w-36 animate-pulse rounded-md bg-zinc-200" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-lg bg-zinc-200"
            />
          ))}
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <div className="h-8 w-52 animate-pulse rounded-md bg-zinc-200" />
        <CategoryGridSkeleton />
      </section>

      <section className="mt-10 space-y-4">
        <div className="h-8 w-52 animate-pulse rounded-md bg-zinc-200" />
        <ProductGridSkeleton count={8} />
      </section>
    </div>
  );
}

/*
BREAKDOWN

- The root loading file is a Server Component by default and acts as the
  Suspense fallback for the homepage route segment.
- Skeleton blocks mirror the homepage hero, category grid, and product grid so
  users see stable page structure while data loads.
- Shared skeleton components keep repeated loading shapes consistent across
  route segments.
*/
