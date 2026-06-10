
import { addUser, removeUser, getOnlineUsers, getUserByUsername, getUserById} from "./onlineUsers.js"
import Chat from "../models/chat.model.js";
import Message from "../models/message.model.js";

const setupSockets = (io) => {
    io.on("connection", (socket) => {

        console.log("connected: ", socket.id);

        socket.currentChat = null;
        

        socket.on("register", (user) => {

            const {userId,userProfile, username} = user
                socket.userId = userId;
                addUser(userId, userProfile, username, socket.id);

                console.log(`${username} registered`);
                

                io.emit("online-users", () => {

                    const users = getOnlineUsers();

                    socket.emit("online-users", users);
                })

                socket.on("online-users", () => {

                    socket.emit( "online-users", getOnlineUsers());
                })
                
            })   


             socket.on("user-selected",async (data) => {

                try {
                    const {sender, selectedUser} = data;

                    let chat = await Chat.findOne({
                                participants: {
                                    $all: [data.sender, data.selectedUser]
                                }
                    });

                    if(!chat){
    
                        chat = await Chat.create({
                            participants: [data.sender, data.selectedUser],
                            messages : []
                        });

                        console.log("New Chat: ",chat);

                    }

                    socket.currentChat = chat;


                    const readResult = await Message.updateMany({
                        chat: chat._id,
                        from: data.selectedUser,
                        to: data.sender,
                        isRead: false
                    }, {
                        $set: { isRead: true }
                    });

                    if(readResult.modifiedCount > 0){
                        const selectedOnlineUser = getUserById(data.selectedUser);
                        const currentOnlineUser = getUserById(data.sender);

                        if(selectedOnlineUser && currentOnlineUser){
                            io.to(selectedOnlineUser.socketId).emit("messages-read", {
                                chatId: chat._id,
                                readBy: currentOnlineUser.username
                            });
                        }
                    }

                    const messages = await Message.find({
                        chat: chat._id
                    }).populate("from", "username").populate("to", "username");


                    socket.emit("chat-history", messages);


                } catch (error) {

                    console.error(error);
                    
                    socket.emit("error", "Failed to load the Chat");
                    
                }
        });




                socket.on("message", async (data) => {

                    try {
                        
                        console.log("text: ", data);
    
                        const { senderUsername, recepientUsername, text } = data;

                        if(!text?.trim()) return;

                        if(senderUsername === recepientUsername) {
                            return socket.emit("error", "You can't message Yourself");
                        }

                        const chat = socket.currentChat;

                        if(!chat) {
                            return socket.emit("error", "Select a user First");
                        }

                        
                        // Find user by username instead of userId
                        const recepient = getUserByUsername(recepientUsername);
                        const sender = getUserByUsername(senderUsername);

                        if(!sender) {
                            return socket.emit("error", "Sender Not Found");
                        }

                        if(!recepient) {
                            return socket.emit("error", "Recipient Not Found");
                        }

                        const recipientSocket = io.sockets.sockets.get(recepient.socketId);
                        const isRecipientReadingChat = recipientSocket?.currentChat?._id?.toString() === chat._id.toString();
                        
                        const newMessage = await Message.create({
                            from: sender.userId,
                            to: recepient.userId,
                            chat: chat._id,
                            text: text,
                            isRead: isRecipientReadingChat,
                        });

                        console.log(newMessage);
                        
                        chat.messages.push(newMessage._id)
                        
                        await chat.save({validateBeforeSave: false});
                        
                        if(recepient){
                            
                            io.to(recepient.socketId).emit("private-message", {
                                messageId: newMessage._id,
                                message: text,
                                sender: sender.username,
                                time: newMessage.createdAt
                            })

                            if(isRecipientReadingChat){
                                socket.emit("messages-read", {
                                    chatId: chat._id,
                                    readBy: recepient.username
                                });
                            }
    
                        } 

                        console.log("message saved: ", newMessage);
                        

                    } catch (error) {
                        
                        console.error(error);
                    
                        socket.emit("error", "Failed to Send message");

                    }
                    

                })
            

        socket.on("disconnect", () => {

            console.log("Disconnected: ", socket.id);

            if(socket.userId){
                removeUser(socket.userId);

                io.emit("online-users", getOnlineUsers());
            }
            
        })

       
})
}

export {
    setupSockets,
}
