 import { getAllUsers, setUser } from '../utils/queryDB';

 
 export async function signup (req, res, next)  {
  try {
    const body = req.body;
    const { name, email, password } = body.user;
    if (!name || !email || !password) {
      res.status(404).json({ message: "All feilds Required" });
      return;
    }
    const regesteredUsers = await getAllUsers(
      path.join(__dirname, "DB", "users.json")
    );
    const isExisted = regesteredUsers.find((user) => user.email === email);
    if (isExisted) {
      res.status(409).json({ message: "user already existed with this email" });
      return;
    }
    const newUser ={
      name:name,
      email:email,
      password:password
    }
    const register = await setUser(path.join(__dirname, "DB", "users.json"),newUser);
    if(register)
    {
      res.status(200).json({ message: "Account created Sucessfully"});
    }
  } catch (error) {
    next(error);
  }
}



export async function login(req, res, next)  {
  try {
    const body = req.body;
    const { email, password } = body.user;
    if (!email && !password) {
      res.status(404).json({ message: "All feilds Required" });
      return;
    }
  } catch (error) {
    next(error);
  }
}