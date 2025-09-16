import jwt from "jsonwebtoken";

export const generateToken = async(user_id)=> {
try {

    const token = await jwt.sign({user_id}, process.env.JWT_SECRET, {expiresIn : "7d"})
    console.log(token);
} catch (error) {
    console.log(error);
}
}