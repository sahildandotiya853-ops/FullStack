import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const ProfileMenu = ({ logout }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 items-center justify-center
                   rounded-full bg-gradient-to-br from-indigo-500
                   to-cyan-400 text-white font-bold
                   hover:scale-105 transition"
      >
        👤
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute right-0 mt-3 w-56 overflow-hidden
                     rounded-2xl bg-white dark:bg-slate-900
                     shadow-xl ring-1 ring-black/5 dark:ring-white/10
                     animate-in fade-in slide-in-from-top-2"
        >
          <MenuItem to="/account" label="My Account" />
          <MenuItem to="/orders" label="My Orders" />
          <MenuItem to="/cart" label="Cart" />
          <MenuItem to="/wishlist" label="Wishlist" />

          <div className="my-1 h-px bg-slate-200 dark:bg-slate-700" />

          <MenuItem to="/privacy-policy" label="Privacy Policy" />
          <MenuItem to="/help" label="Help & Support" />

          <button
            onClick={logout}
            className="flex w-full items-center gap-3
                       px-4 py-3 text-sm font-semibold
                       text-red-600 hover:bg-red-50
                       dark:hover:bg-red-500/10"
          >
             Logout
          </button>
        </div>
      )}
    </div>
  );
};

const MenuItem = ({ to, label }) => (
  <Link
    to={to}
    className="flex items-center gap-3 px-4 py-3
               text-sm font-medium text-slate-700
               hover:bg-indigo-50 hover:text-indigo-600
               dark:text-slate-300 dark:hover:bg-indigo-500/10"
  >
    {label}
  </Link>
);

export default ProfileMenu;
