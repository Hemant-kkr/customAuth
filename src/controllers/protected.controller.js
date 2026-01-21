export async function protectedPage(req,res,next) {
    res.status(200).json({message:'<h1>This is protected route</h1>'})
}