<template>
  <div class="relative">
    <!-- 上传按钮 -->
    <button
      type="button"
      class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      @click="triggerUpload"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
      <span>上传书籍</span>
    </button>

    <!-- 文件输入 -->
    <input
      ref="fileInput"
      type="file"
      accept=".txt,.epub"
      class="hidden"
      @change="handleFileChange"
    />

    <!-- 上传中的覆盖层 -->
    <div
      v-if="uploading"
      class="absolute inset-0 bg-white/80 dark:bg-gray-800/80 flex items-center justify-center rounded-lg"
    >
      <div class="flex items-center gap-2">
        <svg
          class="animate-spin h-5 w-5 text-blue-600"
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
        <span class="text-sm text-gray-600 dark:text-gray-400">上传中...</span>
      </div>
    </div>

    <!-- 错误提示 -->
    <div v-if="error" class="absolute top-full left-0 mt-2 w-full">
      <div
        class="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-3 py-2 rounded-lg"
      >
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { bookService, type Book } from '@/services/book';

const emit = defineEmits<{
  success: [book: Book];
  error: [message: string];
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const uploading = ref(false);
const error = ref('');

function triggerUpload() {
  fileInput.value?.click();
}

async function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (!file) return;

  // 验证文件类型
  const ext = file.name.toLowerCase().split('.').pop();
  if (!['txt', 'epub'].includes(ext || '')) {
    error.value = '只支持 TXT 和 EPUB 格式';
    setTimeout(() => {
      error.value = '';
    }, 3000);
    return;
  }

  // 验证文件大小 (50MB)
  if (file.size > 50 * 1024 * 1024) {
    error.value = '文件大小不能超过 50MB';
    setTimeout(() => {
      error.value = '';
    }, 3000);
    return;
  }

  uploading.value = true;
  error.value = '';

  try {
    const book = await bookService.uploadBook(file);
    emit('success', book);
    // 清空 input 以便重复上传同一文件
    target.value = '';
  } catch (err: unknown) {
    let message = '上传失败，请稍后重试';
    if (err && typeof err === 'object' && 'response' in err) {
      const res = err as { response?: { data?: { message?: string } } };
      message = res.response?.data?.message || message;
    }
    error.value = message;
    emit('error', message);
    setTimeout(() => {
      error.value = '';
    }, 3000);
  } finally {
    uploading.value = false;
  }
}
</script>
