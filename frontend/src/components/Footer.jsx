import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative mt-17 mb-12 ">
      {/* Glass Background Layer */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br
                      from-indigo-100/40 via-white/60 to-cyan-100/40
                      blur-3xl" />

      <div
        className="mx-auto max-w-7xl rounded-3xl
                   bg-white/60 backdrop-blur-2xl
                   ring-1 ring-black/5 shadow-2xl
                   px-6 py-14"
      >
        {/* TOP GRID */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <h3 className="text-2xl font-extrabold
                           bg-gradient-to-r from-indigo-600
                           via-blue-600 to-cyan-500
                           bg-clip-text text-transparent">
              YourStore
            </h3>

            <p className="mt-4 max-w-sm text-sm text-slate-600 leading-relaxed">
              A modern platform to manage, showcase, and grow your products —
              fast, secure, and beautifully designed.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex gap-3">
              {["Twitter", "GitHub", "LinkedIn"].map((social) => (
                <span
                  key={social}
                  className="rounded-xl bg-white/70 px-3 py-1.5
                             text-xs font-semibold text-slate-600
                             ring-1 ring-black/5 backdrop-blur
                             cursor-pointer transition-all
                             hover:bg-indigo-600 hover:text-white
                             hover:-translate-y-0.5"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>

          {/* PRODUCT */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-700">
              Product
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {["Features", "Pricing", "Updates", "Roadmap"].map((item) => (
                <li
                  key={item}
                  className="text-slate-600 transition
                             hover:text-indigo-600 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-700">
              Support
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  to="/helpcenter"
                  className="text-slate-600 transition hover:text-indigo-600"
                >
                  Help Center
                </Link>
              </li>
              <li className="text-slate-600 hover:text-indigo-600 cursor-pointer">
                Contact Us
              </li>
              <li className="text-slate-600 hover:text-indigo-600 cursor-pointer">
                Privacy Policy
              </li>
              <li className="text-slate-600 hover:text-indigo-600 cursor-pointer">
                Terms & Conditions
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-700">
              Newsletter
            </h4>

            <p className="mt-4 text-sm text-slate-600">
              Get updates, tips & product announcements.
            </p>

            <div className="mt-5 space-y-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl
                           bg-white/70 backdrop-blur
                           border border-white/40
                           px-4 py-2.5 text-sm
                           focus:outline-none focus:ring-2
                           focus:ring-indigo-500"
              />

              <button
                className="w-full rounded-2xl
                           bg-gradient-to-r from-indigo-600
                           to-blue-600 px-4 py-2.5
                           text-sm font-semibold text-white
                           shadow-lg transition-all
                           hover:opacity-90 active:scale-95"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-14 flex flex-col items-center justify-between
                        gap-4 border-t border-white/30 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} YourStore — All rights reserved.
          </p>

          <div className="flex gap-6 text-xs font-medium text-slate-500">
            <span className="hover:text-indigo-600 cursor-pointer transition">
              Cookies
            </span>
            <span className="hover:text-indigo-600 cursor-pointer transition">
              Security
            </span>
            <span className="hover:text-indigo-600 cursor-pointer transition">
              Status
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
