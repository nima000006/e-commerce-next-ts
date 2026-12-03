/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import db from "@/app/mockData/db.json";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = db.products.find((item) => String(item.id) === id);
  if (!product) notFound();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
      <p className="text-gray-700 mb-4">{product.brand}</p>
      <p className="text-lg font-semibold text-gray-800">
        Price: ${product.price}
      </p>
      <img
        src={product.image}
        alt={product.name}
        className="mt-6 w-full max-w-md rounded shadow"
      />
    </div>
  );
}
