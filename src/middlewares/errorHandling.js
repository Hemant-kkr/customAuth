async function errorHandling (err,req,res,next) {
    res.status(500).json({message:"Something Went Wrong",error:err,file:err.file})
}

export default errorHandling;