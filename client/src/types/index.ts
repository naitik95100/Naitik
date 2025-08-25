export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Post {
  id: string;
  content: string;
  author: string;
  authorId: string;
  likes: Like[];
  comments: Comment[];
  createdAt: string;
}

export interface Like {
  userId: string;
  username: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  content: string;
  author: string;
  authorId: string;
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}