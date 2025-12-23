import React, { useState } from "react";
import { Mail, Phone, HelpCircle, Package, Lock, CreditCard } from "lucide-react";
import Header from "../components/Hedar.jsx";
import Footer from "../components/Footer.jsx";

const HelpSupport = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "How do I track my order?",
      a: "Go to My Orders → Select an order → Track shipment status in real time.",
    },
    {
      q: "How can I cancel or return a product?",
      a: "Orders can be cancelled before shipment. Returns are available within 7 days.",
    },
    {
      q: "Payment deducted but order not placed?",
      a: "Don’t worry. Refunds are processed automatically within 3–5 business days.",
    },
    {
      q: "How do I reset my password?",
      a: "Go to Account → Security → Change Password.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Header />

        <main className="pb-24">
          {/* PAGE HEADER */}
          <div className="mb-12">
            <h1 className="text-3xl font-extrabold text-slate-900">
              Help & Support
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              We’re here to help you with orders, payments & account issues
            </p>
          </div>

          {/* HELP CATEGORIES */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-14">
            <HelpCard icon={Package} title="Orders" desc="Track, cancel & returns" />
            <HelpCard icon={CreditCard} title="Payments" desc="Refunds & billing" />
            <HelpCard icon={Lock} title="Account" desc="Login & security" />
            <HelpCard icon={HelpCircle} title="General" desc="FAQs & support" />
          </div>

          {/* FAQ SECTION */}
          <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5 mb-12">
            <h2 className="mb-6 text-xl font-semibold text-slate-800">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-xl border border-slate-200">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between
                               px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    {faq.q}
                    <span className="text-indigo-600">
                      {openFaq === i ? "−" : "+"}
                    </span>
                  </button>

                  {openFaq === i && (
                    <div className="px-4 pb-4 text-sm text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CONTACT SUPPORT */}
          <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-cyan-500
                          p-8 text-white shadow-xl">
            <h2 className="text-xl font-semibold">Still need help?</h2>
            <p className="mt-2 text-sm text-white/90">
              Contact our support team. We usually reply within 24 hours.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <ContactButton
                icon={Mail}
                label="support@yourshop.com"
              />
              <ContactButton
                icon={Phone}
                label="+91 98765 43210"
              />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

/* ---------------- SMALL COMPONENTS ---------------- */

const HelpCard = ({ icon: Icon, title, desc }) => (
  <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5
                  hover:shadow-lg transition">
    <Icon className="h-6 w-6 text-indigo-600" />
    <h3 className="mt-3 font-semibold text-slate-800">{title}</h3>
    <p className="mt-1 text-sm text-slate-500">{desc}</p>
  </div>
);

const ContactButton = ({ icon: Icon, label }) => (
  <div className="flex items-center gap-3 rounded-xl
                  bg-white/10 px-5 py-3 text-sm
                  backdrop-blur hover:bg-white/20">
    <Icon className="h-5 w-5" />
    {label}
  </div>
);

export default HelpSupport;
