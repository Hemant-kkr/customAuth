import { getAllUsers, setUser } from "../utils/queryDB.js";
import {generateToken} from '../utils/tokenGenarator.js'
import appError from "../utils/appError.js";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function signup(req, res, next) {
  try {
    const body = req.body;
    const { name, email, password } = body.user;
    if (!name || !email || !password) {
      throw new appError("All feilds Required" ,404);
    }
    const regesteredUsers = await getAllUsers();
    const isExisted = regesteredUsers.find((user) => user.email === email);
    if (isExisted) {
      throw new appError("user already existed with this email",409);
    }
    const date =new Date();
    const newUser = {
      name: name,
      email: email,
      password: password,
      userid:Math.random(),
      createdOn:date.toLocaleDateString()
    };
    const register = await setUser(newUser);
    if (register) {
      res.status(200).json({status:true, message: "Account created Sucessfully" });
    }
  } catch (error) {
   next(error)
  }
}

export async function login(req, res, next) {
  try {
    const body = req.body;
    console.log(body)
    const { email, password } = body.user;
    if (!email && !password) {
      res.status(404).json({ message: "All feilds Required" });
      return;
    }
    const regesteredUsers = await getAllUsers();
    const isUser = regesteredUsers.find((user) => user.email === email);
    if (!isUser) {
      res.status(404).json({ message: "user not existed kindly signup" });
      return;
    }
    if (isUser.password !== password) {
      res.status(400).json({ message: "Incorrect Password" });
      return;
    }
    const token = await generateToken(email,isUser.userid);
    if(!token)
    {
      res.status(500).json({ message: "unable to login" });
       return
    }
    res.cookie("authToken",token,{
      signed:true
    })
     res.status(200).json({ message: "Login Sucessfully" ,token:token,redirect:true,url:'/'});
  } catch (error) {
    next(error);
  }
}


export async function logout(req, res, next) {
  try {
    if (req.user) {
      res.clearCookie('authToken', {
        signed: true,
         path: "/"   
      });

      res.redirect('/auth');
    } else {
       res.redirect('/auth');
    }
  } catch (error) {
    next(error);
  }
}
