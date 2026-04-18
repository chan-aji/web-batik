import type { BatikCategory, BatikProduct, BrandSettings, OrderLog, ProductImage } from "@/lib/admin-types";

const sessionKey = "mahadi.admin.session";

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    }
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({ error: "Request gagal." }));
    throw new Error(payload.error || "Request gagal.");
  }

  return response.json() as Promise<T>;
}

export function getAdminSession() {
  return typeof window !== "undefined" ? window.localStorage.getItem(sessionKey) === "true" : false;
}

export function setAdminSession(isLoggedIn: boolean) {
  if (typeof window === "undefined") return;
  if (isLoggedIn) {
    window.localStorage.setItem(sessionKey, "true");
  } else {
    window.localStorage.removeItem(sessionKey);
  }
}

export function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

export async function getClientProducts() {
  return requestJson<BatikProduct[]>("/api/products");
}

export async function getClientProduct(id: string) {
  return requestJson<BatikProduct>(`/api/products/${id}`);
}

export async function createClientProduct(payload: unknown) {
  return requestJson<BatikProduct>("/api/products", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateClientProduct(id: string, payload: unknown) {
  return requestJson<BatikProduct>(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export async function deleteClientProduct(id: string) {
  return requestJson<{ ok: true }>(`/api/products/${id}`, { method: "DELETE" });
}

export async function getClientCategories() {
  return requestJson<BatikCategory[]>("/api/categories");
}

export async function createClientCategory(payload: unknown) {
  return requestJson<BatikCategory>("/api/categories", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateClientCategory(id: string, payload: unknown) {
  return requestJson<BatikCategory>(`/api/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export async function deleteClientCategory(id: string) {
  return requestJson<{ ok: true }>(`/api/categories/${id}`, { method: "DELETE" });
}

export async function getClientMediaAssets() {
  return requestJson<ProductImage[]>("/api/media");
}

export async function getClientOrders() {
  return requestJson<OrderLog[]>("/api/orders");
}

export async function getClientSettings() {
  return requestJson<BrandSettings>("/api/settings");
}

export async function saveClientSettings(payload: BrandSettings) {
  return requestJson<BrandSettings>("/api/settings", {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}
