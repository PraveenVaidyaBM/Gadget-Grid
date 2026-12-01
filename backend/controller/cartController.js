import mongoose from "mongoose";
import asyncHandler from "../middleware/asyncHandler.js";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

const getCartResponse = async (sessionId) => {
  const cart = await Cart.findOne({ sessionId }).populate(
    "cartItems.product",
    "name image price countInStock",
  );

  return {
    cartItems: (cart?.cartItems || []).flatMap(({ product, qty }) =>
      product ? [{ ...product.toObject(), qty }] : [],
    ),
    shippingAddress: cart?.shippingAddress,
    paymentMethod: cart?.paymentMethod,
  };
};

export const getCart = asyncHandler(async (req, res) => {
  res.json(await getCartResponse(req.cartSessionId));
});

export const saveCart = asyncHandler(async (req, res) => {
  if (!Array.isArray(req.body.cartItems)) {
    res.status(400);
    throw new Error("Cart items must be an array.");
  }

  const cartItems = req.body.cartItems.map((item) => {
    if (
      !mongoose.Types.ObjectId.isValid(item?._id) ||
      !Number.isInteger(item?.qty) ||
      item.qty < 1
    ) {
      res.status(400);
      throw new Error("Cart items must include a valid product and quantity.");
    }

    return { product: item._id, qty: item.qty };
  });

  const productIds = [
    ...new Set(cartItems.map((item) => item.product.toString())),
  ];
  const products = await Product.find({ _id: { $in: productIds } }).select(
    "_id",
  );

  if (products.length !== productIds.length) {
    res.status(400);
    throw new Error("One or more cart products no longer exist.");
  }

  const updates = { cartItems };
  if (Object.prototype.hasOwnProperty.call(req.body, "shippingAddress")) {
    updates.shippingAddress = req.body.shippingAddress;
  }
  if (Object.prototype.hasOwnProperty.call(req.body, "paymentMethod")) {
    updates.paymentMethod = req.body.paymentMethod;
  }

  await Cart.findOneAndUpdate(
    { sessionId: req.cartSessionId },
    { $set: updates },
    { upsert: true, setDefaultsOnInsert: true, runValidators: true },
  );

  res.json(await getCartResponse(req.cartSessionId));
});
