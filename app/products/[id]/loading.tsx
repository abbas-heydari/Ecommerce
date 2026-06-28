import { ProductDetailSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-5 w-32 animate-pulse rounded-md bg-zinc-200" />
      <ProductDetailSkeleton />
    </div>
  );
}

/*
BREAKDOWN

- Product detail loading is a Server Component because route loading files do
  not need client hooks.
- ProductDetailSkeleton mirrors the image column and purchase panel, keeping the
  detail page dimensions stable while the product fetch resolves.
*/
