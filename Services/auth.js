import jwt from "jsonwebtoken";


const generateToken = (user) => {
    const payload = {
        _id: user._id,
        fullName : user.fullName,
        username : user.username,
        profileImage : user.profileImage,
        email: user.email,
        password: user.password,
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET);

    return token;
}


const verifyUser = (token) => {

    const user = jwt.verify(token, process.env.JWT_SECRET);

    return user;
}

export {
    generateToken,
    verifyUser
}