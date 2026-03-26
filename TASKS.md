# 小说阅读器开发任务列表

## 已完成

- [x] #1 创建项目根目录和基础结构
- [x] #2 初始化 Vue 3 前端项目
- [x] #3 配置 TailwindCSS
- [x] #4 初始化 NestJS 后端项目
- [x] #5 配置后端数据库和认证模块
- [x] #22 配置后端数据库连接 - TypeORM + SQLite 连接配置
- [x] #23 创建 User 实体 - 用户表（id, email, password, nickname, avatar, settings, createdAt）
- [x] #24 创建 Book 实体 - 书籍表（id, title, author, cover, filePath, fileType, fileSize, totalChapters, chapters, userId, createdAt）
- [x] #25 创建 ReadingProgress 实体 - 阅读进度表（id, userId, bookId, chapterIndex, position, percentage, lastReadAt）
- [x] #26 创建 Bookmark 实体 - 书签表（id, userId, bookId, chapterIndex, position, content, note, createdAt）
- [x] #27 创建 Auth 模块基础结构 - Module/Service/Controller
- [x] #28 实现用户注册 API - POST /api/auth/register
- [x] #29 实现用户登录 API - POST /api/auth/login
- [x] #30 实现 JWT 认证守卫 - JwtStrategy/Guard/装饰器
- [x] #31 创建 Book 模块基础结构 - Module/Service/Controller
- [x] #32 创建文件上传模块 - Multer 配置
- [x] #33 创建 TXT 文件解析器 - 章节识别
- [x] #34 创建 EPUB 文件解析器 - 章节提取
- [x] #35 实现书籍上传 API - POST /api/books
- [x] #36 实现书籍列表 API - GET /api/books
- [x] #37 实现书籍详情 API - GET /api/books/:id
- [x] #38 实现书籍删除 API - DELETE /api/books/:id
- [x] #39 创建 Reading 模块基础结构 - Module/Service/Controller
- [x] #40 实现阅读进度保存 API - POST /api/reading/progress
- [x] #41 实现阅读进度获取 API - GET /api/reading/progress/:bookId
- [x] #42 实现书签创建 API - POST /api/reading/bookmarks
- [x] #43 实现书签列表 API - GET /api/reading/bookmarks/:bookId
- [x] #44 实现书签删除 API - DELETE /api/reading/bookmarks/:id
- [x] #45 创建前端认证 API 服务 - auth.ts
- [x] #46 创建登录页面 - LoginView.vue
- [x] #47 创建注册页面 - RegisterView.vue
- [x] #48 创建前端书籍 API 服务 - book.ts
- [x] #49 创建书籍卡片组件 - BookCard.vue
- [x] #50 创建书籍上传组件 - BookUpload.vue
- [x] #51 创建书架页面 - BookshelfView.vue
- [x] #52 创建前端阅读 API 服务 - reading.ts
- [x] #53 创建前端 TXT 解析工具 - txtParser.ts
- [x] #54 创建阅读器视图 - ReaderView.vue
- [x] #55 创建内容渲染组件 - BookContent.vue（内嵌于 ReaderView.vue）
- [x] #56 实现翻页功能 - 点击/键盘/滑动
- [x] #57 创建目录组件 - TocPanel.vue
- [x] #58 创建阅读设置组件 - SettingsPanel.vue
- [x] #59 实现主题切换功能 - 日间/夜间/护眼
- [x] #60 创建书签组件 - BookmarkPanel.vue
- [x] #61 实现阅读进度自动保存 - 定时/离开保存

---

## 待完成

暂无

---

## 建议开发顺序

```
后端：已完成全部任务

前端：已完成全部任务
```
