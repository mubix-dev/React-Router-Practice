import { useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id == id);

  return (
    <div className="p-6">
      <img src={product.image} className="w-60" />
      <h1 className="text-2xl">{product.name}</h1>
      <p>{product.description}</p>
      <p className="font-bold">Rs {product.price}</p>
      <button className="bg-black text-white px-4 py-2 mt-2">
        Add to Cart
      </button>
    </div>
  );
}