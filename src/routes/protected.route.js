import express from 'express';
const router = express.Router();
 import { isLogged } from '../middlewares/isLogged.js';
 import {protectedPage} from '../controllers/protected.controller.js';
router.get('/protected',isLogged,protectedPage)
export default router;