import React from "react";
import {
  FaStar,
  FaCartPlus,
  FaHeart,
  FaEye,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Productcard({ product }) {
  const navigate = useNavigate();

  // Calculate discount
  const discount = Math.round(
    ((product.originalprice - product.price) /
      product.originalprice) *
      100
  );

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* ================= IMAGE ================= */}
      <div className="relative overflow-hidden">

        <img
          onClick={() => navigate(`/product/${product.id}`)}
          src={product.imgs[0]}
          alt={product.name}
          className="h-65 w-full cursor-pointer object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Discount */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}

        {/* Flash Sale */}
        {product.flashsale && (
          <span className="absolute right-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
            🔥 Flash Sale
          </span>
        )}

        {/* Bestseller */}
        {product.bestseller && !product.flashsale && (
          <span className="absolute right-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
            Best Seller
          </span>
        )}

        {/* Hover buttons */}
        <div className="absolute bottom-3 left-0 flex w-full justify-center gap-3 opacity-0 transition duration-300 group-hover:opacity-100">

          <button
            onClick={() =>
              navigate(`/product/${product.id}`)
            }
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition hover:bg-blue-600 hover:text-white"
          >
            <FaEye />
          </button>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-500 hover:text-white"
          >
            <FaHeart />
          </button>

        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="p-4">

        {/* Category */}
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
          {product.category}
        </p>

        {/* Brand */}
        <p className="text-sm font-semibold text-blue-600">
          {product.brand}
        </p>

        {/* Product Name */}
        <h2
          onClick={() =>
            navigate(`/product/${product.id}`)
          }
          className="mt-1 cursor-pointer truncate text-lg font-bold text-gray-800 transition hover:text-blue-600"
        >
          {product.name}
        </h2>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1">

          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              className={
                star <= Math.round(product.rating)
                  ? "text-yellow-400"
                  : "text-gray-300"
              }
            />
          ))}

          <span className="ml-1 text-sm text-gray-500">
            ({product.rating})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">

          <span className="text-xl font-bold text-blue-700">
            ${product.price}
          </span>

          {product.originalprice && (
            <del className="text-sm text-gray-400">
              ${product.originalprice}
            </del>
          )}

        </div>

        {/* Stock */}
        <div className="mt-2">

          {product.stock > 0 ? (
            <p className="text-sm font-medium text-green-600">
              ✓ {product.stock} in stock
            </p>
          ) : (
            <p className="text-sm font-medium text-red-600">
              ✕ Out of stock
            </p>
          )}

        </div>

        {/* Add Cart */}
        <button
          disabled={product.stock <= 0}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-bold transition ${
            product.stock > 0
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "cursor-not-allowed bg-gray-300 text-gray-500"
          }`}
        >
          <FaCartPlus />

          {product.stock > 0
            ? "Add to Cart"
            : "Out of Stock"}
        </button>

      </div>
    </div>
  );
}

export default Productcard;