import { motion } from "framer-motion";
import AddToCartButton from "./AddtoCart.jsx";
import AddToWishList from "./AddtoWishList.jsx";

const ProductDetail = ({ product, onBack }) => {
  if (!product) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 p-4 md:p-10"
    >
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold
                   text-slate-500 hover:text-slate-900 transition group"
      >
        <span className="text-lg group-hover:-translate-x-1 transition-transform">
          ←
        </span>
        Back to Products
      </button>

      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-white
                      shadow-2xl shadow-slate-300/40">
        <div className="flex flex-col lg:flex-row">

          {/* IMAGE */}
          <div className="relative lg:w-1/2 overflow-hidden bg-slate-100">
            <motion.img
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7 }}
              src={product.image}
              alt={product.name}
              className="h-[420px] w-full object-cover lg:h-[620px]
                         hover:scale-105 transition-transform duration-700"
            />

            {/* Floating badge */}
            <span className="absolute top-6 left-6 rounded-full bg-black/80
                             px-4 py-1 text-xs font-semibold text-white backdrop-blur">
              ID: {product.id}
            </span>
          </div>

          {/* CONTENT */}
          <div className="flex flex-col justify-center p-8 lg:w-1/2 lg:p-16">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-4xl font-extrabold text-slate-900 lg:text-5xl">
                {product.name}
              </h1>

              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Experience premium quality with our latest{" "}
                <span className="font-semibold text-slate-800">
                  {product.name}
                </span>.
                Designed for performance, elegance, and daily comfort.
              </p>

              {/* Price */}
              <div className="mt-8 flex items-center gap-4">
                <span className="text-3xl font-bold text-slate-900">
                  ₹{product.price}
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1
                                 text-xs font-semibold text-emerald-700">
                  In Stock: {product.quantity}
                </span>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-12 flex flex-col gap-4 sm:flex-row">
                <AddToWishList
                  productId={product.id}
                  name={product.name}
                  iUrl={product.image}
                  price={product.price}
                  stock={product.quantity}
                />

                <AddToCartButton
                  productId={product.id}
                  name={product.name}
                  iUrl={product.image}
                  price={product.price}
                  stock={product.quantity}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;
