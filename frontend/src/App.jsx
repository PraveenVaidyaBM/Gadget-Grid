import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css";
import Footer from "./components/Footer";
import Header from "./components/Header.jsx";
import Loader from "./components/Loader.jsx";
import Message from "./components/Message.jsx";
import {
  failAuthInitialization,
  finishAuthInitialization,
  setCredentials,
} from "./slices/authSlice";
import { useGetCartQuery } from "./slices/cartApiSlice";
import { hydrateCart } from "./slices/cartSlice";
import { useGetProfileQuery } from "./slices/userSlice";

const App = () => {
  const dispatch = useDispatch();
  const { initialized: authInitialized, error: authError } = useSelector(
    (state) => state.auth,
  );
  const cartQuery = useGetCartQuery();
  const profileQuery = useGetProfileQuery();

  useEffect(() => {
    if (cartQuery.isSuccess) {
      dispatch(hydrateCart(cartQuery.data));
    }
  }, [cartQuery.data, cartQuery.isSuccess, dispatch]);

  useEffect(() => {
    if (profileQuery.isSuccess) {
      dispatch(setCredentials(profileQuery.data));
    } else if (profileQuery.isError) {
      if (profileQuery.error?.status === 401) {
        dispatch(finishAuthInitialization());
      } else {
        dispatch(
          failAuthInitialization(
            profileQuery.error?.data?.message ||
              profileQuery.error?.error ||
              "Could not verify the sign-in session.",
          ),
        );
      }
    }
  }, [
    dispatch,
    profileQuery.data,
    profileQuery.error,
    profileQuery.isError,
    profileQuery.isSuccess,
  ]);

  if (!authInitialized || cartQuery.isLoading) {
    return <Loader />;
  }

  if (cartQuery.isError) {
    return (
      <>
        <Container className="mt-4">
          <Message variant="danger">
            Could not restore your cart.{" "}
            {cartQuery.error?.data?.message || cartQuery.error?.error}
          </Message>
          <Button onClick={cartQuery.refetch}>Retry</Button>
        </Container>
        <ToastContainer />
      </>
    );
  }

  if (authError) {
    return (
      <>
        <Container className="mt-4">
<<<<<<< HEAD
          <Message variant="danger">{authError}</Message>
=======
          <Message variant="danger">{authError?.data?.message || authError?.error}</Message>
>>>>>>> 2748915 (master)
        </Container>
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container mt-2">
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
      <ToastContainer />
    </>
  );
};

export default App;