import mongoose from "mongoose";

const WishlistItemSchema = new mongoose.Schema(
  {
    productId: {
      type: Number,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    iUrl: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    quantity: {
      type: Number,
      default: 1,
      min:1,
    },

    addedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const WishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // one wishlist per user
    },

    items: [WishlistItemSchema],

    totalItems: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const WishList = mongoose.model("WishList", WishlistSchema);

export { WishList };
