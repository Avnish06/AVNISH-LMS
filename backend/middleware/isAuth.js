
const isAuth = async(req, res, next) =>{
try {
   
       let {token} = req.cookies
      if(!token) {
         return req.status(400).json({message:"User dont have tokens"})
      }
       
      let verifyToken = jwt.verify(token, process.env.JWR_SECRET)
      
      if(!jwtVerify) {
         return req.status(400).json({message:"User dont have tokens"})
      }
   
      req.userId = verifyToken.userId
      next()
} catch (error) {
   return req.status(400).json({message: "Error is happening there"})
}
}

export default isAuth;