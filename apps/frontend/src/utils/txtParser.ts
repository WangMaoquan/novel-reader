export interface Chapter {
  index: number;
  title: string;
  content: string;
  startPosition: number;
  endPosition: number;
}

export interface ParseResult {
  title: string;
  author?: string;
  chapters: Chapter[];
  totalChapters: number;
}

/**
 * TXT 文件解析工具
 * 识别章节标题并分割章节
 */
export const txtParser = {
  /**
   * 解析 TXT 文件内容
   * @param content 文件内容
   * @param options 解析选项
   */
  parse(content: string, _options: { encoding?: string } = {}): ParseResult {
    // 统一换行符
    const normalizedContent = content.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    // 尝试提取标题（从文件开头查找）
    const titleMatch = normalizedContent.match(/^《(.+?)》/);
    const title = titleMatch ? titleMatch[1] : '未知标题';

    // 尝试提取作者
    const authorMatch = normalizedContent.match(/作者[：:]\s*(.+?)(?:\n|$)/);
    const author = authorMatch ? authorMatch[1].trim() : undefined;

    // 识别章节标题的正则表达式
    const chapterPatterns = [
      // 第x章 或 第x节
      /^第[一二三四五六七八九十百千万\d]+[章节].*$/m,
      // Chapter X:
      /^Chapter\s+\d+[:.]/im,
      // Chapter X
      /^Chapter\s+\d+$/im,
      // [第x章]
      /^\[第[一二三四五六七八九十百千万\d]+章\].*$/m,
      // ========== 章节名 ==========
      /^=+\s*.+\s*=+$/m,
    ];

    // 查找所有章节标题的位置
    const chapterPositions: number[] = [0];

    for (const pattern of chapterPatterns) {
      let match;
      const regex = new RegExp(pattern.source, pattern.flags);
      while ((match = regex.exec(normalizedContent)) !== null) {
        const pos = match.index;
        if (!chapterPositions.includes(pos)) {
          chapterPositions.push(pos);
        }
      }
    }

    // 如果没有找到章节标题，按固定字数分割
    if (chapterPositions.length === 1) {
      return this.parseByFixedLength(normalizedContent, title, author);
    }

    // 排序并去重
    chapterPositions.sort((a, b) => a - b);

    // 构建章节列表
    const chapters: Chapter[] = [];
    const chapterTitlePattern =
      /第[一二三四五六七八九十百千万\d]+[章节]|Chapter\s+\d+[.:]?|Chapter\s+\d+|\[第[一二三四五六七八九十百千万\d]+章\]/;

    for (let i = 0; i < chapterPositions.length; i++) {
      const startPos = chapterPositions[i];
      const endPos =
        i < chapterPositions.length - 1 ? chapterPositions[i + 1] : normalizedContent.length;

      // 提取章节标题
      let chapterTitle = `第 ${i + 1} 章`;
      const titleMatch = normalizedContent
        .substring(startPos, startPos + 100)
        .match(chapterTitlePattern);
      if (titleMatch) {
        chapterTitle = titleMatch[0].trim();
      }

      // 提取章节内容（去除标题行）
      let chapterContent = normalizedContent.substring(startPos, endPos).trim();
      const firstNewline = chapterContent.indexOf('\n');
      if (firstNewline !== -1 && firstNewline < 50) {
        chapterContent = chapterContent.substring(firstNewline + 1).trim();
      }

      if (chapterContent.length > 0) {
        chapters.push({
          index: i,
          title: chapterTitle,
          content: chapterContent,
          startPosition: startPos,
          endPosition: endPos,
        });
      }
    }

    return {
      title,
      author,
      chapters,
      totalChapters: chapters.length,
    };
  },

  /**
   * 按固定字数分割章节
   */
  parseByFixedLength(content: string, title: string, author?: string): ParseResult {
    const chapterLength = 5000; // 每章大约 5000 字符
    const chapters: Chapter[] = [];
    const totalLength = content.length;
    let index = 0;

    while (index * chapterLength < totalLength) {
      const startPos = index * chapterLength;
      const endPos = Math.min((index + 1) * chapterLength, totalLength);

      // 尝试在分割点附近找到合适的断点（句号或换行）
      let breakPoint = endPos;
      if (endPos < totalLength) {
        const lastPeriod = content.lastIndexOf('。', endPos);
        const lastNewline = content.lastIndexOf('\n', endPos);
        breakPoint = Math.max(lastPeriod, lastNewline);
        if (breakPoint <= startPos) {
          breakPoint = endPos;
        }
      }

      chapters.push({
        index: index,
        title: `第 ${index + 1} 章`,
        content: content.substring(startPos, breakPoint).trim(),
        startPosition: startPos,
        endPosition: breakPoint,
      });

      index++;
    }

    return {
      title,
      author,
      chapters,
      totalChapters: chapters.length,
    };
  },

  /**
   * 从文件内容中提取纯文本
   */
  extractText(content: string): string {
    // 移除多余的空白字符
    return content
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]+/g, ' ')
      .trim();
  },
};
