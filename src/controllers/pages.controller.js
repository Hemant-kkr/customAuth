import {getQuestion} from "../utils/queryDB.js";

export async function authPage(req,res,next) {
    try {
        if(req.signedCookies.authToken)
        {
            res.redirect('/');
            return  
        }
        console.log("authpage ",req.user)
          res.render('pages/auth',{logged:req.user, page:''})
    } catch (error) {
        next(error)
    }
}

export async function homepage(req,res,next) {
    try {
        res.render('pages/homePage',{logged   :req.user, page:'home'})
    } catch (error) {
        
    }
}


export async function profile(req,res,next) {
    try {
        res.render('pages/profile',{logged   :req.user, page:'profile',user:{name:req.user.userName, createdOn:req.user.createdOn,email:req.user.email,userId:req.user.userId}})
    } catch (error) {
        
    }
}


export async function about(req,res,next) {
    try {
        res.render('pages/about',{logged   :req.user, page:'about'})
    } catch (error) {
        
    }
}


export async function contact(req,res,next) {
    try {
        res.render('pages/contact',{logged   :req.user, page:'contact'})
    } catch (error) {
        
    }
}

export async function reqQuestion(req,res,next) {
    const qid = req.query.qid;
   const question =await getQuestion(qid);
   const isup = question.upvotes.includes(req.user.userId);
   const isdown = question.downvotes.includes(req.user.userId); 
     res.render('pages/question',{logged   :req.user, page:'home',question:question,isdown:isdown, isup:isup,count:question.upvotes.length-question.downvotes.length})

  
}