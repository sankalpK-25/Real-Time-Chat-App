
const onlineUsers = new Map();

function addUser (userId,userProfile, username, socketId){
    return onlineUsers.set(userId, {userProfile, username, socketId});
    
}

function removeUser(userId){
    return onlineUsers.delete(userId);
}


function getOnlineUsers(){
    const users = [];

    onlineUsers.forEach((value, key) => {
        users.push({
            userId: key,
            userProfile: value.userProfile,
            username: value.username,
            socketId: value.socketId
        });
    });

    return users;
}

function getUserByUsername(username){
    for (const [userId, user] of onlineUsers.entries()) {
        if (user.username === username) {
            return {
                userId: userId,
                userProfile: user.userProfile,
                username: user.username,
                socketId: user.socketId
            };
        }
    }
    return null;
}

function getUserById(id){
    const user = onlineUsers.get(id);

    if(!user) return null;

    return {
        userId: id,
        userProfile: user.userProfile,
        username: user.username,
        socketId: user.socketId
    };
}

export {
    addUser,
    removeUser,
    getOnlineUsers,
    getUserByUsername,
    getUserById
}
