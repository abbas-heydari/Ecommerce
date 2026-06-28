import type {
  Category,
  Product,
  ProductFilters,
  ProductsResponse,
} from "@/types/product";

const API_BASE_URL = "https://dummyjson.com";
const DEFAULT_LIMIT = 12;

type FetchCacheOptions =
  | { cache: "force-cache" }
  | { next: { revalidate: number } };

async function fetchFromDummyJson<T>(
  path: string,
  cacheOptions: FetchCacheOptions,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, cacheOptions);

  if (!response.ok) {
    throw new Error(
      `DummyJSON request failed: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as T;
}

function toQueryString(params: Record<string, string | number | undefined>) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const queryString = searchParams.toString();

  return queryString ? `?${queryString}` : "";
}

function applyPriceFilters(
  response: ProductsResponse,
  filters: ProductFilters,
): ProductsResponse {
  if (filters.minPrice === undefined && filters.maxPrice === undefined) {
    return response;
  }

  const products = response.products.filter((product) => {
    const aboveMin =
      filters.minPrice === undefined || product.price >= filters.minPrice;
    const belowMax =
      filters.maxPrice === undefined || product.price <= filters.maxPrice;

    return aboveMin && belowMax;
  });

  return {
    ...response,
    products,
    total: products.length,
  };
}

export async function getProducts(
  filters: ProductFilters = {},
): Promise<ProductsResponse> {
  const limit = filters.limit ?? DEFAULT_LIMIT;
  const skip = filters.skip ?? 0;
  const queryString = toQueryString({
    q: filters.search,
    limit,
    skip,
    sortBy: filters.sortBy,
    order: filters.order,
  });

  const path = filters.category
    ? `/products/category/${encodeURIComponent(filters.category)}${toQueryString({
        limit,
        skip,
        sortBy: filters.sortBy,
        order: filters.order,
      })}`
    : filters.search
      ? `/products/search${queryString}`
      : `/products${queryString}`;

  const response = await fetchFromDummyJson<ProductsResponse>(path, {
    next: { revalidate: 60 },
  });

  return applyPriceFilters(response, filters);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const response = await fetchFromDummyJson<ProductsResponse>(
    `/products?limit=${limit}&sortBy=rating&order=desc`,
    { next: { revalidate: 60 } },
  );

  return response.products;
}

export async function getProduct(id: string): Promise<Product> {
  return fetchFromDummyJson<Product>(`/products/${encodeURIComponent(id)}`, {
    next: { revalidate: 60 },
  });
}

export async function getCategories(): Promise<Category[]> {
  return fetchFromDummyJson<Category[]>("/products/categories", {
    cache: "force-cache",
  });
}

export async function getProductsByCategory(
  category: string,
  filters: Omit<ProductFilters, "category"> = {},
): Promise<ProductsResponse> {
  return getProducts({ ...filters, category });
}

export async function searchProducts(
  search: string,
  filters: Omit<ProductFilters, "search"> = {},
): Promise<ProductsResponse> {
  return getProducts({ ...filters, search });
}

/*
BREAKDOWN

- API_BASE_URL keeps the external service in one place so endpoint helpers stay
  small and consistent.
- fetchFromDummyJson<T>() is the only low-level fetch wrapper. It uses a generic
  return type, checks response.ok, and accepts explicit Next.js cache options.
- toQueryString() builds safe URL query strings with URLSearchParams instead of
  manual string concatenation.
- applyPriceFilters() handles price filters locally because DummyJSON does not
  expose min/max price query parameters for products.
- getProducts() is the primary listing helper. It switches between the all,
  search, and category endpoints while preserving pagination and sorting.
- getFeaturedProducts(), getProduct(), getCategories(), getProductsByCategory(),
  and searchProducts() are focused helpers for pages/components that need a
  more specific data shape.
*/
