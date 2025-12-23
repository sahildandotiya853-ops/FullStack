import { Cart } from "../models/cart.js";

/* -------------------------------------------------------
   Utility: Recalculate cart totals
------------------------------------------------------- */
const calculateTotals = (cart) => {
  let totalItems = cart.items.length;
  let totalQuantity = 0;
  let totalPrice = 0;

  cart.items.forEach((item) => {
    item.subtotal = item.price * item.quantity;
    totalQuantity += item.quantity;
    totalPrice += item.subtotal;
  });

  cart.totalItems = totalItems;
  cart.totalQuantity = totalQuantity;
  cart.totalPrice = totalPrice;
};

/* -------------------------------------------------------
   GET CART
------------------------------------------------------- */
export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({ userId });
    }

    res.status(200).json({
      success: true,
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* -------------------------------------------------------
   ADD ITEM TO CART
------------------------------------------------------- */
export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, name, iUrl, price, quantity = 1, variant } = req.body;

    if (!productId || !name || !iUrl || !price) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) =>
        item.productId === productId &&
        item.variant === (variant || null)
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        name,
        iUrl,
        price,
        quantity,
        subtotal: price * quantity,
        variant: variant || null
      });
    }

    calculateTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* -------------------------------------------------------
   UPDATE ITEM QUANTITY
------------------------------------------------------- */
export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity, variant } = req.body;

    if (!productId || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity"
      });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    const item = cart.items.find(
      (item) =>
        item.productId === productId &&
        item.variant === (variant || null)
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    item.quantity = quantity;

    calculateTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* -------------------------------------------------------
   REMOVE ITEM FROM CART
------------------------------------------------------- */
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const productId = Number(req.params.productId); // ✅ FIX

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const initialLength = cart.items.length;

    cart.items = cart.items.filter(
      (item) => item.productId !== productId
    );

    if (cart.items.length === initialLength) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    calculateTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* -------------------------------------------------------
   CLEAR CART
------------------------------------------------------- */
export const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    cart.items = [];
    calculateTotals(cart);
    await cart.save();

    res.status(200).json({
      success: true,
      cart
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
