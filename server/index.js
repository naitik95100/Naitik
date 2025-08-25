const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

mongoose.connect('mongodb://127.0.0.1:27017/social', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Simple models
const postSchema = new mongoose.Schema({
  author: String,
  content: String,
  createdAt: { type: Date, default: Date.now },
  likes: [String]
});

const commentSchema = new mongoose.Schema({
  postId: mongoose.Schema.Types.ObjectId,
  author: String,
  text: String,
  createdAt: { type: Date, default: Date.now }
});

const Post = mongoose.model('Post', postSchema);
const Comment = mongoose.model('Comment', commentSchema);

// REST endpoints
app.get('/posts', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

app.post('/posts', async (req, res) => {
  const post = await Post.create(req.body);
  io.emit('new_post', post);
  res.json(post);
});

app.post('/posts/:id/like', async (req, res) => {
  const { user } = req.body;
  const post = await Post.findById(req.params.id);
  if (!post.likes.includes(user)) {
    post.likes.push(user);
    await post.save();
    io.emit('like', { postId: post._id, likes: post.likes });
  }
  res.json(post);
});

app.post('/posts/:id/comment', async (req, res) => {
  const comment = await Comment.create({ ...req.body, postId: req.params.id });
  io.emit('comment', comment);
  res.json(comment);
});

io.on('connection', (socket) => {
  console.log('a user connected');
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));