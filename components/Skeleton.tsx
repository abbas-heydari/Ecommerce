interface ProductGridSkeletonProps {
  count?: number;
}

function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-zinc-200 ${className}`}
      aria-hidden="true"
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
      <SkeletonBlock className="aspect-square rounded-none" />
      <div className="space-y-3 p-4">
        <SkeletonBlock className="h-3 w-20" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-2/3" />
        <div className="flex items-end justify-between pt-2">
          <div className="space-y-2">
            <SkeletonBlock className="h-5 w-24" />
            <SkeletonBlock className="h-3 w-16" />
          </div>
          <SkeletonBlock className="h-7 w-16" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="Loading products"
    >
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function CategoryGridSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      aria-label="Loading categories"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-4"
        >
          <SkeletonBlock className="size-11" />
          <SkeletonBlock className="h-4 w-28" />
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]" aria-label="Loading product details">
      <SkeletonBlock className="aspect-square rounded-lg" />
      <div className="space-y-5">
        <SkeletonBlock className="h-4 w-28" />
        <SkeletonBlock className="h-9 w-4/5" />
        <SkeletonBlock className="h-5 w-full" />
        <SkeletonBlock className="h-5 w-5/6" />
        <SkeletonBlock className="h-10 w-40" />
        <SkeletonBlock className="h-12 w-full" />
      </div>
    </div>
  );
}

/*
BREAKDOWN

- Skeleton helpers are Server Components because loading files are server-rendered
  by default and these components do not need hooks.
- ProductCardSkeleton mirrors the ProductCard layout so loading does not cause a
  jarring layout shift when real data streams in.
- Grid and detail skeletons compose the smaller blocks, keeping route loading UI
  consistent across the catalog.
*/
