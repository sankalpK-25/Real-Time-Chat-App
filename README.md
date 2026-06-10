# Real-Time Chat App v1

A real-time chat application built with **Node.js**, **Express**, **Socket.io**, and **MongoDB**. This application enables users to communicate in real-time with features like user authentication, online user tracking, and instant messaging.

## Features

- **User Authentication**: Secure login and registration system using JWT
- **Real-Time Messaging**: Instant message delivery using Socket.io
- **Online User Tracking**: See which users are currently online
- **User Profiles**: User profile images and management
- **Responsive Design**: Clean and user-friendly interface with CSS styling

## Tech Stack

- **Backend**: Node.js with Express.js framework
- **Real-Time Communication**: Socket.io
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Uploads**: Multer for handling profile images
- **Template Engine**: EJS for server-side rendering
- **Development**: Nodemon for auto-reload during development

## Project Structure

```
├── connection.js           # MongoDB connection configuration
├── index.js               # Application entry point
├── package.json           # Project dependencies and scripts
├── onlineUsers.json       # Online users data storage
├── dependencies.txt       # Project dependencies list
│
├── controllers/
│   └── user.js           # User-related controllers
│
├── middlewares/
│   └── auth.middleware.js # Authentication middleware
│
├── models/
│   ├── chat.model.js     # Chat model schema
│   ├── message.model.js  # Message model schema
│   └── user.js           # User model schema
│
├── Services/
│   ├── auth.js           # Authentication service
│   ├── onlineUsers.js    # Online users management
│   └── sockets.js        # Socket.io event handlers
│
├── routes/
│   └── user.js           # User routes
│
├── public/
│   ├── profileImages/    # User profile image storage
│   └── styles/
│       ├── auth.css      # Authentication pages styling
│       └── new-chat.css  # Chat page styling
│
└── views/
    ├── homepage.ejs      # Home page template
    ├── login.ejs         # Login page template
    ├── new-chat.ejs      # Chat interface template
    └── register-user.ejs # User registration template
```

## Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm** or **yarn**

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Real-Time Chat App v1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory and add the following:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/chat-app
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```
   
   For MongoDB Atlas:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chat-app
   ```

4. **Start the application**

   **Development mode** (with auto-reload):
   ```bash
   npm run dev
   ```

   **Production mode**:
   ```bash
   npm start
   ```

5. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Dependencies

The application uses the following npm packages:

- **express** - Web framework
- **socket.io** - Real-time bidirectional communication
- **mongoose** - MongoDB object modeling
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variable management
- **ejs** - Template engine
- **multer** - File upload handling
- **cookie-parser** - Cookie parsing middleware
- **nodemon** - Development tool (auto-reload)

## Usage

### User Registration
1. Navigate to the registration page
2. Fill in your details
3. Create an account

### Login
1. Go to the login page
2. Enter your credentials
3. Access the chat interface

### Real-Time Chat
1. Once logged in, you can see online users
2. Select a user to start a conversation
3. Messages are delivered in real-time
4. Upload profile images from your profile settings

## Socket.io Events

Common Socket.io events used in this application:

- `connect` - User connects to the server
- `disconnect` - User disconnects from the server
- `send-message` - Send a message to another user
- `receive-message` - Receive a message from another user
- `user-online` - User comes online
- `user-offline` - User goes offline
- `typing` - User is typing indicator

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

## Development

### Running in Development Mode
```bash
npm run dev
```

This starts the server with nodemon, which automatically restarts the server when you make changes to your code.

### File Upload
Profile images are stored in the `public/profileImages/` directory.

## Troubleshooting

### Connection Issues
- Ensure MongoDB is running on your machine or MongoDB Atlas is accessible
- Check your MongoDB connection string in `.env`

### Port Already in Use
- Change the PORT in `.env` to an available port
- Or kill the process using the current port

### Socket.io Connection Issues
- Check browser console for errors
- Ensure Socket.io is properly configured on both client and server

## Future Enhancements

- Add group chat functionality
- Implement message search
- Add typing indicators
- Message read receipts
- User status (online, away, busy)
- Message history pagination
- User blocking functionality
- Admin dashboard

## License

ISC

## Author

Your Name/Team

---

**Note:** Remember to add `.env` and `node_modules/` to your `.gitignore` file before committing to version control. These are already configured in the repository.
