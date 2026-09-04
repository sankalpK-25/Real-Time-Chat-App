
import { verifyUser } from "../Services/auth.js";
import User from "../models/user.js";

const validateUser = (req,res,next) => {


    const token = req.cookies?.token;

    if(!token) return res.redirect("/api/auth/v1/login");

    let user;
    try {
        user = verifyUser(token);
    } catch (err) {
        res.clearCookie("token");
        return res.redirect("/api/auth/v1/login");
    }

    if(!user){
        res.clearCookie("token");
        return res.redirect("/api/auth/v1/login");
    }

    req.user = user;

    next();

}

export {
    validateUser
}