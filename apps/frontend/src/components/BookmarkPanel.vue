<template>
  <div class="fixed inset-0 bg-black/50 z-50 flex justify-end" @click.self="$emit('close')">
    <div class="w-full max-w-sm bg-white dark:bg-gray-900 h-full shadow-lg flex flex-col">
      <!-- 头部 -->
      <div
        class="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700"
      >
        <h2 class="text-lg font-medium text-gray-900 dark:text-white">书签</h2>
        <button
          class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
          @click="$emit('close')"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 text-gray-500"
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

      <!-- 添加书签按钮 -->
      <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <button
          class="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          @click="handleCreate"
        >
          添加书签
        </button>
      </div>

      <!-- 书签列表 -->
      <div class="flex-1 overflow-y-auto">
        <div
          v-if="bookmarks.length === 0"
          class="text-center py-12 text-gray-500 dark:text-gray-400"
        >
          暂无书签
        </div>
        <div
          v-for="bookmark in bookmarks"
          :key="bookmark.id"
          class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
          @click="$emit('select', bookmark)"
        >
          <div class="flex items-start justify-between">
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                {{ bookmark.title }}
              </p>
              <p
                v-if="bookmark.note"
                class="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate"
              >
                {{ bookmark.note }}
              </p>
              <p class="text-xs text-gray-400 dark:text-gray-500 mt-1">
                {{ formatDate(bookmark.createdAt) }}
              </p>
            </div>
            <button
              class="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-500"
              @click.stop="$emit('delete', bookmark)"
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Bookmark } from '@/services/reading';

interface Props {
  bookmarks: Bookmark[];
}

defineProps<Props>();

const emit = defineEmits<{
  select: [bookmark: Bookmark];
  delete: [bookmark: Bookmark];
  create: [note?: string];
  close: [];
}>();

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function handleCreate() {
  // 可以添加一个弹窗让用户输入备注，这里简化为直接创建
  emit('create');
}
</script>
