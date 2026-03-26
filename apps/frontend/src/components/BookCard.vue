<template>
  <div
    class="group relative bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
    @click="handleClick"
  >
    <!-- 封面图片 -->
    <div class="aspect-[3/4] bg-gray-200 dark:bg-gray-700 overflow-hidden">
      <img
        v-if="book.cover"
        :src="book.cover"
        :alt="book.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <span class="text-4xl text-gray-400">{{ book.title.charAt(0) }}</span>
      </div>
    </div>

    <!-- 书籍信息 -->
    <div class="p-3">
      <h3 class="text-sm font-medium text-gray-900 dark:text-white truncate">
        {{ book.title }}
      </h3>
      <p v-if="book.author" class="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
        {{ book.author }}
      </p>
      <div class="flex items-center justify-between mt-2">
        <span class="text-xs text-gray-400">
          {{ book.fileType.toUpperCase() }}
        </span>
        <span class="text-xs text-gray-400">
          {{ formatFileSize(book.fileSize) }}
        </span>
      </div>
    </div>

    <!-- 删除按钮 -->
    <button
      class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600"
      @click.stop="handleDelete"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Book } from '@/services/book';

interface Props {
  book: Book;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  click: [book: Book];
  delete: [book: Book];
}>();

function handleClick() {
  emit('click', props.book);
}

function handleDelete() {
  emit('delete', props.book);
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
</script>
