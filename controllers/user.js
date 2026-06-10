import express from "express";
import User from "../models/user.js";
import { generateToken } from "../Services/auth.js";


const registerUser = async (req,res) => {
    try {
        const { username, fullName, email, password} = req.body;

        if(!req.file){
            return res.status(400).render("register-user", {
                error: "Please upload a profile image.",
                values: { username, fullName, email }
            });
        }

        await User.create({
            fullName,
            username,
            email,
            password,
            profileImage: `/profileImages/${req.file.filename}`
        });

        return res.status(201).redirect("/api/auth/v1/login");
    } catch (error) {
        const isDuplicate = error?.code === 11000;
        const duplicateField = isDuplicate ? Object.keys(error.keyPattern || {})[0] : null;
        const message = isDuplicate
            ? `${duplicateField || "User"} already exists. Please try another one.`
            : "Registration failed. Please check your details and try again.";

        return res.status(400).render("register-user", {
            error: message,
            values: req.body
        });
    }
} 

const loginUser = async (req,res) => {
    const { email, password} = req.body;


    const user = await User.findOne({email: email.trim()});

    if (!user) {
        return res.status(401).render("login", {
            error: "User not found. Please register first or check your email.",
            values: { email }
        });
    }

    const isPasswordMatched = await user.matchPassword(password);

    if(!isPasswordMatched){
        return res.status(401).render("login", {
            error: "Password does not match. Please try again.",
            values: { email }
        });

    }

    const token = await generateToken(user);


    return res.status(200).cookie("token",token).redirect("/api/auth/v1/");

}

export { 
    registerUser,
    loginUser,

}
