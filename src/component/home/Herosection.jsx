import React from "react";
import { FaArrowAltCircleRight, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Herosection() {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ================= LEFT CONTENT ================= */}
          <div>
            {/* Small title */}
            <p className="text-orange-500 font-bold text-lg mb-3">
              NEW COLLECTION
            </p>

            {/* Main title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Upgrade Your
              <span className="text-orange-500"> Digital </span>
              Lifestyle
            </h1>

            {/* Description */}
            <p className="mt-5 text-gray-300 text-lg leading-relaxed max-w-xl">
              Discover the latest laptops, smartphones, accessories, and
              computer products at great prices. Everything you need for your
              digital lifestyle in one place.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => navigate("/shop")}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600
                text-white px-6 py-3 rounded-full font-bold text-lg
                transition duration-300 hover:scale-105"
              >
                Shop Now
                <FaArrowAltCircleRight />
              </button>

              <button
                onClick={() => navigate("/about")}
                className="flex items-center gap-2 border border-orange-500
                text-orange-500 hover:bg-orange-500 hover:text-white
                px-6 py-3 rounded-full font-bold text-lg
                transition duration-300"
              >
                About Us
                <FaArrowAltCircleRight />
              </button>
            </div>

            {/* ================= STATS ================= */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-10">

              {/* Rating */}
              <div>
                <h3 className="text-white text-xl font-bold">
                  4.9/5
                </h3>

                <div className="flex items-center gap-1 mt-1">
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                  <FaStar className="text-orange-500" />
                </div>

                <p className="text-gray-400 text-sm mt-1">
                  Customer Rating
                </p>
              </div>

              {/* Customers */}
              <div>
                <h3 className="text-white text-xl font-bold">
                  99K+
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  Happy Customers
                </p>
              </div>

              {/* Products */}
              <div>
                <h3 className="text-white text-xl font-bold">
                  500+
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  Products
                </p>
              </div>

              {/* Brands */}
              <div>
                <h3 className="text-white text-xl font-bold">
                  50+
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  Trusted Brands
                </p>
              </div>

            </div>
          </div>

          {/* ================= RIGHT IMAGE ================= */}
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-orange-500/20">
              <img
                src="https://i.pinimg.com/1200x/d2/35/4c/d2354c4bb3bcb356a64d97479c5b2090.jpg"
                alt="Latest technology products"
                className="w-full h-[350px] sm:h-[450px] lg:h-[500px] object-cover
                transition duration-500 hover:scale-105"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              {/* Image label */}
              <div className="absolute bottom-6 left-6">
                <p className="text-orange-400 font-bold">
                  TECHSHOP
                </p>

                <h2 className="text-white text-2xl font-bold">
                  Latest Technology
                </h2>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Herosection;