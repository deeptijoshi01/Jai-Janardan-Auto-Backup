import type {
  Brand,
  BrandCategoryType,
  Category,
  VehicleCategoryType,
} from "../types/categoryBrand";
import { API_BASE_URL } from "../config/api";

interface CategoriesResponse {
  success: boolean;
  message?: string;
  categories?: Category[];
}

interface BrandsResponse {
  success: boolean;
  message?: string;
  brands?: Brand[];
}

let pendingCategoriesRequest: Promise<Category[]> | null = null;
const pendingBrandRequests = new Map<string, Promise<Brand[]>>();

export function fetchCategories(): Promise<Category[]> {
  if (pendingCategoriesRequest) return pendingCategoriesRequest;

  const request = (async () => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    const data = (await response.json().catch(() => null)) as CategoriesResponse | null;
    if (!response.ok || !data?.success || !Array.isArray(data.categories)) {
      throw new Error(data?.message || "Unable to load categories.");
    }
    return data.categories;
  })();

  pendingCategoriesRequest = request;
  void request.then(
    () => {
      if (pendingCategoriesRequest === request) pendingCategoriesRequest = null;
    },
    () => {
      if (pendingCategoriesRequest === request) pendingCategoriesRequest = null;
    }
  );
  return request;
}

export function fetchBrands(
  category?: VehicleCategoryType | BrandCategoryType,
  includeInactive = false
): Promise<Brand[]> {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (includeInactive) params.set("includeInactive", "true");
  const query = params.toString();

  const pendingRequest = pendingBrandRequests.get(query);
  if (pendingRequest) return pendingRequest;

  const request = (async () => {
    const response = await fetch(`${API_BASE_URL}/brands${query ? `?${query}` : ""}`);
    const data = (await response.json().catch(() => null)) as BrandsResponse | null;
    if (!response.ok || !data?.success || !Array.isArray(data.brands)) {
      throw new Error(data?.message || "Unable to load brands.");
    }
    return data.brands;
  })();

  pendingBrandRequests.set(query, request);
  void request.then(
    () => {
      if (pendingBrandRequests.get(query) === request) {
        pendingBrandRequests.delete(query);
      }
    },
    () => {
      if (pendingBrandRequests.get(query) === request) {
        pendingBrandRequests.delete(query);
      }
    }
  );
  return request;
}
