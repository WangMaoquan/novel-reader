<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
    <div class="max-w-md w-full space-y-8">
      <!-- 标题 -->
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">小说阅读器</h1>
        <p class="mt-2 text-gray-600 dark:text-gray-400">创建您的账户</p>
      </div>

      <!-- 注册表单 -->
      <form class="mt-8 space-y-6" @submit.prevent="handleRegister">
        <div class="space-y-4">
          <!-- 昵称输入 -->
          <div>
            <label
              for="nickname"
              class="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              昵称
            </label>
            <input
              id="nickname"
              v-model="form.nickname"
              type="text"
              required
              placeholder="请输入昵称"
              class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <!-- 邮箱输入 -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
              邮箱地址
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              placeholder="your@email.com"
              class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <!-- 密码输入 -->
          <div>
            <label
              for="password"
              class="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              密码
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              minlength="6"
              placeholder="至少 6 位密码"
              class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <!-- 确认密码输入 -->
          <div>
            <label
              for="confirmPassword"
              class="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              确认密码
            </label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              required
              placeholder="再次输入密码"
              class="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <!-- 错误提示 -->
        <div v-if="error" class="text-red-500 text-sm text-center">
          {{ error }}
        </div>

        <!-- 注册按钮 -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <span v-if="loading">注册中...</span>
          <span v-else>注册</span>
        </button>

        <!-- 登录链接 -->
        <div class="text-center">
          <span class="text-gray-600 dark:text-gray-400">已有账户？</span>
          <router-link to="/login" class="ml-1 text-blue-600 hover:text-blue-700 font-medium">
            立即登录
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authService, type RegisterParams } from '@/services/auth';

const router = useRouter();

const form = ref({
  nickname: '',
  email: '',
  password: '',
  confirmPassword: '',
});

const loading = ref(false);
const error = ref('');

async function handleRegister() {
  if (loading.value) return;

  // 验证密码一致性
  if (form.value.password !== form.value.confirmPassword) {
    error.value = '两次输入的密码不一致';
    return;
  }

  // 验证密码长度
  if (form.value.password.length < 6) {
    error.value = '密码长度至少为 6 位';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    const params: RegisterParams = {
      nickname: form.value.nickname,
      email: form.value.email,
      password: form.value.password,
    };
    const response = await authService.register(params);
    authService.setToken(response.token);
    router.push('/');
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'response' in err) {
      const res = err as { response?: { data?: { message?: string } } };
      error.value = res.response?.data?.message || '注册失败，请稍后重试';
    } else {
      error.value = '注册失败，请检查网络连接';
    }
  } finally {
    loading.value = false;
  }
}
</script>
