<template>
  <div class="fixed inset-0 bg-black/50 z-50 flex items-end" @click.self="$emit('close')">
    <div
      class="w-full bg-white dark:bg-gray-900 rounded-t-2xl shadow-lg max-h-[70vh] overflow-y-auto"
    >
      <!-- 头部 -->
      <div
        class="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700"
      >
        <h2 class="text-lg font-medium text-gray-900 dark:text-white">阅读设置</h2>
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

      <!-- 设置项 -->
      <div class="px-4 py-6 space-y-6">
        <!-- 主题选择 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
            >主题</label
          >
          <div class="flex gap-3">
            <button
              v-for="themeOption in themes"
              :key="themeOption.value"
              class="flex-1 py-3 rounded-lg border-2 transition-colors"
              :class="
                settings.theme === themeOption.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700'
              "
              @click="updateTheme(themeOption.value)"
            >
              <div class="w-8 h-8 mx-auto rounded-full mb-2" :class="themeOption.bgClass" />
              <span class="text-xs text-gray-600 dark:text-gray-400">{{ themeOption.label }}</span>
            </button>
          </div>
        </div>

        <!-- 字体大小 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            字号: {{ settings.fontSize }}px
          </label>
          <input
            type="range"
            :value="settings.fontSize"
            min="12"
            max="28"
            class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
            @input="updateFontSize"
          />
        </div>

        <!-- 行间距 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            行距: {{ settings.lineHeight }}
          </label>
          <input
            type="range"
            :value="settings.lineHeight * 10"
            min="15"
            max="30"
            class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
            @input="updateLineHeight"
          />
        </div>

        <!-- 字体选择 -->
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3"
            >字体</label
          >
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="font in fonts"
              :key="font.value"
              class="py-2 px-3 text-sm rounded-lg border-2 transition-colors"
              :class="
                settings.fontFamily === font.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                  : 'border-gray-200 dark:border-gray-700'
              "
              :style="{ fontFamily: font.value }"
              @click="updateFontFamily(font.value)"
            >
              {{ font.label }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Settings {
  fontSize: number;
  fontFamily: string;
  theme: 'light' | 'dark' | 'sepia';
  lineHeight: number;
}

interface Props {
  settings: Settings;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  update: [settings: Settings];
  close: [];
}>();

const themes = [
  { value: 'light' as const, label: '白天', bgClass: 'bg-gray-100' },
  { value: 'dark' as const, label: '夜间', bgClass: 'bg-gray-800' },
  { value: 'sepia' as const, label: '护眼', bgClass: 'bg-amber-100' },
];

const fonts = [
  { value: 'Georgia, Cambria, "Times New Roman", serif', label: '衬线' },
  { value: 'system-ui, -apple-system, sans-serif', label: '无衬线' },
  { value: 'Menlo, Monaco, monospace', label: '等宽' },
];

function updateTheme(theme: 'light' | 'dark' | 'sepia') {
  emit('update', { ...props.settings, theme });
}

function updateFontSize(event: Event) {
  const fontSize = parseInt((event.target as HTMLInputElement).value);
  emit('update', { ...props.settings, fontSize });
}

function updateLineHeight(event: Event) {
  const lineHeight = parseInt((event.target as HTMLInputElement).value) / 10;
  emit('update', { ...props.settings, lineHeight });
}

function updateFontFamily(fontFamily: string) {
  emit('update', { ...props.settings, fontFamily });
}
</script>
