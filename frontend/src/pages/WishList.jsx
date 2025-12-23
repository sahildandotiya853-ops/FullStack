import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddToCartButton from "../components/AddtoCart.jsx";

const Wishlist = () => {
    const [wishlist, setWishlist] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const API = "http://localhost:8000/wishlist";
    const token = localStorage.getItem("token");

    /* ---------- Fetch Wishlist ---------- */
    const fetchWishlist = async () => {
        try {
            const res = await fetch(API, {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();
            if (data.success) setWishlist(data.wishlist);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };



    const removeItem = async (productId) => {
        if (!wishlist) return;

        // 1️⃣ Optimistic UI update
        setWishlist((prev) => ({
            ...prev,
            items: prev.items.filter(
                (item) => item.productId !== productId
            ),
        }));

        try {
            // 2️⃣ Backend delete
            const res = await fetch(`${API}/${productId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            // 3️⃣ If backend fails → rollback
            if (!data.success) {
                throw new Error(data.message);
            }

            // 4️⃣ Sync with backend response
            setWishlist(data.wishlist);
        } catch (error) {
            console.error("Remove wishlist failed:", error);

            // 5️⃣ Rollback UI
            fetchWishlist();
            alert("Failed to remove item. Please try again.");
        }
    };


    useEffect(() => {
        fetchWishlist();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-slate-500">
                Loading your wishlist...
            </div>
        );
    }

    const items = wishlist?.items || [];

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-slate-100 p-6">
            <div className="mx-auto max-w-6xl">

                {/* HEADER */}
                <div className="mb-8 flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        ← Back
                    </button>

                    <h1 className="text-3xl font-extrabold bg-gradient-to-r
            from-pink-600 to-rose-500 bg-clip-text text-transparent">
                        ❤️ Wishlist
                    </h1>
                </div>

                {/* EMPTY */}
                {items.length === 0 ? (
                    <div className="rounded-3xl bg-white p-12 text-center shadow">
                        <p className="text-lg text-slate-500">
                            Your wishlist is empty 💔
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => (
                            <div
                                key={item.productId}
                                className="overflow-hidden rounded-3xl bg-white shadow
                transition hover:-translate-y-1"
                            >
                                {/* IMAGE */}
                                <div className="h-44 overflow-hidden">
                                    <img
                                        src={item.iUrl}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                {/* CONTENT */}
                                <div className="p-5 space-y-3">
                                    <h2 className="text-lg font-semibold text-slate-800">
                                        {item.name}
                                    </h2>
                                    <p className="font-bold text-slate-700">₹{item.price}</p>

                                    <div className="space-y-2">
                                        {/* ✅ Auto remove after add to cart */}
                                        <AddToCartButton
                                            productId={item.productId}
                                            name={item.name}
                                            iUrl={item.iUrl}
                                            price={item.price}
                                            onSuccess={() => removeItem(item.productId)}
                                        />

                                        <button
                                            onClick={() => removeItem(item.productId)}
                                            className="w-full rounded-xl bg-pink-50 py-2
                      text-sm font-semibold text-pink-600
                      ring-1 ring-pink-200 transition
                      hover:bg-pink-600 hover:text-white"
                                        >
                                            Remove from Wishlist
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
