<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- 顶部导航 -->
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <h1 class="text-xl font-bold text-gray-900 dark:text-white">我的书架</h1>
        <div class="flex items-center gap-4">
          <BookUpload @success="handleUploadSuccess" @error="handleUploadError" />
        </div>
      </div>
    </header>

    <!-- 书籍列表 -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <!-- 加载状态 -->
      <div v-if="loading" class="flex justify-center py-12">
        <svg
          class="animate-spin h-8 w-8 text-blue-600"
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

      <!-- 空状态 -->
      <div v-else-if="books.length === 0" class="text-center py-12">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-white">还没有书籍</h3>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">上传您的第一本书开始阅读吧</p>
      </div>

      <!-- 书籍网格 -->
      <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <BookCard
          v-for="book in books"
          :key="book.id"
          :book="book"
          @click="handleBookClick"
          @delete="handleBookDelete"
        />
      </div>
    </main>

    <!-- 删除确认弹窗 -->
    <div
      v-if="showDeleteConfirm"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      @click.self="showDeleteConfirm = false"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-sm mx-4">
        <h3 class="text-lg font-medium text-gray-900 dark:text-white">确认删除</h3>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
          确定要删除《{{ bookToDelete?.title }}》吗？此操作无法撤销。
        </p>
        <div class="mt-4 flex justify-end gap-3">
          <button
            class="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            @click="showDeleteConfirm = false"
          >
            取消
          </button>
          <button
            class="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700"
            @click="confirmDelete"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { bookService, type Book } from '@/services/book';
import BookCard from '@/components/BookCard.vue';
import BookUpload from '@/components/BookUpload.vue';

const router = useRouter();

const books = ref<Book[]>([]);
const loading = ref(true);
const showDeleteConfirm = ref(false);
const bookToDelete = ref<Book | null>(null);

onMounted(async () => {
  await loadBooks();
});

async function loadBooks() {
  loading.value = true;
  try {
    books.value = (await bookService.getBooks()).data;
  } catch (err) {
    console.error('Failed to load books:', err);
  } finally {
    loading.value = false;
  }
}

function handleBookClick(book: Book) {
  router.push(`/reader/${book.id}`);
}

function handleBookDelete(book: Book) {
  bookToDelete.value = book;
  showDeleteConfirm.value = true;
}

async function confirmDelete() {
  if (!bookToDelete.value) return;

  try {
    await bookService.deleteBook(bookToDelete.value.id);
    books.value = books.value.filter(b => b.id !== bookToDelete.value?.id);
  } catch (err) {
    console.error('Failed to delete book:', err);
  } finally {
    showDeleteConfirm.value = false;
    bookToDelete.value = null;
  }
}

function handleUploadSuccess(book: Book) {
  books.value.unshift(book);
}

function handleUploadError(message: string) {
  console.error('Upload failed:', message);
}
</script>
