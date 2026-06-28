import CategoryCard from "@/components/CategoryCard";
import ProductGrid from "@/components/ProductGrid";
import { getCategories, getFeaturedProducts } from "@/lib/api";
import Link from "next/link";

export default async function Home() {
  const [categories, featuredProducts] = await Promise.all([
    getCategories(),
    getFeaturedProducts(8),
  ]);
  const visibleCategories = categories.slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-[#E5E7EB] lg:p-10">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#6366F1]">
            Fast marketplace catalog
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-normal text-[#111827] sm:text-5xl">
            Discover Ecommerce products by category, price, and search.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#6B7280]">
            A production-minded catalog experience powered by Server Components,
            typed API helpers, and DummyJSON product data.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex w-fit items-center rounded-lg bg-[#6366F1] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#4F46E5]"
          >
            Browse products
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-lg bg-[#FFFFFF] p-6 shadow-sm ring-1 ring-[#E5E7EB]">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#111827]">
              Shop by category
            </h2>
            <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.05em] text-[#374151]">
              Start with the departments customers scan most often.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-zinc-950">
              Featured products
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              High-rated products refreshed with ISR.
            </p>
          </div>
        </div>
        <ProductGrid products={featuredProducts} priorityCount={4} />
      </section>
    </div>
  );
}

/*
BREAKDOWN

- Home is a Server Component because it fetches categories and featured products
  before rendering the initial catalog page.
- Promise.all starts both requests together, reducing homepage wait time.
- CategoryCard and ProductGrid keep homepage sections focused on composition
  instead of repeating product/card markup.
- The featured section uses priority image loading for the first visible cards
  through ProductGrid.
*/
