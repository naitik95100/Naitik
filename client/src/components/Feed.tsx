import React, { useState, useEffect } from 'react';
import { Post } from '../types';
import { postsAPI } from '../services/api';
import socketService from '../services/socket';
import PostForm from './PostForm';
import PostCard from './PostCard';
import Header from './Header';

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
    
    // Connect to socket
    const socket = socketService.connect();
    
    // Listen for new posts
    socketService.onNewPost((newPost: Post) => {
      setPosts(prevPosts => [newPost, ...prevPosts]);
    });
    
    // Listen for post updates (likes, comments)
    socketService.onPostUpdated((updatedPost: Post) => {
      setPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === updatedPost.id ? updatedPost : post
        )
      );
    });
    
    // Cleanup on unmount
    return () => {
      socketService.offNewPost();
      socketService.offPostUpdated();
      socketService.disconnect();
    };
  }, []);

  const loadPosts = async () => {
    try {
      const response = await postsAPI.getPosts();
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = () => {
    // Posts will be updated via socket
  };

  const handlePostUpdated = (updatedPost: Post) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === updatedPost.id ? updatedPost : post
      )
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto pt-8 px-4">
          <div className="flex items-center justify-center py-12">
            <div className="text-lg text-gray-600">Loading posts...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-2xl mx-auto pt-8 px-4">
        <PostForm onPostCreated={handlePostCreated} />
        
        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-2">No posts yet</div>
              <div className="text-gray-400">Be the first to share something!</div>
            </div>
          ) : (
            posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onPostUpdated={handlePostUpdated}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Feed;