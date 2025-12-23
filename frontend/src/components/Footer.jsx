import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative mt-24 mb-12">
      {/* Glow background */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br
                   from-indigo-100/40 via-white/60 to-cyan-100/40
                   blur-3xl"
      />

      <div
        className="mx-auto max-w-7xl rounded-3xl
                   bg-white/70 backdrop-blur-2xl
                   ring-1 ring-black/5 shadow-2xl
                   px-6 py-14"
      >
        {/* GRID */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div>
            <h3
              className="text-2xl font-extrabold
                         bg-gradient-to-r from-indigo-600
                         via-blue-600 to-cyan-500
                         bg-clip-text text-transparent"
            >
              YourStore
            </h3>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              A modern e-commerce platform built for speed,
              security, and a beautiful shopping experience.
            </p>

            {/* SOCIAL */}
            <div className="mt-6 flex gap-3">
              {[
                { name: "Twitter", url: "#" },
                { name: "GitHub", url: "#" },
                { name: "LinkedIn", url: "#" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  className="rounded-xl bg-white/70 px-3 py-1.5
                             text-xs font-semibold text-slate-600
                             ring-1 ring-black/5 backdrop-blur
                             transition-all hover:bg-indigo-600
                             hover:text-white hover:-translate-y-0.5"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* PRODUCT */}
          <FooterCol title="Product">
            <FooterLink to="/features">Features</FooterLink>
            <FooterLink to="/pricing">Pricing</FooterLink>
            <FooterLink to="/updates">Updates</FooterLink>
            <FooterLink to="/roadmap">Roadmap</FooterLink>
          </FooterCol>

          {/* SUPPORT */}
          <FooterCol title="Support">
            <FooterLink to="/helpcenter">Help Center</FooterLink>
            <FooterLink to="/contact">Contact Us</FooterLink>
            <FooterLink to="/privacy-policy">Privacy Policy</FooterLink>
            <FooterLink to="/terms">Terms & Conditions</FooterLink>
          </FooterCol>

          {/* NEWSLETTER */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-700">
              Newsletter
            </h4>

            <p className="mt-4 text-sm text-slate-600">
              Get product updates & special offers.
            </p>

            <div className="mt-5 space-y-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-2xl
                           bg-white/70 border border-white/40
                           px-4 py-2.5 text-sm
                           focus:outline-none focus:ring-2
                           focus:ring-indigo-500"
              />

              <button
                className="w-full rounded-2xl
                           bg-gradient-to-r from-indigo-600
                           to-blue-600 px-4 py-2.5
                           text-sm font-semibold text-white
                           shadow-lg transition
                           hover:opacity-90 active:scale-95"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="mt-14 flex flex-col items-center
                     justify-between gap-4 border-t
                     border-white/30 pt-6 sm:flex-row"
        >
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} YourStore. All rights reserved.
          </p>

          <div className="flex gap-6 text-xs font-medium text-slate-500">
            <Link to="/cookies" className="hover:text-indigo-600">
              Cookies
            </Link>
            <Link to="/security" className="hover:text-indigo-600">
              Security
            </Link>
            <Link to="/status" className="hover:text-indigo-600">
              Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ---------- SMALL HELPERS ---------- */

const FooterCol = ({ title, children }) => (
  <div>
    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-700">
      {title}
    </h4>
    <ul className="mt-5 space-y-3 text-sm">{children}</ul>
  </div>
);

const FooterLink = ({ to, children }) => (
  <li>
    <Link
      to={to}
      className="text-slate-600 transition hover:text-indigo-600"
    >
      {children}
    </Link>
  </li>
);

export default Footer;
