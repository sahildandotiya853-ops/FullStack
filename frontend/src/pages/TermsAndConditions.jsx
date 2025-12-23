import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="relative min-h-screen px-4 py-16">
      {/* Background glow */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br
                   from-indigo-100/40 via-white to-cyan-100/40
                   blur-3xl"
      />

      <div
        className="mx-auto max-w-4xl rounded-3xl
                   bg-white/70 backdrop-blur-2xl
                   ring-1 ring-black/5 shadow-2xl
                   px-6 py-12 sm:px-10"
      >
        {/* HEADER */}
        <div className="mb-10">
          <h1
            className="text-3xl font-extrabold
                       bg-gradient-to-r from-indigo-600
                       to-blue-600 bg-clip-text text-transparent"
          >
            Terms & Conditions
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* CONTENT */}
        <div className="space-y-8 text-sm text-slate-700 leading-relaxed">
          <Section title="1. Introduction">
            Welcome to <strong>YourStore</strong>. By accessing or using our
            website and services, you agree to be bound by these Terms and
            Conditions. If you do not agree, please do not use our platform.
          </Section>

          <Section title="2. User Accounts">
            To access certain features, you must create an account. You are
            responsible for maintaining the confidentiality of your account and
            for all activities that occur under your account.
          </Section>

          <Section title="3. Products & Services">
            We strive to display accurate product information, pricing, and
            availability. However, we do not guarantee that all information is
            error-free and reserve the right to modify or discontinue products
            at any time without notice.
          </Section>

          <Section title="4. Orders & Payments">
            All orders are subject to acceptance and availability. Prices may
            change without prior notice. We reserve the right to refuse or
            cancel any order for any reason.
          </Section>

          <Section title="5. Shipping & Delivery">
            Delivery times are estimates and may vary due to external factors.
            YourStore is not responsible for delays caused by third-party
            logistics providers.
          </Section>

          <Section title="6. Returns & Refunds">
            Returns and refunds are subject to our return policy. Products must
            be returned in original condition within the specified time frame.
          </Section>

          <Section title="7. Intellectual Property">
            All content, logos, designs, and code on this platform are the
            property of YourStore and may not be copied, reproduced, or
            distributed without prior written permission.
          </Section>

          <Section title="8. Prohibited Activities">
            You agree not to misuse the platform, attempt unauthorized access,
            introduce malicious code, or engage in any activity that may harm
            the service or other users.
          </Section>

          <Section title="9. Limitation of Liability">
            YourStore shall not be liable for any indirect, incidental, or
            consequential damages arising from the use of our services.
          </Section>

          <Section title="10. Privacy">
            Your use of the platform is also governed by our Privacy Policy,
            which explains how we collect and use your data.
          </Section>

          <Section title="11. Changes to Terms">
            We reserve the right to update these Terms & Conditions at any time.
            Continued use of the platform after changes constitutes acceptance
            of the updated terms.
          </Section>

          <Section title="12. Contact Us">
            If you have any questions regarding these Terms & Conditions, please
            contact us at:
            <br />
            <span className="font-semibold text-indigo-600">
              support@yourstore.com
            </span>
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }) => (
  <section>
    <h2 className="mb-2 text-base font-bold text-slate-900">
      {title}
    </h2>
    <p>{children}</p>
  </section>
);

export default TermsAndConditions;
