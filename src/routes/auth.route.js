import express from 'express'
import morgan  from 'morgan';
const  router = express.Router();
import { login,signup,logout } from '../controllers/auth.controller.js';
import { attchUser } from '../middlewares/attachUser.js';

router.post('/signup',signup);
router.post('/login',login);
router.get('/logout',attchUser,logout);

export default router;