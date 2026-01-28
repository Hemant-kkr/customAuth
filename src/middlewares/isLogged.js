import { verify } from "../utils/tokenGenarator.js";
import appError from "../utils/appError.js";
export async function isLogged(req, res, next) {
  const token = req.signedCookies.authToken;
  if (!token) {
    res.redirect("/auth");
  } else {
    next();
  }
}
