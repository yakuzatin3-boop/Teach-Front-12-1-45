import React from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  const [openMenu, setOpenMenu] = React.useState(false);

  return (
    <nav className="w-full bg-gray-900 text-white shadow-lg">
      {/* Main Navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-2xl font-bold">
            <span className="text-blue-500">Tech</span>
            <span className="text-white">Shop</span>
          </h1>
        </Link>

        {/* Search */}
        <div className="hidden flex-1 md:block">
          <div className="mx-auto flex max-w-2xl items-center overflow-hidden rounded-lg bg-white">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-3 text-gray-700 outline-none"
            />

            <button className="bg-blue-600 px-5 py-3 transition hover:bg-blue-700">
              <FaSearch />
            </button>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 md:flex">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative transition hover:text-blue-400"
          >
            <FaHeart className="text-xl" />

            <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs">
              2
            </span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative transition hover:text-blue-400"
          >
            <FaShoppingCart className="text-xl" />

            <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs">
              3
            </span>
          </Link>

          {/* Login */}
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-lg border border-gray-600 px-4 py-2 transition hover:border-blue-500 hover:bg-blue-600"
          >
            <FaUser />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="text-xl md:hidden"
        >
          {openMenu ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Search Mobile */}
      <div className="px-6 pb-4 md:hidden">
        <div className="flex overflow-hidden rounded-lg bg-white">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-3 text-gray-700 outline-none"
          />

          <button className="bg-blue-600 px-5 text-white">
            <FaSearch />
          </button>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="hidden border-t border-gray-800 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-6 py-3 text-sm">

          <Link
            to="/"
            className="transition hover:text-blue-400"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="transition hover:text-blue-400"
          >
            All Products
          </Link>

          <Link
            to="/category/laptop"
            className="transition hover:text-blue-400"
          >
            Laptops
          </Link>

          <Link
            to="/category/smartphone"
            className="transition hover:text-blue-400"
          >
            Smartphones
          </Link>

          <Link
            to="/category/tablet"
            className="transition hover:text-blue-400"
          >
            Tablets
          </Link>

          <Link
            to="/category/monitor"
            className="transition hover:text-blue-400"
          >
            Monitors
          </Link>

          <Link
            to="/category/accessories"
            className="transition hover:text-blue-400"
          >
            Accessories
          </Link>

          <Link
            to="/flash-sale"
            className="font-semibold text-red-400 transition hover:text-red-300"
          >
            🔥 Flash Sale
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="border-t border-gray-800 px-6 py-5 md:hidden">

          <div className="flex flex-col gap-4">

            <Link to="/" className="hover:text-blue-400">
              Home
            </Link>

            <Link to="/products" className="hover:text-blue-400">
              All Products
            </Link>

            <Link to="/category/laptop" className="hover:text-blue-400">
              Laptops
            </Link>

            <Link to="/category/smartphone" className="hover:text-blue-400">
              Smartphones
            </Link>

            <Link to="/category/tablet" className="hover:text-blue-400">
              Tablets
            </Link>

            <Link to="/category/monitor" className="hover:text-blue-400">
              Monitors
            </Link>

            <Link to="/category/accessories" className="hover:text-blue-400">
              Accessories
            </Link>

            <Link
              to="/wishlist"
              className="flex items-center gap-3"
            >
              <FaHeart />
              Wishlist
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-3"
            >
              <FaShoppingCart />
              Cart
            </Link>

            <Link
              to="/login"
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2"
            >
              <FaUser />
              Login
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;