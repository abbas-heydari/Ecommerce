import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

interface ProductGridProps {
  products: Product[];
  priorityCount?: number;
}

export default function ProductGrid({
  products,
  priorityCount = 0,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold text-zinc-950">
          No products found
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          Try changing the search term or category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < priorityCount}
        />
      ))}
    </div>
  );
}

/*
BREAKDOWN

- ProductGrid is a Server Component because it receives already-fetched product
  data and renders a deterministic list.
- The empty state lives here so listing pages do not duplicate the same fallback
  copy and layout.
- priorityCount lets above-the-fold cards opt into eager image loading without
  making every image compete for bandwidth.
*/
