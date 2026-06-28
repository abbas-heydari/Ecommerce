import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/lib/api";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  const image = product.images[0] ?? product.thumbnail;

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      type: "website",
      images: [
        {
          url: image,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProduct(id);
  const image = product.images[0] ?? product.thumbnail;
  const discountedPrice =
    product.price - product.price * (product.discountPercentage / 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
      >
        Back to products
      </Link>

      <article className="mt-6 grid gap-8 lg:grid-cols-[1fr_420px]">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-zinc-200 bg-white">
          <Image
            src={image}
            alt={product.title}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-contain p-8"
          />
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
            {product.category}
          </p>
          <h1 className="mt-3 text-3xl font-black text-zinc-950">
            {product.title}
          </h1>
          <p className="mt-4 leading-7 text-zinc-600">{product.description}</p>

          <div className="mt-6 flex items-end gap-3">
            <p className="text-4xl font-black text-zinc-950">
              ${discountedPrice.toFixed(2)}
            </p>
            <p className="pb-1 text-sm text-zinc-500 line-through">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-md bg-amber-50 p-3">
              <dt className="font-semibold text-amber-800">Rating</dt>
              <dd className="mt-1 text-amber-900">{product.rating.toFixed(1)}</dd>
            </div>
            <div className="rounded-md bg-emerald-50 p-3">
              <dt className="font-semibold text-emerald-800">Stock</dt>
              <dd className="mt-1 text-emerald-900">{product.stock} units</dd>
            </div>
            <div className="rounded-md bg-cyan-50 p-3">
              <dt className="font-semibold text-cyan-800">Brand</dt>
              <dd className="mt-1 text-cyan-900">{product.brand}</dd>
            </div>
            <div className="rounded-md bg-rose-50 p-3">
              <dt className="font-semibold text-rose-800">Discount</dt>
              <dd className="mt-1 text-rose-900">
                {product.discountPercentage.toFixed(1)}%
              </dd>
            </div>
          </dl>

          <button
            type="button"
            className="mt-6 min-h-12 w-full rounded-md bg-emerald-600 px-5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            Add to cart
          </button>
        </div>
      </article>
    </div>
  );
}

/*
BREAKDOWN

- ProductDetailPage is a Server Component because it fetches one product and
  renders static product information without browser hooks.
- generateMetadata fetches the same product so title, description, and Open
  Graph image match the real item being viewed.
- params is awaited to match this Next version's App Router page convention.
- The main image is priority-loaded because it is the detail page's primary
  above-the-fold content.
*/
