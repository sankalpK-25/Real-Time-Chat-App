import mongoose from "mongoose";

const messageSchema = mongoose.Schema({
    from: {
        type: mongoose.Types.ObjectId,
        ref: "user"
    },
    to: {
        type: mongoose.Types.ObjectId,
        ref: "user"
    },
    chat: {
        type: mongoose.Types.ObjectId,
        ref: "chats"
    },
    text: {
        type: String,
    },
    sentAt: {
        type: String,
    },
    isRead: {
        type: Boolean,
    }
}, {timestamps: true });


const Message = mongoose.model("message", messageSchema);

export default Message;