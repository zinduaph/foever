import jwt from "jsonwebtoken"


const authUser = (req,res,next) => {
    const token = req.headers.token;
    if(!token) {
        res.json({success:false,message:"not authorized login again"} )
    }

   try {
     const token_decode = jwt.verify(token,process.env.JWT_SECRET_KEY)
    req.body.userId = token_decode.id
    next();
   } catch (error) {
    return res.json({success:false,message:error.message})
   }
}

export default authUser;