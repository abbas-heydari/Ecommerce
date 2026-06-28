import Link from "next/link";
import type { Category } from "@/types/product";

interface CategoryCardProps {
  category: Category;
}

function formatCategoryName(name: string) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const label = formatCategoryName(category.name);

  return (
    <Link
      href={`/products?category=${encodeURIComponent(category.slug)}`}
      className="group rounded-[10px] border border-[#E5E7EB] bg-[#FFFFFF] p-4 transition-all duration-150 hover:border-[#6366F1] hover:bg-[#FAFAFA]"
      aria-label={`Browse ${label} products`}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-md bg-[#EEF2FF] text-lg font-semibold text-[#6366F1]">
          {label.charAt(0)}
        </span>
        <span className="text-[15px] font-semibold text-[#111827]">
          {label}
        </span>
      </div>
    </Link>
  );
}

/*
BREAKDOWN

- CategoryCard is a Server Component because it only renders a typed category
  link and does not need client-side state.
- formatCategoryName() turns DummyJSON slugs into readable labels for users.
- The category slug is encoded into the URL so category filters survive refresh
  and can be shared.
*/
