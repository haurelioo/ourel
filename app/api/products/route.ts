import { NextRequest, NextResponse } from "next/server";

// In-memory database (ganti ke MongoDB untuk real use)
let products = [
  { id: 1, name: "PC Gaming Custom", price: 15000000, description: "Rakit sesuai kebutuhan, RTX 3060 + Ryzen 5" },
  { id: 2, name: "Casing Modifikasi", price: 500000, description: "Desain unik untuk setup gaming" },
  // Tambah lebih banyak
];
let nextId = 3;

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const name = formData.get("name") as string;
  const price = parseInt(formData.get("price") as string, 10);
  const description = formData.get("description") as string;

  if (!name || isNaN(price) || !description) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const newProduct = { id: nextId++, name, price, description };
  products.push(newProduct);
  return NextResponse.json(newProduct, { status: 201 });
}
