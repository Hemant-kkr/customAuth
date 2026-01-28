import appError from "../utils/appError.js";
import {
  getAllQuestions,
  setQuestion,
  getCreator,
  getQuestion,
  updateQuestions,
  votehandler,
  avotehandler
} from "../utils/queryDB.js";
export async function addQuestion(req, res, next) {
  try {
    const question = req.body.question;
    if (!question.description || !question.category) {
      throw new appError("Question not recieved", 400);
    }
    const author = await getCreator(req.user.userId);
    console.log("author", author, req.user);
    const questionDetails = {
      description: question.description,
      category: question.category,
      author: author,
      createdAt: Date.now(),
      questionId: Math.random(),
      upvotes: [],
      downvotes: [],
      answers: [],
    };
    const uploadQues = await setQuestion(questionDetails);
    if (uploadQues) {
      res.status(200).json({
        status: true,
        message: "Question added Sucessfully",
        questtionDetail: questionDetails,
        author: author,
      });
    }
  } catch (err) {
    next(err);
  }
}

export async function userPosts(req, res, next) {
  try {
    const userId = req.user.userId;
    if (!userId) {
      throw new appError(
        "unable to process request kindly relogin and try",
        404,
      );
    }
    const AllQuestions = await getAllQuestions();
    const userQuestions = AllQuestions.filter(
      (ques) => ques.author.userId === userId,
    );
    res
      .status(200)
      .json({ status: true, message: "sucess", userQuestions: userQuestions });
  } catch (error) {
    next(err);
  }
}

export async function allQuestions(req, res, next) {
  try {
    const AllQuestions = await getAllQuestions();
    res
      .status(200)
      .json({ status: true, message: "sucess", AllQuestions: AllQuestions });
  } catch (error) {
    next(error);
  }
}

export async function addAnswer(req, res, next) {
  try {
    const { questionId, content } = req.body;
    const answer = {
      author: { userId: req.user.userId, userName: req.user.userName },
      answer: content,
      userName: req.user.userName,
      timestamp: Date.now(),
      answerId:Math.random(),
      upvotes: [],
      downvotes: [],
    };
    const updated = await updateQuestions(questionId, answer);
    if (updated) {
      res.status(200).json({
        status: true,
        message: "Answer Added Sucessfully",
        answer: answer,
      });
    }
  } catch (error) {
    next(error);
  }
}

export async function reqAnswers(req, res, next) {
  try {
    const qid = req.query.qid;
    const question = await getQuestion(qid);
    res
      .status(200)
      .json({ message: "sucess", status: true, question: question });
  } catch (error) {
    next(error);
  }
}

export async function vote(req, res, next) {
  try {
    const qid = req.query.qid;
    const btn = req.query.btn;
    const userId = req.user.userId;
    const result = await votehandler(userId, btn, qid);
    res
      .status(200)
      .json({
        message: "sucess",
        status: true,
        count: result.count,
        flag: result.flag,
      });
  } catch (error) {
    next(error);
  }
}

export async function answersVote(req, res, next) {
  try {
      const qid = req.query.qid;
      const aid= req.query.aid;
    const btn = req.query.btn;
    const userId = req.user.userId;
    const result = await avotehandler(userId, btn, qid,aid);
    res
      .status(200)
      .json({
        message: "sucess",
        status: true,
        count: result.count,
        flag: result.flag,
      });
  } catch (error) {
    next(error)
  }
}
