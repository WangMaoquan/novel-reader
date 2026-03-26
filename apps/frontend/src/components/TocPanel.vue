<template>
  <div class="fixed inset-0 bg-black/50 z-50 flex justify-end" @click.self="$emit('close')">
    <div class="w-full max-w-sm bg-white dark:bg-gray-900 h-full shadow-lg flex flex-col">
      <!-- 头部 -->
      <div
        class="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700"
      >
        <h2 class="text-lg font-medium text-gray-900 dark:text-white">目录</h2>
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

      <!-- 章节列表 -->
      <div class="flex-1 overflow-y-auto">
        <div
          v-for="(chapter, index) in chapters"
          :key="index"
          class="px-4 py-3 border-b border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
          :class="{ 'bg-blue-50 dark:bg-blue-900/30': index === currentIndex }"
          @click="$emit('select', index)"
        >
          <span
            class="text-sm"
            :class="
              index === currentIndex
                ? 'text-blue-600 dark:text-blue-400 font-medium'
                : 'text-gray-700 dark:text-gray-300'
            "
          >
            {{ chapter.title }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Chapter } from '@/utils/txtParser';

interface Props {
  chapters: Chapter[];
  currentIndex: number;
}

defineProps<Props>();

defineEmits<{
  select: [index: number];
  close: [];
}>();
</script>
