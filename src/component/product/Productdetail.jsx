import React from "react";
import { useParams } from "react-router-dom";
import { ProductData } from "../../data/ProductData";
import Productcard from "./Productcard";

function Productdetail() {
  const { id } = useParams();

  // Find current product
  const product = ProductData.find(
    (item) => item.id === Number(id)
  );

  // Product not found
  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-xl font-semibold">
          Product not found
        </h2>
      </div>
    );
  }

  // Related products by brand
  const relatedProducts = ProductData.filter(
    (item) =>
      item.brand === product.brand &&
      item.id !== product.id
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* ================= PRODUCT DETAIL ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT - IMAGE */}
        <div>
          <div className="bg-gray-100 rounded-2xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[500px] object-contain"
            />
          </div>
        </div>

        {/* RIGHT - PRODUCT INFORMATION */}
        <div className="space-y-5">

          {/* Brand */}
          <p className="text-gray-500">
            Brand:{" "}
            <span className="font-semibold text-gray-800">
              {product.brand}
            </span>
          </p>

          {/* Name */}
          <h1 className="text-3xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="text-yellow-500">
              ★★★★★
            </span>

            <span className="text-gray-500">
              ({product.rating || 0} Reviews)
            </span>
          </div>

          {/* Price */}
          <div className="text-3xl font-bold text-red-500">
            ${product.price}
          </div>

          {/* Stock */}
          <div>
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium">
                In Stock
              </span>
            ) : (
              <span className="text-red-600 font-medium">
                Out of Stock
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-7">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="font-medium">
              Quantity:
            </span>

            <div className="flex border rounded-lg">
              <button className="px-4 py-2 hover:bg-gray-100">
                -
              </button>

              <span className="px-5 py-2 border-x">
                1
              </span>

              <button className="px-4 py-2 hover:bg-gray-100">
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              className="px-6 py-3 bg-gray-900 text-white rounded-lg
                         hover:bg-gray-700 transition"
            >
              Add to Cart
            </button>

            <button
              className="px-6 py-3 bg-red-500 text-white rounded-lg
                         hover:bg-red-600 transition"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* ================= DESCRIPTION ================= */}
      <div className="mt-16">

        <div className="border-b">
          <h2 className="text-2xl font-bold pb-4">
            Description
          </h2>
        </div>

        <p className="text-gray-600 leading-8 mt-6">
          {product.description}
        </p>
      </div>

      {/* ================= SPECIFICATIONS ================= */}
      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-6">
          Specifications
        </h2>

        {product.specifications && (
          <div className="border rounded-xl overflow-hidden">

            {Object.entries(product.specifications).map(
              ([key, value]) => (
                <div
                  key={key}
                  className="grid grid-cols-2 border-b last:border-b-0"
                >
                  <div className="bg-gray-100 px-5 py-4 font-semibold capitalize">
                    {key}
                  </div>

                  <div className="px-5 py-4 text-gray-600">
                    {value}
                  </div>
                </div>
              )
            )}

          </div>
        )}
      </div>

      {/* ================= RELATED PRODUCTS ================= */}
      <div className="mt-16">

        <h2 className="text-2xl font-bold mb-8">
          Related Products
        </h2>

        {relatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {relatedProducts.map((item) => (
              <Productcard
                key={item.id}
                product={item}
              />
            ))}

          </div>
        ) : (
          <p className="text-gray-500">
            No related products found.
          </p>
        )}

      </div>

    </div>
  );
}

export default Productdetail;