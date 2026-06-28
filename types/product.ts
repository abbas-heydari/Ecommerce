export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: ProductSortField;
  order?: SortOrder;
  limit?: number;
  skip?: number;
}

export interface ProductSearchParams {
  q?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sortBy?: ProductSortField;
  order?: SortOrder;
  page?: string;
}

export type ProductSortField = "title" | "price" | "rating" | "stock";

export type SortOrder = "asc" | "desc";

/*
BREAKDOWN

- Product mirrors the product objects returned by DummyJSON and is the main
  contract used by cards, grids, detail pages, and metadata generation.
- ProductsResponse describes the paginated `/products` response so lib/api.ts
  can return typed data instead of an unstructured JSON object.
- Category matches DummyJSON category entries and keeps the homepage category
  grid independent from product listing data.
- ProductFilters is the normalized server-side query shape for API helpers:
  numeric values are already parsed, so fetch builders do not need to guess.
- ProductSearchParams represents URL search params as strings because
  `useSearchParams()` and App Router page `searchParams` expose URL values,
  not parsed numbers.
- ProductSortField and SortOrder constrain sorting to known safe values, which
  prevents accidental unsupported query strings from leaking into API calls.
*/
