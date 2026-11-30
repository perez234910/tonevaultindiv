import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "../config.js";

function headers() {
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: "Bearer " + SUPABASE_PUBLISHABLE_KEY,
  };
}

async function getJson(url) {
  const res = await fetch(url, { headers: headers() });
  if (!res.ok) {
    throw new Error("Could not load products (" + res.status + ")");
  }
  return res.json();
}

export async function listProducts({ q, category } = {}) {
  const params = new URLSearchParams();
  params.set("select", "id,sku,name,category,price,stock,image_url");
  params.set("order", "name");
  if (q) {
    const needle = String(q).replace(/[*(),]/g, "");
    params.set("name", "ilike.*" + needle + "*");
  }
  if (category) {
    const brand = String(category).replace(/[*(),]/g, "");
    params.set("category", "eq." + brand);
  }
  return getJson(SUPABASE_URL + "/rest/v1/products?" + params.toString());
}

export async function listFeatured() {
  const params = new URLSearchParams();
  params.set("select", "id,sku,name,category,price,stock,image_url");
  params.set("order", "price.desc");
  params.set("limit", "3");
  return getJson(SUPABASE_URL + "/rest/v1/products?" + params.toString());
}

export async function getProduct(id) {
  const safeId = encodeURIComponent(String(id));
  return getJson(
    SUPABASE_URL + "/rest/v1/products?select=*&id=eq." + safeId
  );
}
