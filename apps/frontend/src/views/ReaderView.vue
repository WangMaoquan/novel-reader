<template>
  <div class="min-h-screen bg-reader-light dark:bg-reader-dark flex flex-col">
    <!-- 顶部导航栏 -->
    <header
      v-show="showHeader"
      class="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-sm transition-transform"
    >
      <div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <button class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" @click="goBack">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-gray-600 dark:text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <h1 class="flex-1 text-center text-sm font-medium text-gray-900 dark:text-white truncate">
          {{ book?.title }}
        </h1>
        <div class="flex items-center gap-2">
          <button
            class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            @click="toggleToc"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 text-gray-600 dark:text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <button
            class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            @click="toggleSettings"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5 text-gray-600 dark:text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- 阅读内容区域 -->
    <main
      ref="contentRef"
      class="flex-1 overflow-y-auto px-4 py-8 cursor-pointer"
      @click="handleContentClick"
      @keydown="handleKeydown"
    >
      <div class="max-w-2xl mx-auto">
        <!-- 加载状态 -->
        <div v-if="loading" class="flex justify-center py-20">
          <svg
            class="animate-spin h-8 w-8 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        </div>

        <!-- 章节标题 -->
        <h2
          v-if="currentChapter"
          class="text-xl font-bold text-center mb-6 text-gray-800 dark:text-gray-200"
        >
          {{ currentChapter.title }}
        </h2>

        <!-- 内容 -->
        <div
          v-if="currentContent"
          class="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap"
          :style="{ fontSize: settings.fontSize + 'px', fontFamily: settings.fontFamily }"
          v-html="formattedContent"
        />
      </div>
    </main>

    <!-- 底部进度条 -->
    <footer
      v-show="showHeader"
      class="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700"
    >
      <div class="max-w-4xl mx-auto px-4 py-2 flex items-center gap-4">
        <button
          class="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
          :disabled="!hasPrevChapter"
          @click="prevChapter"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-gray-600 dark:text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div class="flex-1">
          <input
            type="range"
            :value="progress"
            min="0"
            max="100"
            class="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
            @input="handleProgressChange"
          />
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400 min-w-[40px]">{{ progress }}%</span>
        <button
          class="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
          :disabled="!hasNextChapter"
          @click="nextChapter"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-gray-600 dark:text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </footer>

    <!-- 目录面板 -->
    <TocPanel
      v-if="showToc"
      :chapters="chapters"
      :current-index="currentChapterIndex"
      @select="selectChapter"
      @close="showToc = false"
    />

    <!-- 设置面板 -->
    <SettingsPanel
      v-if="showSettings"
      :settings="settings"
      @update="updateSettings"
      @close="showSettings = false"
    />

    <!-- 书签面板 -->
    <BookmarkPanel
      v-if="showBookmark"
      :bookmarks="bookmarks"
      @select="selectBookmark"
      @delete="deleteBookmark"
      @create="createBookmark"
      @close="showBookmark = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { bookService, type Book } from '@/services/book';
import { readingService, type Bookmark } from '@/services/reading';
import { type Chapter } from '@/services/book';
import { txtParser } from '@/utils/txtParser';
import TocPanel from '@/components/TocPanel.vue';
import SettingsPanel from '@/components/SettingsPanel.vue';
import BookmarkPanel from '@/components/BookmarkPanel.vue';

const route = useRoute();
const router = useRouter();

// 数据
const book = ref<Book | null>(null);
const chapters = ref<Chapter[]>([]);
const currentChapterIndex = ref(0);
const currentContent = ref('');
const loading = ref(true);

// UI 状态
const showHeader = ref(true);
const showToc = ref(false);
const showSettings = ref(false);
const showBookmark = ref(false);
const contentRef = ref<HTMLElement | null>(null);

// 阅读设置
const settings = ref({
  fontSize: 18,
  fontFamily: 'Georgia, Cambria, "Times New Roman", serif',
  theme: 'light' as 'light' | 'dark' | 'sepia',
  lineHeight: 1.8,
});

// 书签
const bookmarks = ref<Bookmark[]>([]);

// 计算属性
const currentChapter = computed(() => chapters.value[currentChapterIndex.value]);

const hasPrevChapter = computed(() => currentChapterIndex.value > 0);

const hasNextChapter = computed(() => currentChapterIndex.value < chapters.value.length - 1);

const progress = computed(() => {
  if (chapters.value.length === 0) return 0;
  return Math.round(((currentChapterIndex.value + 1) / chapters.value.length) * 100);
});

const formattedContent = computed(() => {
  // 简单处理：替换换行为段落
  return currentContent.value
    .split('\n')
    .filter(line => line.trim())
    .map(line => `<p class="mb-4">${line}</p>`)
    .join('');
});

// 方法
async function loadBook() {
  const bookId = route.params.bookId as string;
  loading.value = true;

  try {
    // 获取书籍详情
    book.value = await bookService.getBook(bookId);

    // 根据书籍类型获取章节
    if (book.value.fileType === 'epub') {
      // EPUB 书籍从后端获取章节列表
      const chapterList = await bookService.getChapters(bookId);
      chapters.value = chapterList.map((ch: any) => ({
        index: ch.index,
        title: ch.title,
        content: ch.content || '',
        href: ch.href,
      }));

      // 加载当前章节内容
      if (chapters.value.length > 0) {
        const idx = currentChapterIndex.value || 0;
        const chapterContent = await bookService.getChapterContent(bookId, idx);
        currentContent.value = chapterContent;
      }
    } else {
      // TXT 书籍在前端解析
      const content = await bookService.getBookContent(bookId);
      const result = txtParser.parse(content);
      chapters.value = result.chapters;
    }

    // 加载阅读进度
    const progressData = await readingService.getProgress(bookId);
    if (progressData) {
      currentChapterIndex.value = progressData.chapterIndex;
    }

    // 加载书签
    const bookmarkList = await readingService.getBookmarks(bookId);
    bookmarks.value = bookmarkList;

    // 显示当前章节内容
    if (chapters.value.length > 0) {
      currentContent.value = chapters.value[currentChapterIndex.value].content;
    }
  } catch (err) {
    console.error('Failed to load book:', err);
  } finally {
    loading.value = false;
  }
}

