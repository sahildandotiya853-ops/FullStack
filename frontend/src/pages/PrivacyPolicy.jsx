import React from "react";
import Header from "../components/Hedar.jsx";
import Footer from "../components/Footer.jsx";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Header />

        <main className="pb-24">
          {/* PAGE HEADER */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Your privacy is important to us. Last updated: {new Date().getFullYear()}
            </p>
          </div>

          {/* CONTENT CARD */}
          <div
            className="rounded-3xl bg-white p-6 sm:p-8
                       shadow-lg ring-1 ring-black/5 space-y-8"
          >
            <Section
              title="1. Information We Collect"
              content="We collect personal information such as name, email address, phone number, shipping address, and payment details when you create an account or place an order."
            />

            <Section
              title="2. How We Use Your Information"
              content={
                <ul className="list-disc pl-5 space-y-2">
                  <li>To process orders and payments</li>
                  <li>To provide customer support</li>
                  <li>To improve our products and services</li>
                  <li>To send order updates and important notifications</li>
                </ul>
              }
            />

            <Section
              title="3. Data Security"
              content="We implement industry-standard security measures to protect your personal data. However, no method of transmission over the internet is 100% secure."
            />

            <Section
              title="4. Sharing of Information"
              content="We do not sell or rent your personal data. Information may be shared with trusted third-party services only to complete transactions or comply with legal obligations."
            />

            <Section
              title="5. Cookies & Tracking"
              content="We use cookies to enhance user experience, analyze traffic, and personalize content. You can manage cookie preferences in your browser settings."
            />

            <Section
              title="6. Your Rights"
              content={
                <ul className="list-disc pl-5 space-y-2">
                  <li>Access and update your personal data</li>
                  <li>Request deletion of your account</li>
                  <li>Opt-out of promotional communications</li>
                </ul>
              }
            />

            <Section
              title="7. Changes to This Policy"
              content="We may update this Privacy Policy from time to time. Changes will be reflected on this page with an updated revision date."
            />

            <Section
              title="8. Contact Us"
              content="If you have any questions about this Privacy Policy, please contact us at support@yourshop.com."
            />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

/* -------- SMALL COMPONENT -------- */

const Section = ({ title, content }) => (
  <section>
    <h2 className="mb-2 text-lg font-semibold text-slate-800">
      {title}
    </h2>
    <div className="text-sm leading-relaxed text-slate-600">
      {content}
    </div>
  </section>
);

export default PrivacyPolicy;
