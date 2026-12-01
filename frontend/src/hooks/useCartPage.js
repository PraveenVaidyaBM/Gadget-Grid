import { useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart, removeFromCart } from "../slices/cartSlice";
import usePersistCartAction from "./usePersistCartAction";

const useCartPage = () => {
  const persistCartAction = usePersistCartAction();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const itemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.qty, 0),
    [cartItems],
  );
  const subtotal = useMemo(
    () =>
      cartItems
        .reduce((total, item) => total + item.price * item.qty, 0)
        .toFixed(2),
    [cartItems],
  );

  const addToCartHandler = useCallback(
    (product, qty) =>
      persistCartAction(addToCart({ ...product, qty })),
    [persistCartAction],
  );
  const removeFromCartHandler = useCallback(
    (productId) => persistCartAction(removeFromCart(productId)),
    [persistCartAction],
  );
  const checkoutHandler = useCallback(
    () => navigate("/login?redirect=/shipping"),
    [navigate],
  );

  return {
    cartItems,
    itemCount,
    subtotal,
    addToCartHandler,
    removeFromCartHandler,
    checkoutHandler,
  };
};

export default useCartPage;
