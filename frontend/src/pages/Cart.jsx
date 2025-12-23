import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API = "http://localhost:8000/cart";
  const token = localStorage.getItem("token");

  /* ---------------- FETCH CART ---------------- */
  const fetchCart = async () => {
    try {
      const res = await fetch(API, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (data.success) {
        setCart(data.cart);
      }
    } catch (err) {
      console.error("Fetch cart failed", err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UPDATE QUANTITY ---------------- */
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      const res = await fetch(API, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
      });

      const data = await res.json();
      if (data.success) setCart(data.cart);
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  /* ---------------- REMOVE ITEM ---------------- */

  const removeItem = async (productId) => {
  // 1️⃣ Optimistic UI update
  setCart((prev) => ({
    ...prev,
    items: prev.items.filter((i) => i.productId !== productId),
  }));

  try {
    // 2️⃣ Update database
    const res = await fetch(`${API}/${productId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    // 3️⃣ Rollback if backend fails
    if (!data.success) {
      throw new Error(data.message);
    }

    // 4️⃣ Sync state with backend
    setCart(data.cart);
  } catch (error) {
    console.error(error);
    fetchCart(); // rollback
    alert("Failed to remove item from cart");
  }
};


  /* ---------------- CLEAR CART ---------------- */
  const clearCart = async () => {
    try {
      const res = await fetch(API, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (data.success) setCart(data.cart);
    } catch (err) {
      console.error("Clear failed", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading your cart…
      </div>
    );
  }

  const items = cart?.items || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-6">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Back
          </button>

          <h1 className="text-3xl font-extrabold bg-gradient-to-r
            from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Your Cart
          </h1>

          {items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm font-semibold text-red-600 hover:text-red-800"
            >
              Clear All
            </button>
          )}
        </div>

        {/* EMPTY */}
        {items.length === 0 ? (
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl
            p-12 text-center shadow-lg ring-1 ring-black/5">
            <p className="text-lg text-slate-500">
              Your cart is empty 🛒
            </p>
          </div>
        ) : (
          <>
            {/* ITEMS */}
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-col sm:flex-row gap-5
                    rounded-3xl bg-white/70 backdrop-blur-xl
                    p-5 shadow-lg ring-1 ring-black/5"
                >
                  {/* IMAGE */}
                  <img
                    src={item.iUrl}
                    alt={item.name}
                    className="h-32 w-full sm:w-32 rounded-2xl object-cover"
                  />

                  {/* INFO */}
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-slate-800">
                      {item.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      ₹{item.price} each
                    </p>

                    {/* QUANTITY */}
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="h-8 w-8 rounded-lg bg-slate-100
                          font-bold hover:bg-slate-200"
                      >
                        −
                      </button>

                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="h-8 w-8 rounded-lg bg-slate-100
                          font-bold hover:bg-slate-200"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* PRICE + REMOVE */}
                  <div className="flex flex-row sm:flex-col
                    items-center sm:items-end
                    justify-between gap-4">
                    <span className="text-lg font-bold text-slate-800">
                      ₹{item.subtotal}
                    </span>

                    <button
                      onClick={() => {
                        removeItem(item.productId)
                      }}
                      className="text-sm font-semibold text-red-600
                        hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* SUMMARY */}
            <div className="mt-10 rounded-3xl bg-white/70 backdrop-blur-xl
              p-6 shadow-lg ring-1 ring-black/5">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Total Items</span>
                <span>{cart.totalItems}</span>
              </div>

              <div className="mt-2 flex justify-between text-sm text-slate-600">
                <span>Total Quantity</span>
                <span>{cart.totalQuantity}</span>
              </div>

              <div className="mt-4 flex justify-between text-xl font-extrabold">
                <span>Total</span>
                <span className="bg-gradient-to-r
                  from-indigo-600 to-cyan-500
                  bg-clip-text text-transparent">
                  ₹{cart.totalPrice}
                </span>
              </div>

              <button
                className="mt-6 w-full rounded-2xl
                  bg-gradient-to-r from-indigo-600 to-cyan-500
                  py-3 text-sm font-semibold text-white
                  shadow-lg transition-all
                  hover:opacity-90 active:scale-95"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
