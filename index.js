import express from "express";
import dotenv from "dotenv";
dotenv.config();
import authRoute from "./routes/user.js";
import path from "path";
import cookieParser from "cookie-parser";
import { connectToDB } from "./connection.js"
import { setupSockets } from "./Services/sockets.js";
import { verifyUser } from "./Services/auth.js";

import { Server } from "socket.io";
import http  from "http";

const app = express();

const server = http.createServer(app);

const io = new Server(server);

setupSockets(io);

const PORT = process.env.PORT;

connectToDB(process.env.MONGO_URL);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"))

app.use(express.static(path.resolve("./public")));
app.use(express.urlencoded({extended:false}))
app.use(cookieParser());

app.get("/", (req, res) => {
    const token = req.cookies?.token;

    let user = null;

    if(token){
        try {
            user = verifyUser(token);
        } catch (err) {
            res.clearCookie("token");
        }
    }

    return res.render("homepage", { user });
});

app.use("/api/auth/v1", authRoute)

server.listen(PORT,() => console.log(`Server is running on http://localhost:${PORT}/api/auth/v1`));

export default io;
