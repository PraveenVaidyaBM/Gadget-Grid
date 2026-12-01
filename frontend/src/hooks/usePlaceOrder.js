import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { clearCart } from "../slices/cartSlice";
import { useCreateOrderMutation } from "../slices/orderSlice";
import usePersistCartAction from "./usePersistCartAction";

export const usePlaceOrder = () => {
  const persistCartAction = usePersistCartAction();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress, paymentMethod, cartItems } = cart;
  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  const placeOrderHandler = async () => {
    try {
      const order = {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod,
        itemsPrice: cart.itemsPrice,
        taxPrice: cart.taxPrice,
        shippingPrice: cart.shippingPrice,
        totalPrice: cart.totalPrice,
      };
      const res = await createOrder(order).unwrap();
      await persistCartAction(clearCart());
      navigate(`/order/${res._id}`);
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.message || "Failed to place order");
    }
  };

  return { placeOrderHandler, isLoading, error };
};
