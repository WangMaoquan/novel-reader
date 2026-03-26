// 用户相关类型
export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar?: string;
  settings: ReaderSettings;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  nickname: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// 书籍相关类型
export interface Book {
  id: string;
  title: string;
  author?: string;
  cover?: string;
  fileType: 'txt' | 'epub';
  fileSize: number;
  totalChapters: number;
  createdAt: string;
  progress?: ReadingProgress;
}

export interface BookDetail extends Book {
  chapters: Chapter[];
}

export interface Chapter {
  index: number;
  title: string;
  href?: string;
}

// 阅读进度类型
export interface ReadingProgress {
  chapterIndex: number;
  position: number;
  percentage: number;
  lastReadAt: string;
}

// 书签类型
export interface Bookmark {
  id: string;
  bookId: string;
  chapterIndex: number;
  position: number;
  content: string;
  note?: string;
  createdAt: string;
}

// 阅读设置类型
export interface ReaderSettings {
  fontSize: number;
  lineHeight: number;
  margin: number;
  theme: 'light' | 'sepia' | 'dark';
  fontFamily: 'serif' | 'sans';
}

// API 响应类型
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}
