import express from "express";
import { registerUser, loginUser } from "../controllers/user.js";
import multer from "multer";
import { validateUser } from "../middlewares/auth.middleware.js";
const router = express.Router();


const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,"./public/profileImages")
    },
    filename: function(req,file,cb){
        cb(null, `${Date.now()} - ${file.originalname}`);
    }
})

const upload = multer({ storage : storage})


router.post("/register", upload.single("profileImage"), registerUser);

router.get("/register", (req,res) => { return res.render("register-user", { error: null, values: {} }) });

router.get("/login", (req,res) => { return res.render("login", { error: null, values: {} }) });

router.post("/login", loginUser);

router.get("/", validateUser, (req,res) => { return res.render("new-chat", {user: req.user}) } );

router.get("/newChat",validateUser, (req,res) => { return res.render("new-chat", {user: req.user})})


export default router;
