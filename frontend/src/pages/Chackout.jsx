import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [cart, setCart] = useState(null);
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("cod");
  const navigate = useNavigate();

  const API = "http://localhost:8000/cart";
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(API, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => data.success && setCart(data.cart));
  }, []);

  if (!cart) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading checkout…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-6">
      <div className="mx-auto max-w-6xl">
        {/* HEADER */}
        <div className="mb-10 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Back to Cart
          </button>

          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Checkout
          </h1>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* LEFT: FORM */}
          <div className="lg:col-span-2 space-y-8">
            {/* ADDRESS */}
            <Section title="Shipping Address">
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full delivery address"
                className="w-full rounded-xl border border-slate-200
                  p-4 text-sm outline-none focus:ring-2
                  focus:ring-indigo-500/20"
                rows={4}
              />
            </Section>

            {/* PAYMENT */}
            <Section title="Payment Method">
              <div className="space-y-3">
                <PaymentOption
                  label="Cash on Delivery"
                  value="cod"
                  checked={payment === "cod"}
                  onChange={setPayment}
                />
                <PaymentOption
                  label="UPI / Card (Coming Soon)"
                  value="online"
                  checked={payment === "online"}
                  disabled
                />
              </div>
            </Section>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl
            p-6 shadow-lg ring-1 ring-black/5 h-fit">
            <h3 className="mb-4 text-lg font-semibold text-slate-800">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              {cart.items.map((item) => (
                <div key={item.productId} className="flex justify-between">
                  <span className="truncate">
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{item.subtotal}</span>
                </div>
              ))}
            </div>

            <div className="my-4 h-px bg-slate-200" />

            <div className="flex justify-between text-sm">
              <span>Total Items</span>
              <span>{cart.totalItems}</span>
            </div>

            <div className="mt-2 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-indigo-600">
                ₹{cart.totalPrice}
              </span>
            </div>

            <button
              onClick={() => alert("Order placed (API pending)")}
              className="mt-6 w-full rounded-2xl
                bg-gradient-to-r from-indigo-600 to-cyan-500
                py-3 text-sm font-semibold text-white
                shadow-lg hover:opacity-90"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- COMPONENTS ---------------- */

const Section = ({ title, children }) => (
  <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5">
    <h2 className="mb-4 text-lg font-semibold text-slate-800">{title}</h2>
    {children}
  </div>
);

const PaymentOption = ({ label, value, checked, onChange, disabled }) => (
  <label
    className={`flex items-center gap-3 rounded-xl border p-4
      ${checked ? "border-indigo-500 bg-indigo-50" : "border-slate-200"}
      ${disabled && "opacity-50 cursor-not-allowed"}`}
  >
    <input
      type="radio"
      disabled={disabled}
      checked={checked}
      onChange={() => onChange(value)}
    />
    <span className="text-sm font-medium">{label}</span>
  </label>
);

export default Checkout;
