import fs from "fs/promises";
import path from "path";
import { json } from "stream/consumers";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const usersFile = path.join(__dirname, "../../", "DB", "users.json");
const questionsFile = path.join(__dirname, "../../", "DB", "questions.json");

export async function getAllUsers() {
  try {
    const regesteredUsers = await fs.readFile(usersFile, "utf-8");
    return JSON.parse(regesteredUsers);
  } catch (error) {
    throw error;
  }
}

export async function setUser(user) {
  try {
    const users = await getAllUsers(usersFile);
    users.push(user);
    await fs.writeFile(usersFile, JSON.stringify(users));
    return true;
  } catch (error) {
    throw error;
  }
}

export async function getAllQuestions() {
  try {
    const AllQuestions = await fs.readFile(questionsFile, "utf-8");
    return JSON.parse(AllQuestions);
  } catch (error) {
    throw error;
  }
}

export async function setQuestion(ques) {
  try {
    const Questions = await getAllQuestions();
    Questions.unshift(ques);
    await fs.writeFile(questionsFile, JSON.stringify(Questions));
    return true;
  } catch (error) {
    throw error;
  }
}

export async function getQuestion(qid) {
  try {
    const Questions = await getAllQuestions();
    const reqQuestion = Questions.find((q) => q.questionId == qid);
    return reqQuestion;
  } catch (error) {
    throw error;
  }
}

export async function getCreator(userId) {
  try {
    const allUsers = await getAllUsers();
    const user = allUsers.find((u) => u.userid === userId);
    if (user) {
      const requser = {
        name: user.name,
        avatarUrl:`https://ui-avatars.com/api/?name=${
    user.name || "User"
  }&size=30&background=28a745&color=fff`,
        userId: user.userid,
      };
      return requser;
    } else {
      return null;
    }
  } catch (error) {
    throw error;
  }
}

export async function updateQuestions(questionId, answer) {
  const allQuestions = await getAllQuestions();
  let index = allQuestions.findIndex((q) => {
    if (q.questionId == questionId) {
      return true;
    }
  });
  allQuestions[index].answers.unshift(answer);
  await fs.writeFile(questionsFile, JSON.stringify(allQuestions));
  return allQuestions[index];
}

export async function votehandler(userId, btn, questionId) {
  const allQuestions = await getAllQuestions();
let flag={
  up:'',
  down:''
}
  let index = allQuestions.findIndex(q => q.questionId == questionId);
  if (index === -1) return null;

  const question = allQuestions[index];
  if (question["downvotes"].includes(userId)) {
    question.downvotes = question.downvotes.filter(u => u != userId);
flag.down="x"
    if (btn !== "downvotes") {
      question[btn].push(userId);
      flag.up="y"
    }

  } 
  else if (question["upvotes"].includes(userId)) {
    question.upvotes  = question.upvotes.filter(u => u != userId);
  flag.up="x"
    if (btn !== "upvotes") {
      question[btn].push(userId);
      flag.down="y"
    }

  } 
  else {
    question[btn].push(userId);
    btn=='upvotes'? flag.up="y":flag.down='y' 
  }

  allQuestions[index] = question;

  await fs.writeFile(
    questionsFile,
    JSON.stringify(allQuestions, null, 2)
  );

  return {  count:question.upvotes.length-question.downvotes.length,flag: flag};
}


export async function avotehandler(userId, btn, questionId,answerId) {
  const allQuestions = await getAllQuestions();
let flag={
  up:'',
  down:''
}
  let index = allQuestions.findIndex(q => q.questionId == questionId);
  if (index === -1) return null;
const question = allQuestions[index];
  const answers = question["answers"];
  const answer =answers.find((a)=>{
    if(a.answerId==answerId)
    {
      return true;
    }
  })
  if (answer["downvotes"].includes(userId)) {
    answer.downvotes = answer.downvotes.filter(u => u != userId);
flag.down="x"
    if (btn !== "downvotes") {
      answer[btn].push(userId);
      flag.up="y"
    }

  } 
  else if (answer["upvotes"].includes(userId)) {
    answer.upvotes  = answer.upvotes.filter(u => u != userId);
  flag.up="x"
    if (btn !== "upvotes") {
      answer[btn].push(userId);
      flag.down="y"
    }

  } 
  else {
    answer[btn].push(userId);
    btn=='upvotes'? flag.up="y":flag.down='y' 
  }

  allQuestions[index] = question;

  await fs.writeFile(
    questionsFile,
    JSON.stringify(allQuestions, null, 2)
  );

  return {  count:answer.upvotes.length-answer.downvotes.length,flag: flag};
}
