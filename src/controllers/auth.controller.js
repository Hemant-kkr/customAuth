import { getAllUsers, setUser } from "../utils/queryDB.js";
import {generateToken} from '../utils/tokenGenarator.js'
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function signup(req, res, next) {
  try {
    const body = req.body;
    const { name, email, password } = body.user;
    if (!name || !email || !password) {
      res.status(404).json({ message: "All feilds Required" });
      return;
    }
    const regesteredUsers = await getAllUsers(
    path.join(__dirname, "../../","DB", "users.json"),
    );
    // console.log(typeof regesteredUsers)
    const isExisted = regesteredUsers.find((user) => user.email === email);
    if (isExisted) {
      res.status(409).json({ message: "user already existed with this email" });
      return;
    }
    const newUser = {
      name: name,
      email: email,
      password: password,
    };
    const register = await setUser(
     path.join(__dirname, "../../","DB", "users.json"),
      newUser,
    );
    if (register) {
      res.status(200).json({ message: "Account created Sucessfully" });
    }
  } catch (error) {
    throw error
  }
}

export async function login(req, res, next) {
  try {
    const body = req.body;
    const { email, password } = body.user;
    if (!email && !password) {
      res.status(404).json({ message: "All feilds Required" });
      return;
    }
    const regesteredUsers = await getAllUsers(
      path.join(__dirname, "../../", "DB", "users.json"),
    );
    const isUser = regesteredUsers.find((user) => user.email === email);
    if (!isUser) {
      res.status(404).json({ message: "user not existed kindly signup" });
      return;
    }
    if (isUser.password !== password) {
      res.status(400).json({ message: "Incorrect Password" });
      return;
    }
    const token = await generateToken(email);
    if(!token)
    {
      res.status(500).json({ message: "unable to login" });
       return
    }
    res.cookie("authToken",token,{
      signed:true,
      httpOnly:true,
    })
     res.status(200).json({ message: "Login Sucessfully" ,token:token});
  } catch (error) {
    next(error);
  }
}
