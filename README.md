# Real-time Social Media App

A full-stack social media application with real-time posts, likes, and comments functionality.

## Features

- ✅ User registration and authentication
- ✅ Create and view posts in real-time
- ✅ Like and unlike posts with real-time updates
- ✅ Add comments to posts with real-time updates
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Real-time synchronization using Socket.io
- ✅ JWT-based authentication
- ✅ In-memory data storage (ready for database integration)

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Tailwind CSS for styling
- Socket.io-client for real-time features
- Axios for API calls
- Context API for state management

**Backend:**
- Node.js with Express.js
- Socket.io for real-time communication
- JWT for authentication
- bcrypt for password hashing
- In-memory storage (easily replaceable with database)

## Quick Start

### Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Run the Application

```bash
# From the root directory, run both server and client
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

### Manual Start (Alternative)

You can also start the server and client separately:

```bash
# Terminal 1 - Start the backend server
cd server
npm run dev

# Terminal 2 - Start the frontend client
cd client
npm start
```

## Usage

1. **Register/Login**: Create a new account or login with existing credentials
2. **Create Posts**: Share your thoughts with the community
3. **Interact**: Like and comment on posts from other users
4. **Real-time Updates**: See new posts, likes, and comments instantly without refreshing

## API Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post
- `POST /api/posts/:id/like` - Like/unlike a post
- `POST /api/posts/:id/comment` - Add a comment to a post

## Real-time Events

- `newPost` - Emitted when a new post is created
- `postUpdated` - Emitted when a post is liked or commented on

## Development Notes

- The app uses in-memory storage for simplicity
- For production, replace with a proper database (MongoDB, PostgreSQL, etc.)
- Environment variables can be configured in `server/.env`
- The JWT secret should be changed in production

## Future Enhancements

- Add user profiles and avatars
- Implement post editing and deletion
- Add image/media support
- Implement following/followers system
- Add real-time notifications
- Implement database persistence
- Add search functionality
- Implement pagination for posts

Enjoy building and expanding this social media app!