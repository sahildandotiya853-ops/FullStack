import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const AddToWishList = ({ productId, name, iUrl, price }) => {
  const [loading, setLoading] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const token = localStorage.getItem("token");
  const API = "http://localhost:8000/wishlist";

  /* ------------------------------------------------
     FETCH REAL STATE FROM BACKEND (ONCE)
  ------------------------------------------------ */
  useEffect(() => {
    if (!token || !productId) return;

    const fetchWishlist = async () => {
      try {
        const res = await fetch(API, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) return;

        const data = await res.json();
        const exists = data.wishlist.items.some(
          (item) => item.productId === productId
        );

        setWishlisted(exists);
      } catch (err) {
        console.error("Wishlist check failed:", err);
      } finally {
        setInitialized(true);
      }
    };

    fetchWishlist();
  }, [productId, token]);

  /* ------------------------------------------------
     ADD TO WISHLIST
  ------------------------------------------------ */
  const addToWishlist = async () => {
    if (!token) return alert("Please login first");

    setLoading(true);
    try {
      const res = await fetch(API, {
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

      setWishlisted(true);
    } catch (err) {
      alert(err.message || "Failed to add");
    } finally {
      setLoading(false);
    }
  };

  /* ------------------------------------------------
     REMOVE FROM WISHLIST
  ------------------------------------------------ */
  const removeFromWishlist = async () => {
    if (!token) return;

    setLoading(true);
    try {
      const res = await fetch(`${API}/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setWishlisted(false);
    } catch (err) {
      alert(err.message || "Failed to remove");
    } finally {
      setLoading(false);
    }
  };

  /* ------------------------------------------------
     CLICK HANDLER
  ------------------------------------------------ */
  const handleClick = () => {
    if (loading || !initialized) return;
    wishlisted ? removeFromWishlist() : addToWishlist();
  };

  /* ------------------------------------------------
     UI
  ------------------------------------------------ */
  return (
    <button
      onClick={handleClick}
      disabled={loading || !initialized}
      className={`
        group relative flex items-center gap-2
        px-6 py-3 rounded-full text-sm font-semibold
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${
          wishlisted
            ? "bg-pink-100 text-pink-600 ring-1 ring-pink-300 hover:bg-pink-600 hover:text-white"
            : "bg-slate-900 text-white hover:bg-slate-800"
        }
      `}
    >
      <Heart
        className={`h-4 w-4 transition-transform duration-300
          ${wishlisted ? "fill-current scale-110" : "group-hover:scale-110"}
        `}
      />
      {loading
        ? "Saving..."
        : wishlisted
        ? "Wishlisted"
        : "Add to Wishlist"}
    </button>
  );
};

export default AddToWishList;
