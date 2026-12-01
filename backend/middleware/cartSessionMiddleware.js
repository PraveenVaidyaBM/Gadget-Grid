import { randomUUID } from "node:crypto";

const cartCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV !== "development",
  sameSite: "strict",
  path: "/",
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

const cartSessionMiddleware = (req, res, next) => {
  let sessionId = req.cookies?.cartId;

  if (!/^[0-9a-f-]{36}$/i.test(sessionId || "")) {
    sessionId = randomUUID();
    res.cookie("cartId", sessionId, cartCookieOptions);
  }

  req.cartSessionId = sessionId;
  next();
};

export default cartSessionMiddleware;
