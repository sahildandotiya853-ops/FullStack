import { useState } from "react";

const AddToCartButton = ({
  productId,
  name,
  iUrl,
  price,
  onSuccess, // 👈 callback
}) => {
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const addToCart = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId,
          name,
          iUrl,
          price,
          quantity: 1,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      onSuccess?.(); // 👈 notify parent
    } catch (err) {
      alert(err.message || "Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={addToCart}
      disabled={loading}
      className="w-full rounded-xl bg-slate-900 py-2
        text-sm font-semibold text-white
        transition hover:bg-slate-800
        active:scale-95 disabled:opacity-60"
    >
      {loading ? "Adding..." : "Add to Cart 🛒"}
    </button>
  );
};

export default AddToCartButton;
