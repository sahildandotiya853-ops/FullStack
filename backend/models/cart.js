import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema(
  {
    productId: {
      type: Number,
      required: true
    },

    name: {
      type: String,
      required: true
    },

    iUrl: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    quantity: {
      type: Number,
      default: 1,
      min: 1
    },

    subtotal: {
      type: Number,
      required: true
    },

    // Optional (future-proof)
    variant: {
      type: String, // e.g. "Red / XL"
      default: null
    },

    addedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const CartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true // one cart per user
    },

    items: [CartItemSchema],

    totalItems: {
      type: Number,
      default: 0
    },

    totalQuantity: {
      type: Number,
      default: 0
    },

    totalPrice: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Cart = mongoose.model("Cart", CartSchema);
export { Cart };
