import React from "react";
import { Link } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";

const Header = ({ data, logout, cartCount = 0, wishlistCount = 0 }) => {
  return (
    <header
      className="sticky top-4 z-50 mx-auto mb-10 flex max-w-7xl
                 items-center justify-between rounded-3xl
                 bg-white/70 dark:bg-slate-900/70
                 backdrop-blur-xl px-6 py-4
                 shadow-lg ring-1 ring-black/5 dark:ring-white/10"
    >
      {/* Logo */}
      <Link
        to="/home"
        className="flex h-12 w-12 items-center justify-center
                   rounded-2xl bg-gradient-to-br from-indigo-500
                   to-cyan-400 text-xl font-black text-white"
      >
        L
      </Link>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        {/* Wishlist */}
        <Link
          to="/wishlist"
          className="relative rounded-xl bg-slate-700 px-4 py-2
                     text-white hover:bg-indigo-600"
        >
          ❤️
          {wishlistCount > 0 && (
            <span className="absolute -top-2 -right-2 h-5 w-5
                             rounded-full bg-pink-600 text-xs
                             text-white flex items-center justify-center">
              {wishlistCount}
            </span>
          )}
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative rounded-xl bg-slate-700 px-4 py-2
                     text-white hover:bg-indigo-600"
        >
          🛒
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 h-5 w-5
                             rounded-full bg-red-500 text-xs
                             text-white flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Profile Menu */}
        <ProfileMenu logout={logout} />
      </div>
    </header>
  );
};

export default Header;
