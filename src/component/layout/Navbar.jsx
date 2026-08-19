
import React, { useState } from "react";
import {
  FaSearch,
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
  FaChevronDown,
} from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const categories = [
    {
      name: "Laptops",
      path: "/category/laptop",
    },
    {
      name: "Smartphones",
      path: "/category/smartphone",
    },
    {
      name: "Tablets",
      path: "/category/tablet",
    },
    {
      name: "Monitors",
      path: "/category/monitor",
    },
    {
      name: "Accessories",
      path: "/category/accessories",
    },
  ];

  const handleSearch = (e) => {
    e?.preventDefault();

    if (!search.trim()) return;

    navigate(`/products?search=${encodeURIComponent(search.trim())}`);

    setSearch("");
    setOpenMenu(false);
  };

  const closeMobileMenu = () => {
    setOpenMenu(false);
  };

  const navLinkClass = ({ isActive }) =>
    `relative transition duration-200 ${
      isActive
        ? "font-semibold text-blue-400"
        : "text-gray-300 hover:text-blue-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full bg-gray-950 text-white shadow-lg">
      {/* =========================
          TOP NAVBAR
      ========================== */}
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="shrink-0"
        >
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-blue-500">Tech</span>
            <span className="text-white">Shop</span>
          </h1>
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="mx-auto hidden max-w-2xl flex-1 md:flex"
        >
          <div className="flex w-full overflow-hidden rounded-xl bg-white shadow-sm">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, brands..."
              className="w-full px-4 py-3 text-sm text-gray-800 outline-none"
            />

            <button
              type="submit"
              className="flex items-center justify-center bg-blue-600 px-6 text-white transition hover:bg-blue-700"
            >
              <FaSearch />
            </button>
          </div>
        </form>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 md:flex">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="group relative"
            title="Wishlist"
          >
            <FaHeart className="text-xl transition group-hover:text-red-400" />

            <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-semibold">
              2
            </span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="group relative"
            title="Shopping Cart"
          >
            <FaShoppingCart className="text-xl transition group-hover:text-blue-400" />

            <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[11px] font-semibold">
              3
            </span>
          </Link>

          {/* User */}
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-xl border border-gray-700 px-4 py-2.5 text-sm font-medium transition hover:border-blue-500 hover:bg-blue-600"
          >
            <FaUser />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpenMenu(!openMenu)}
          className="ml-auto rounded-lg p-2 text-xl transition hover:bg-gray-800 md:hidden"
          aria-label="Toggle menu"
        >
          {openMenu ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* =========================
          MOBILE SEARCH
      ========================== */}
      <div className="px-4 pb-4 sm:px-6 md:hidden">
        <form onSubmit={handleSearch}>
          <div className="flex overflow-hidden rounded-xl bg-white">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full px-4 py-3 text-sm text-gray-800 outline-none"
            />

            <button
              type="submit"
              className="bg-blue-600 px-5 text-white transition hover:bg-blue-700"
            >
              <FaSearch />
            </button>
          </div>
        </form>
      </div>

      {/* =========================
          DESKTOP NAVIGATION
      ========================== */}
      <div className="hidden border-t border-gray-800 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-7 px-6 py-3">

          <NavLink
            to="/"
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={navLinkClass}
          >
            All Products
          </NavLink>

          {/* Categories */}
          <div className="group relative">

            <button className="flex items-center gap-2 text-gray-300 transition hover:text-blue-400">
              Categories
              <FaChevronDown className="text-xs transition group-hover:rotate-180" />
            </button>

            <div className="invisible absolute left-1/2 top-full w-52 -translate-x-1/2 translate-y-2 rounded-xl border border-gray-700 bg-gray-900 p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              {categories.map((category) => (
                <NavLink
                  key={category.path}
                  to={category.path}
                  className="block rounded-lg px-4 py-2.5 text-sm text-gray-300 transition hover:bg-gray-800 hover:text-blue-400"
                >
                  {category.name}
                </NavLink>
              ))}

            </div>
          </div>

          {/* Flash Sale */}
          <NavLink
            to="/flash-sale"
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 font-semibold transition ${
                isActive
                  ? "bg-red-500 text-white"
                  : "text-red-400 hover:bg-red-500/10 hover:text-red-300"
              }`
            }
          >
            Flash Sale
          </NavLink>
        </div>
      </div>

      {/* =========================
          MOBILE MENU
      ========================== */}
      {openMenu && (
        <div className="border-t border-gray-800 bg-gray-950 px-4 py-5 md:hidden">

          <div className="flex flex-col gap-1">

            <NavLink
              to="/"
              onClick={closeMobileMenu}
              className="rounded-lg px-3 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-blue-400"
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={closeMobileMenu}
              className="rounded-lg px-3 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-blue-400"
            >
              All Products
            </NavLink>

            {/* Mobile Categories */}
            <div className="mt-2 border-t border-gray-800 pt-3">

              <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Categories
              </p>

              {categories.map((category) => (
                <NavLink
                  key={category.path}
                  to={category.path}
                  onClick={closeMobileMenu}
                  className="block rounded-lg px-3 py-3 text-gray-300 transition hover:bg-gray-800 hover:text-blue-400"
                >
                  {category.name}
                </NavLink>
              ))}

            </div>

            {/* Flash Sale */}
            <NavLink
              to="/flash-sale"
              onClick={closeMobileMenu}
              className="mt-2 rounded-lg px-3 py-3 font-semibold text-red-400 transition hover:bg-red-500/10"
            >
              🔥 Flash Sale
            </NavLink>

            {/* Mobile Actions */}
            <div className="mt-3 border-t border-gray-800 pt-3">

              <Link
                to="/wishlist"
                onClick={closeMobileMenu}
                className="flex items-center justify-between rounded-lg px-3 py-3 transition hover:bg-gray-800"
              >
                <span className="flex items-center gap-3">
                  <FaHeart className="text-red-400" />
                  Wishlist
                </span>

                <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs">
                  2
                </span>
              </Link>

              <Link
                to="/cart"
                onClick={closeMobileMenu}
                className="flex items-center justify-between rounded-lg px-3 py-3 transition hover:bg-gray-800"
              >
                <span className="flex items-center gap-3">
                  <FaShoppingCart className="text-blue-400" />
                  Cart
                </span>

                <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs">
                  3
                </span>
              </Link>

              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-medium transition hover:bg-blue-700"
              >
                <FaUser />
                Login
              </Link>

            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;