import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Headar from "../components/Hedar.jsx";
import Footer from "../components/Footer.jsx";
import ProductDetail from "../components/ViewDetails.jsx";
import AddToWishList from "../components/AddtoWishList.jsx";
import AddToCartButton from "../components/AddtoCart.jsx";


const Home = () => {
  const [data, setData] = useState(null);
  const [products, setProducts] = useState([]);
  const [details, setDetails] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem("user")));

    const fetchProduct = async () => {
      try {
        const res = await fetch("http://localhost:8000/product", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const result = await res.json();
        if (result.success) {
          console.log(result);

          setProducts(result.products);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, []);

  const logout = () => {
    localStorage.clear();
    setTimeout(() => navigate("/login"), 600);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br
                   from-indigo-100/40 via-white to-cyan-100/40
                   blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Headar data={data} logout={logout} />

        <main className="pb-24">
          <AnimatePresence mode="wait">
            {details ? (
              <ProductDetail
                key="detail"
                product={details}
                onBack={() => setDetails(null)}
              />
            ) : (
              <motion.section
                key="grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                {/* HEADER */}
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2
                      className="text-2xl md:text-3xl font-extrabold
                                 bg-gradient-to-r from-slate-900
                                 to-indigo-600 bg-clip-text text-transparent"
                    >
                      Your Products
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Manage and explore your collection
                    </p>
                  </div>

                  <span
                    className="rounded-xl bg-white/70 backdrop-blur
                               px-4 py-2 text-sm font-semibold
                               text-slate-600 ring-1 ring-black/5"
                  >
                    {products.length} items
                  </span>
                </div>

                {/* GRID */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => (
                    <motion.div
                      key={product.id}
                      whileHover={{ y: -6 }}
                      transition={{ type: "spring", stiffness: 260 }}
                      className="group relative flex flex-col
             overflow-hidden rounded-3xl
             bg-white/70 backdrop-blur-xl
             ring-1 ring-black/5 shadow-xl"
                    >
                      {/* ❤️ WISHLIST (TOP RIGHT) */}
                      <div className="absolute right-4 top-4 z-10">
                        <AddToWishList
                          productId={product.id}
                          name={product.name}
                          iUrl={product.image}
                          price={product.price}
                        />
                      </div>

                      {/* IMAGE */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover
                 transition-transform duration-700
                 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t
                    from-black/30 via-black/10 to-transparent" />
                      </div>

                      {/* INFO */}
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="text-lg font-semibold text-slate-800 line-clamp-1">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm font-bold text-slate-700">
                          ₹{product.price}
                        </p>

                        <p
                          className={`mt-1 text-xs font-semibold ${product.quantity > 0 ? "text-green-600" : "text-red-600"
                            }`}
                        >
                          {product.quantity > 0
                            ? `In stock (${product.quantity})`
                            : "Out of stock"}
                        </p>

                        {/* SPACER */}
                        <div className="flex-1" />

                        {/* ACTIONS (FIXED BOTTOM) */}
                        <div className="mt-4 flex gap-3">
                          <AddToCartButton
                            productId={product.id}
                            name={product.name}
                            iUrl={product.image}
                            price={product.price}
                          />

                          <button
                            onClick={() => setDetails(product)}
                            className="w-full rounded-xl
                   border border-slate-200
                   bg-white py-2
                   text-sm font-semibold text-slate-700
                   transition hover:bg-slate-100
                   active:scale-95"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    </motion.div>

                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
