import api from './api';

export interface Book {
  id: string;
  title: string;
  author?: string;
  cover?: string;
  fileType: 'txt' | 'epub';
  fileSize: number;
  totalChapters?: number;
  chapters?: string;
  userId: string;
  createdAt: string;
}

export interface Chapter {
  id: string;
  index: number;
  title: string;
  href?: string;
  bookId: string;
}

export interface BookListResponse {
  books: Book[];
  total: number;
}

export const bookService = {
  // 获取书籍列表
  async getBooks(): Promise<Book[]> {
    const response = await api.get<Book[]>('/books');
    return response.data;
  },

  // 获取书籍详情
  async getBook(id: string): Promise<Book> {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },

  // 上传书籍
  async uploadBook(file: File): Promise<Book> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post<Book>('/books', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },

  // 删除书籍
  async deleteBook(id: string): Promise<{ success: boolean }> {
    const response = await api.delete<{ success: boolean }>(`/books/${id}`);
    return response.data;
  },

  // 获取书籍内容（txt）
  async getBookContent(id: string): Promise<string> {
    const response = await api.get<string>(`/books/${id}/content`);
    return response.data;
  },

  // 获取章节列表
  async getChapters(id: string): Promise<Chapter[]> {
    const response = await api.get<Chapter[]>(`/books/${id}/chapters`);
    return response.data;
  },

  // 获取章节内容
  async getChapterContent(bookId: string, chapterIndex: number): Promise<string> {
    const response = await api.get<string>(`/books/${bookId}/chapters/${chapterIndex}/content`);
    return response.data;
  },
};
