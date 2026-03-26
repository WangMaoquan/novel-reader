<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- 顶部导航 -->
    <header class="bg-white dark:bg-gray-800 shadow-sm">
      <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <button class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" @click="goBack">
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
        <h1 class="text-lg font-bold text-gray-900 dark:text-white">设置</h1>
        <div class="w-8" />
      </div>
    </header>

    <!-- 设置内容 -->
    <main class="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <!-- 用户信息 -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-4">账户信息</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-gray-500 dark:text-gray-400">邮箱</label>
            <p class="text-gray-900 dark:text-white">{{ user?.email }}</p>
          </div>
          <div>
            <label class="block text-sm text-gray-500 dark:text-gray-400">昵称</label>
            <p class="text-gray-900 dark:text-white">{{ user?.nickname || '未设置' }}</p>
          </div>
        </div>
      </div>

      <!-- 阅读设置 -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-4">阅读偏好</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm text-gray-500 dark:text-gray-400 mb-2">默认主题</label>
            <div class="flex gap-3">
              <button
                v-for="themeOption in themes"
                :key="themeOption.value"
                class="flex-1 py-2 rounded-lg border-2 transition-colors"
                :class="
                  settings.theme === themeOption.value
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                    : 'border-gray-200 dark:border-gray-700'
                "
                @click="updateTheme(themeOption.value)"
              >
                <span class="text-sm text-gray-700 dark:text-gray-300">{{
                  themeOption.label
                }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 登出按钮 -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <button
          class="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          @click="handleLogout"
        >
          退出登录
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authService } from '@/services/auth';

const router = useRouter();

interface User {
  id: string;
  email: string;
  nickname?: string;
}

const user = ref<User | null>(null);
const settings = ref({
  theme: 'light' as 'light' | 'dark' | 'sepia',
});

const themes = [
  { value: 'light' as const, label: '白天' },
  { value: 'dark' as const, label: '夜间' },
  { value: 'sepia' as const, label: '护眼' },
];

function goBack() {
  router.push('/');
}

function updateTheme(theme: 'light' | 'dark' | 'sepia') {
  settings.value.theme = theme;
}

function handleLogout() {
  authService.removeToken();
  router.push('/login');
}
</script>
