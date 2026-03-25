import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} alt="" className="w-full h-40 object-cover" />
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p>Rs {product.price}</p>
      <Link to={`/product/${product.id}`}>
        <button className="bg-black text-white px-4 py-2 mt-2">
          View
        </button>
      </Link>
    </div>
  );
}