function goBack() {
  router.push('/');
}

function toggleToc() {
  showToc.value = !showToc.value;
}

function toggleSettings() {
  showSettings.value = !showSettings.value;
}

function handleContentClick(event: MouseEvent) {
  const target = event.target as HTMLElement;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const width = rect.width;

  // 点击左侧 1/3 - 上一页
  if (x < width / 3) {
    prevChapter();
  }
  // 点击右侧 1/3 - 下一页
  else if (x > (width * 2) / 3) {
    nextChapter();
  }
  // 点击中间 - 切换头部显示
  else {
    showHeader.value = !showHeader.value;
  }
}

function handleKeydown(event: KeyboardEvent) {
  switch (event.key) {
    case 'ArrowLeft':
    case 'PageUp':
      prevChapter();
      break;
    case 'ArrowRight':
    case 'PageDown':
      nextChapter();
      break;
    case 'Home':
      currentChapterIndex.value = 0;
      break;
    case 'End':
      currentChapterIndex.value = chapters.value.length - 1;
      break;
  }
}

async function prevChapter() {
  if (hasPrevChapter.value) {
    currentChapterIndex.value--;
    if (book.value?.fileType === 'epub') {
      currentContent.value = await bookService.getChapterContent(
        route.params.bookId as string,
        currentChapterIndex.value,
      );
    } else {
      currentContent.value = chapters.value[currentChapterIndex.value].content;
    }
    scrollToTop();
    saveProgress();
  }
}

async function nextChapter() {
  if (hasNextChapter.value) {
    currentChapterIndex.value++;
    if (book.value?.fileType === 'epub') {
      currentContent.value = await bookService.getChapterContent(
        route.params.bookId as string,
        currentChapterIndex.value,
      );
    } else {
      currentContent.value = chapters.value[currentChapterIndex.value].content;
    }
    scrollToTop();
    saveProgress();
  }
}

async function selectChapter(index: number) {
  currentChapterIndex.value = index;
  if (book.value?.fileType === 'epub') {
    currentContent.value = await bookService.getChapterContent(
      route.params.bookId as string,
      index,
    );
  } else {
    currentContent.value = chapters.value[index].content;
  }
  showToc.value = false;
  scrollToTop();
  saveProgress();
}

function handleProgressChange(event: Event) {
  const value = parseInt((event.target as HTMLInputElement).value);
  const index = Math.round((value / 100) * chapters.value.length) - 1;
  if (index >= 0 && index < chapters.value.length) {
    selectChapter(index);
  }
}

function scrollToTop() {
  contentRef.value?.scrollTo({ top: 0, behavior: 'smooth' });
}

async function saveProgress() {
  if (!book.value) return;

  const totalChars = chapters.value.reduce((sum, ch) => sum + (ch.content?.length || 0), 0);
  const readChars = chapters.value
    .slice(0, currentChapterIndex.value)
    .reduce((sum, ch) => sum + (ch.content?.length || 0), 0);
  const currentChars = currentChapter.value?.content?.length || 0;
  const percentage =
    totalChars > 0 ? Math.round(((readChars + currentChars / 2) / totalChars) * 100) : 0;

  try {
    await readingService.saveProgress({
      bookId: book.value.id,
      chapterIndex: currentChapterIndex.value,
      position: 0,
      percentage,
    });
  } catch (err) {
    console.error('Failed to save progress:', err);
  }
}

function updateSettings(newSettings: typeof settings.value) {
  settings.value = newSettings;
  // 应用主题
  applyTheme(newSettings.theme);
}

function applyTheme(theme: string) {
  const root = document.documentElement;
  root.classList.remove('light', 'dark', 'sepia');
  root.classList.add(theme);
}

// 书签相关
async function createBookmark(note?: string) {
  if (!book.value || !currentChapter.value) return;

  try {
    const bookmark = await readingService.createBookmark({
      bookId: book.value.id,
      position: currentChapterIndex.value,
      title: currentChapter.value.title,
      note,
      chapter: currentChapterIndex.value,
    });
    bookmarks.value.push(bookmark);
    showBookmark.value = false;
  } catch (err) {
    console.error('Failed to create bookmark:', err);
  }
}

function selectBookmark(bookmark: Bookmark) {
  selectChapter(bookmark.chapter || 0);
  showBookmark.value = false;
}

async function deleteBookmark(bookmark: Bookmark) {
  try {
    await readingService.deleteBookmark(bookmark.id);
    bookmarks.value = bookmarks.value.filter(b => b.id !== bookmark.id);
  } catch (err) {
    console.error('Failed to delete bookmark:', err);
  }
}

// 生命周期
let headerTimeout: ReturnType<typeof setTimeout>;

onMounted(() => {
  loadBook();

  // 自动隐藏头部
  headerTimeout = setTimeout(() => {
    showHeader.value = false;
  }, 3000);
});

onUnmounted(() => {
  clearTimeout(headerTimeout);
});

// 监听章节变化保存进度
watch(currentChapterIndex, () => {
  saveProgress();
});
</script>
