import { verify } from "../utils/tokenGenarator.js";
import appError from "../utils/appError.js";

export async function attchUser(req, res, next) {
  const token = req.signedCookies.authToken;
    const isUser = await verify(token);
    if (!isUser) {
      throw new appError("SomeTing Went Wrong Please Relogin");
    }
    req.user = {
     userId:isUser.userId,
     userName:isUser.name,
     email:isUser.user,
     userName:isUser.name,
     createdOn:isUser.createdOn
    };
    next();
}
