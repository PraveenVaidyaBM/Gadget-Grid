import { useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { saveShippingAddress } from "../slices/cartSlice";
import useFormState from "./useFormState";
import usePersistCartAction from "./usePersistCartAction";

const useShippingForm = () => {
  const persistCartAction = usePersistCartAction();
  const navigate = useNavigate();
  const shippingAddress = useSelector((state) => state.cart.shippingAddress);
  
  const { values, handleChange } = useFormState({
    address: shippingAddress?.address || "",
    city: shippingAddress?.city || "",
    postalCode: shippingAddress?.postalCode || "",
    country: shippingAddress?.country || "",
  });
  const isComplete = useMemo(
    () => Object.values(values).every((value) => value.trim().length > 0),
    [values],
  );

  const submitHandler = useCallback(
    async (event) => {
      event.preventDefault();
      const shippingAddress = Object.fromEntries(
        Object.entries(values).map(([field, value]) => [field, value.trim()]),
      );
      if (Object.values(shippingAddress).some((value) => !value)) {
        toast.error("Please complete all shipping address fields.");
        return;
      }

      const saved = await persistCartAction(
        saveShippingAddress(shippingAddress),
      );
      if (saved) {
        navigate("/payment");
      }
    },
    [navigate, persistCartAction, values],
  );

  return { values, handleChange, submitHandler, isComplete };
};

export default useShippingForm;
