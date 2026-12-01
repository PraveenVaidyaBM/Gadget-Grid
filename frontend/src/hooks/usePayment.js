import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { savePaymentMethod } from "../slices/cartSlice";
import usePersistCartAction from "./usePersistCartAction";

const usePayment = () => {
  const persistCartAction = usePersistCartAction();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("PayPal");

  const paymentMethodChangeHandler = useCallback((event) => {
    setPaymentMethod(event.target.value);
  }, []);

  const submitHandler = useCallback(
    async (event) => {
      event.preventDefault();
      const saved = await persistCartAction(savePaymentMethod(paymentMethod));
      if (saved) {
        navigate("/placeorder");
      }
    },
    [navigate, paymentMethod, persistCartAction],
  );

  return {
    paymentMethod,
    paymentMethodChangeHandler,
    submitHandler,
  };
};

export default usePayment;
