const BASE_URL = 'https://fakestoreapi.com';

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export async function fetchProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  return handleResponse(res);
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  return handleResponse(res);
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  return handleResponse(res);
}
