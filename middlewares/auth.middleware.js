
import { verifyUser } from "../Services/auth.js";
import User from "../models/user.js";

const validateUser = (req,res,next) => {


    const token = req.cookies?.token;

    if(!token) return res.redirect("/api/auth/v1/login");

     const user = verifyUser(token);

    if(!user){
        throw new Error("Invalid token!!");
    }

    req.user = user;

    next();

}

export {
    validateUser
}