import api from './api';

export interface ReadingProgress {
  id: string;
  userId: string;
  bookId: string;
  chapterIndex: number;
  position: number;
  percentage: number;
  lastReadAt: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  bookId: string;
  position: number;
  title: string;
  note?: string;
  chapter?: number;
  createdAt: string;
}

export interface SaveProgressParams {
  bookId: string;
  chapterIndex: number;
  position: number;
  percentage: number;
}

export interface CreateBookmarkParams {
  bookId: string;
  position: number;
  title: string;
  note?: string;
  chapter?: number;
}

export const readingService = {
  // 保存阅读进度
  async saveProgress(params: SaveProgressParams): Promise<ReadingProgress> {
    const response = await api.post<ReadingProgress>('/reading-progress', params);
    return response.data;
  },

  // 获取阅读进度
  async getProgress(bookId: string): Promise<ReadingProgress | null> {
    const response = await api.get<ReadingProgress | null>(`/reading-progress/book/${bookId}`);
    return response.data;
  },

  // 更新阅读进度
  async updateProgress(
    bookId: string,
    data: Partial<SaveProgressParams>,
  ): Promise<ReadingProgress> {
    const response = await api.put<ReadingProgress>(`/reading-progress/book/${bookId}`, data);
    return response.data;
  },

  // 删除阅读进度
  async deleteProgress(bookId: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/reading-progress/book/${bookId}`);
    return response.data;
  },

  // 创建书签
  async createBookmark(params: CreateBookmarkParams): Promise<Bookmark> {
    const response = await api.post<Bookmark>('/bookmarks', params);
    return response.data;
  },

  // 获取书籍的书签列表
  async getBookmarks(bookId: string): Promise<Bookmark[]> {
    const response = await api.get<Bookmark[]>(`/bookmarks/book/${bookId}`);
    return response.data;
  },

  // 获取书签详情
  async getBookmark(id: string): Promise<Bookmark> {
    const response = await api.get<Bookmark>(`/bookmarks/${id}`);
    return response.data;
  },

  // 删除书签
  async deleteBookmark(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/bookmarks/${id}`);
    return response.data;
  },
};
