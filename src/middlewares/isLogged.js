import { verify } from "../utils/tokenGenarator.js";

export async function isLogged(req,res,next) {
  const token = req.signedCookies.authToken;
  if(!token)
  {
    res.status(401).json({message:"protected Route kindly login"});
  }
  else{
   const isUser = await verify(token);
   if(!isUser)
   {
    next("SomeTing Went Wrong Please Relogin")
   }
   req.user=isUser.email;
   next();
  }

}