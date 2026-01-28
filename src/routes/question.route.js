import express from 'express';
const router = express.Router();

import { addQuestion,userPosts,allQuestions, addAnswer,reqAnswers ,vote,answersVote} from '../controllers/question.controller.js';
import { isLogged } from '../middlewares/isLogged.js';
import { attchUser } from '../middlewares/attachUser.js';

router.post('/add',isLogged,attchUser,addQuestion);
router.get('/userq',isLogged,attchUser,userPosts);
router.get('/allques',allQuestions);
router.post('/addanswer',isLogged,attchUser,addAnswer);
router.get('/reqanswers',isLogged,attchUser,reqAnswers);
router.get('/vote',isLogged,attchUser,vote);
router.get('/avote',isLogged,attchUser,answersVote);
export default router;