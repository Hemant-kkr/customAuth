import express from 'express';
const router = express.Router();
import { homepage,authPage,profile,contact,about,reqQuestion } from '../controllers/pages.controller.js';
import { isLogged } from '../middlewares/isLogged.js';
import {attchUser} from '../middlewares/attachUser.js'

router.get('/',isLogged,attchUser, homepage)
router.get('/auth',authPage);
router.get('/profile',isLogged,attchUser,profile)
router.get('/contact',attchUser,contact)
router.get('/about',attchUser,about)
router.get('/reqquestion',isLogged,attchUser,reqQuestion);

export default  router;