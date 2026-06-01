import ProductCatalog from "../components/ProductCatalog";

export const dynamic = 'force-dynamic';

async function getProducts() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/products/', { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return <ProductCatalog products={products} />;
}
