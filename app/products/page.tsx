import Link from "next/link";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function Products() {
  const products = await getProducts();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-4">Produk Kami</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product: { id: number; name: string; price: number; description: string }) => (
          <div key={product.id} className="border p-4 rounded">
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p>Rp {product.price.toLocaleString()}</p>
            <p>{product.description}</p>
            <Link href="/contact" className="text-blue-600 hover:underline">Pesan Sekarang</Link>
          </div>
        ))}
      </div>
      {/* Tambah produk via admin sederhana - secure ini di prod */}
      <form action="/api/products" method="POST" className="mt-8">
        <h3 className="text-xl">Admin: Tambah Produk (demo only)</h3>
        <input name="name" placeholder="Nama Produk" className="border p-2 mr-2" />
        <input name="price" type="number" placeholder="Harga" className="border p-2 mr-2" />
        <input name="description" placeholder="Deskripsi" className="border p-2 mr-2" />
        <button type="submit" className="bg-primary text-white px-4 py-2 rounded">Tambah</button>
      </form>
    </div>
  );
}
