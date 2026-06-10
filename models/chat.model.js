import mongoose from "mongoose";

const chatSchema = mongoose.Schema({
    participants: {
        type: Array,
    },
    messages: {
        type: Array,

    }
    
}, {timestamps: true});


const Chat = mongoose.model("chat", chatSchema);


export default Chat;
