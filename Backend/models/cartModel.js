import mongoose from "mongoose";

const cartItemSchema = mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Product",
    },
    qty: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false },
);

const cartSchema = mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
    },
    cartItems: {
      type: [cartItemSchema],
      default: [],
    },
    shippingAddress: {
      address: String,
      city: String,
      postalCode: String,
      country: String,
    },
    paymentMethod: String,
  },
  { timestamps: true },
);

cartSchema.index(
  { updatedAt: 1 },
  { expireAfterSeconds: 30 * 24 * 60 * 60 },
);

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
