import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;

  connect() {
    this.socket = io('http://localhost:5000');
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    return this.socket;
  }

  onNewPost(callback: (post: any) => void) {
    if (this.socket) {
      this.socket.on('newPost', callback);
    }
  }

  onPostUpdated(callback: (post: any) => void) {
    if (this.socket) {
      this.socket.on('postUpdated', callback);
    }
  }

  offNewPost() {
    if (this.socket) {
      this.socket.off('newPost');
    }
  }

  offPostUpdated() {
    if (this.socket) {
      this.socket.off('postUpdated');
    }
  }
}

export default new SocketService();