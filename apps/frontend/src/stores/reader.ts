import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Chapter, Bookmark, ReaderSettings } from '../types';

export const useReaderStore = defineStore('reader', () => {
  // 当前书籍信息
  const bookId = ref<string>('');
  const bookTitle = ref<string>('');
  const chapters = ref<Chapter[]>([]);

  // 阅读状态
  const currentChapterIndex = ref(0);
  const currentPosition = ref(0);
  const chapterContent = ref<string>('');

  // 书签
  const bookmarks = ref<Bookmark[]>([]);

  // 阅读设置
  const settings = ref<ReaderSettings>({
    fontSize: 18,
    lineHeight: 1.8,
    margin: 20,
    theme: 'light',
    fontFamily: 'serif',
  });

  // 目录显示状态
  const showToc = ref(false);
  const showSettings = ref(false);

  function setBookInfo(id: string, title: string, chapterList: Chapter[]) {
    bookId.value = id;
    bookTitle.value = title;
    chapters.value = chapterList;
  }

  function setCurrentChapter(index: number) {
    currentChapterIndex.value = index;
    currentPosition.value = 0;
  }

  function setCurrentPosition(pos: number) {
    currentPosition.value = pos;
  }

  function setChapterContent(content: string) {
    chapterContent.value = content;
  }

  function updateSettings(newSettings: Partial<ReaderSettings>) {
    settings.value = { ...settings.value, ...newSettings };
  }

  function toggleToc() {
    showToc.value = !showToc.value;
  }

  function toggleSettings() {
    showSettings.value = !showSettings.value;
  }

  function addBookmark(bookmark: Bookmark) {
    bookmarks.value.push(bookmark);
  }

  function removeBookmark(id: string) {
    bookmarks.value = bookmarks.value.filter(b => b.id !== id);
  }

  // 上一章
  function prevChapter() {
    if (currentChapterIndex.value > 0) {
      currentChapterIndex.value--;
      currentPosition.value = 0;
      return true;
    }
    return false;
  }

  // 下一章
  function nextChapter() {
    if (currentChapterIndex.value < chapters.value.length - 1) {
      currentChapterIndex.value++;
      currentPosition.value = 0;
      return true;
    }
    return false;
  }

  return {
    // 状态
    bookId,
    bookTitle,
    chapters,
    currentChapterIndex,
    currentPosition,
    chapterContent,
    bookmarks,
    settings,
    showToc,
    showSettings,
    // 方法
    setBookInfo,
    setCurrentChapter,
    setCurrentPosition,
    setChapterContent,
    updateSettings,
    toggleToc,
    toggleSettings,
    addBookmark,
    removeBookmark,
    prevChapter,
    nextChapter,
  };
});
