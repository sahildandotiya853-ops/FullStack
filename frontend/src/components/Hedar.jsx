import React from "react";
import { Link } from "react-router-dom";

const Headar = ({ data, logout, cartCount = 0, wishlistCount = 0 }) => {
  return (
    <header
      className="sticky top-4 z-50 mx-auto mb-10 flex max-w-7xl flex-wrap
                 items-center justify-between gap-6 rounded-3xl
                 bg-white/70 backdrop-blur-xl px-6 py-4
                 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)]
                 ring-1 ring-black/5"
    >
      {/* LEFT */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div
          className="group flex h-12 w-12 items-center justify-center
                     rounded-2xl bg-gradient-to-br from-indigo-500
                     via-blue-500 to-cyan-400 text-white text-xl font-black
                     shadow-lg transition-all hover:scale-110"
        >
          <span className="transition-transform group-hover:rotate-12">
            L
          </span>
        </div>

        {/* Greeting */}
        {data ? (
          <div>
            <h1 className="text-lg md:text-2xl font-extrabold text-slate-800">
              Welcome back,{" "}
              <span
                className="bg-gradient-to-r from-indigo-600 via-blue-600
                           to-cyan-500 bg-clip-text text-transparent"
              >
                {data.name}
              </span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500">
              Let’s find something amazing today ✨
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="h-5 w-36 rounded bg-slate-200 animate-pulse" />
            <div className="h-3 w-24 rounded bg-slate-200 animate-pulse" />
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        {/* Wishlist */}
        <Link
          to="/wishlist"
          className="relative flex items-center gap-2 rounded-2xl
                     bg-slate-600 px-4 py-2.5 text-sm font-semibold
                     text-pink-600 ring-1 ring-pink-200
                     transition-all hover:bg-indigo-600
                     hover:text-white active:scale-95"
        >
          ❤️
          {wishlistCount > 0 && (
            <span
              className="absolute -top-2 -right-2 flex h-5 w-5
                         items-center justify-center rounded-full
                         bg-pink-600 text-xs font-bold text-white"
            >
              {wishlistCount}
            </span>
          )}
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative flex items-center gap-2 rounded-2xl
                     bg-slate-600 px-4 py-2.5 text-sm font-semibold
                     text-white shadow-md transition-all
                     hover:bg-indigo-600 active:scale-95"
        >
          🛒
          {cartCount > 0 && (
            <span
              className="absolute -top-2 -right-2 flex h-5 w-5
                         items-center justify-center rounded-full
                         bg-red-500 text-xs font-bold text-white"
            >
              {cartCount}
            </span>
          )}
        </Link>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-2xl
                     bg-slate-600 px-4 py-2.5 text-sm font-semibold
                     text-red-600 ring-1 ring-red-200
                     transition-all hover:bg-indigo-600
                     hover:text-white active:scale-95"
        >
          ⎋
        </button>
      </div>
    </header>
  );
};

export default Headar;
