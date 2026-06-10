import mongoose from "mongoose";
import crypto from "crypto";

const userSchema = mongoose.Schema({
    fullName: {
        type: String,
        required : true,
    },
    username: {
        type : String,
        unique : true,
        required : true,
    },
    profileImage: {
        type: String,
        default: "/default-avatar.png"
    },
    coverImage: {
        type: String,
    },
    email: {
        type : String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    salt: {
        type: String
    }

}, {timestamps : true});

userSchema.pre("save" , function () {
    const user = this;
    if(!user.isModified("password")) return;

    let password = user.password;

    const salt = crypto.randomBytes(16).toString();

    const hashedPassword = crypto.createHash("sha256",salt).update(password).digest("hex");

    this.password = hashedPassword;
    this.salt = salt;

});

userSchema.methods.matchPassword = async function (password) {
    const user = this;

    const hashedPassword = crypto.createHash("sha256", this.salt).update(password).digest("hex");

    
    if(hashedPassword === this.password){
        return true
    }else{
        return false;
    }
}

const User = mongoose.model("user", userSchema);

export default User;
