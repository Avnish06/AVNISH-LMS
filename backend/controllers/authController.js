import validator from "validator";
import { User } from "../Models/user.Model";
import bcrypt from "bacryptjs"
import { generateToken } from "../config/token";

export const signup = async(req, res) => {
try {

    const{name, email, password, role} = req.body;
    let existUser = await User.find({email});
    if(existUser){

      return res.status(400).json({message: "User already exist"})
    }
    if(!validator.isEmail(email)){
        return res.status(400).json({message: "Invalid Email"})
    }
    if(password.length<8) 
    {
       return res.status(400).json({message: "Password should be greater then 8 character"})
    }

    let hashPassword =  bcrypt.hash(password, 10);
    const user = await User.create ({

        name,
        email,
        password : hashPassword,
        role,
    })
        let token = await generateToken(user._id)
        req.cookie("token", token, {
           
            httpOnly : true,
            secure: false,
            sameSite: "strict",
            maxAge : 7*24*60*60*1000,

        })

return res.status(201).json(user)
} catch (error) {

    return res.status(500).json({message:"Signup Failed", error: error.message})
}
}

export const login = async(req, res)=> {

   try {
     const {email, password} = req.body;
     let user = await User.findOne({email})
 
      if(!user){
 
         return res.status(404).json({message: "User not found, please signup"})
      }
 
      let isMatch = await bcrypt.compare(password, user.password)
 
       if(!isMatch) {
 
          return res.status(409).json({message: "Incorrect Password"})
       }
 
       let token = await generateToken(user._id)
 
       res.cookie("token", token, {
 
         httpOnly : true,
         secure: false,
         sameSite: "strict",
         maxAge: 7*24*60*60*1000,
       })
 
       return res.status(200).json(user)
   } catch (error) {
    res.status(500).json({message: "Login Failed", error: error.message})
   }
}

export const logOut = async(req, res) => {

     try {
        await res.clearCookie("token")
          return res.status(200).json({message: "Logout successfully"})
     } catch (error) {
           
        res.status(500).json({message: "Logout Successfully", error: error.message})
     }

}