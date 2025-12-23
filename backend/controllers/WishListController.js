import { WishList } from "../models/wishlist.js";

/* -------------------------------------------------------
   GET WISHLIST
------------------------------------------------------- */
export const getWishlist = async (req, res) => {
    try {
        const userId = req.user.id;

        let wishlist = await WishList.findOne({ userId });

        if (!wishlist) {
            wishlist = await WishList.create({
                userId,
                items: [],
                totalItems: 0,
            });
        }

        res.status(200).json({
            success: true,
            wishlist,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/* -------------------------------------------------------
   ADD TO WISHLIST (with quantity)
------------------------------------------------------- */
export const addToWishlist = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            productId,
            name,
            iUrl,
            price,
            quantity = 1,
        } = req.body;

        if (!productId || !name || !iUrl || price == null) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields",
            });
        }

        let wishlist = await WishList.findOne({ userId });
        if (!wishlist) {
            wishlist = new WishList({ userId, items: [], totalItems: 0 });
        }

        const existingItem = wishlist.items.find(
            (item) => item.productId === productId
        );

        if (existingItem) {
            // ✅ Increase quantity instead of rejecting
            existingItem.quantity += quantity;
        } else {
            wishlist.items.push({
                productId,
                name,
                iUrl,
                price,
                quantity,
            });
        }

        wishlist.totalItems = wishlist.items.length;
        await wishlist.save();

        res.status(200).json({
            success: true,
            wishlist,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/* -------------------------------------------------------
   UPDATE WISHLIST ITEM QUANTITY
------------------------------------------------------- */
export const updateWishlistItem = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (!productId || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid quantity",
            });
        }

        const wishlist = await WishList.findOne({ userId });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found",
            });
        }

        const item = wishlist.items.find(
            (item) => item.productId === productId
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found",
            });
        }

        item.quantity = quantity;
        await wishlist.save();

        res.status(200).json({
            success: true,
            wishlist,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/* -------------------------------------------------------
   REMOVE FROM WISHLIST
------------------------------------------------------- */
export const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const wishlist = await WishList.findOne({ userId });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: "Wishlist not found",
      });
    }

    // ✅ FIX: ObjectId safe comparison
    wishlist.items = wishlist.items.filter(
      (item) => item.productId.toString() !== productId
    );

    wishlist.totalItems = wishlist.items.length;
    await wishlist.save();

    return res.status(200).json({
      success: true,
      wishlist,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


/* -------------------------------------------------------
   CLEAR WISHLIST
------------------------------------------------------- */
export const clearWishlist = async (req, res) => {
    try {
        const userId = req.user.id;

        const wishlist = await WishList.findOne({ userId });

        if (!wishlist) {
            return res.status(404).json({
                success: false,
                message: "Wishlist not found",
            });
        }

        wishlist.items = [];
        wishlist.totalItems = 0;
        await wishlist.save();

        res.status(200).json({
            success: true,
            wishlist,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
