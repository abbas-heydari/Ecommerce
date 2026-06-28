import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const discountedPrice =
    product.price - product.price * (product.discountPercentage / 100);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md">
      <Link
        href={`/products/${product.id}`}
        aria-label={`View details for ${product.title}`}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-square bg-zinc-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className="object-contain p-5 transition duration-300 group-hover:scale-105"
          />
          {product.discountPercentage > 0 ? (
            <span className="absolute left-3 top-3 rounded-md bg-rose-600 px-2 py-1 text-xs font-bold text-white">
              {Math.round(product.discountPercentage)}% off
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-700">
              {product.category}
            </p>
            <h3 className="line-clamp-2 min-h-11 text-sm font-semibold leading-5 text-zinc-950">
              {product.title}
            </h3>
          </div>

          <div className="mt-auto flex items-end justify-between gap-3">
            <div>
              <p className="text-lg font-bold text-zinc-950">
                ${discountedPrice.toFixed(2)}
              </p>
              <p className="text-xs text-zinc-500 line-through">
                ${product.price.toFixed(2)}
              </p>
            </div>
            <div className="rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
              {product.rating.toFixed(1)} star
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

/*
BREAKDOWN

- ProductCard is a Server Component by default because it only renders product
  props and links to detail pages; there are no hooks or browser-only events.
- The outer article gives each product semantic structure, while the nested Link
  makes the whole card easy to open on touch and desktop devices.
- next/image is used with a configured remote host for responsive, optimized
  product thumbnails.
- Discount, rating, category, title, and pricing are derived from the typed
  Product contract, keeping display logic close to the UI it supports.
*/
