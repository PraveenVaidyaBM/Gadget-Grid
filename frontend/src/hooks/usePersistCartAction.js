import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { persistCartAction } from "../slices/cartApiSlice";

const usePersistCartAction = () => {
  const dispatch = useDispatch();

  return useCallback(
    async (cartAction) => {
      try {
        await dispatch(persistCartAction(cartAction)).unwrap();
        return true;
      } catch (error) {
        toast.error(
          typeof error === "string"
            ? error
            : error?.data?.message || error?.error || "Could not save your cart.",
        );
        return false;
      }
    },
    [dispatch],
  );
};

export default usePersistCartAction;
