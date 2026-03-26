import { Injectable } from '@nestjs/common'
import * as fs from 'fs'

export interface ParsedChapter {
  index: number
  title: string
  content: string
}

@Injectable()
export class TxtParserService {
  // 常见章节标题正则
  private readonly chapterPatterns = [
    /^第[零一二三四五六七八九十百千万\d]+[章回节卷部篇集话][\s\S]{0,30}$/gm,
    /^[零一二三四五六七八九十百千万\d]+[、.\s][\s\S]{0,30}$/gm,
    /^Chapter\s*\d+[\s\S]{0,30}$/gim,
    /^(?:【|\[)(.*?)(?:】|\])$/gm,
  ]

  async parse(filePath: string): Promise<{ chapters: ParsedChapter[]; totalChapters: number }> {
    const content = fs.readFileSync(filePath, 'utf-8')

    // 尝试按章节分割
    let chapters: ParsedChapter[] = []

    for (const pattern of this.chapterPatterns) {
      chapters = this.splitByPattern(content, pattern)
      if (chapters.length > 1) {
        break
      }
    }

    // 如果没有识别到章节，将整个内容作为一章
    if (chapters.length <= 1) {
      chapters = [
        {
          index: 0,
          title: '正文',
          content: content.trim(),
        },
      ]
    }

    return {
      chapters,
      totalChapters: chapters.length,
    }
  }

  private splitByPattern(content: string, pattern: RegExp): ParsedChapter[] {
    const matches = [...content.matchAll(pattern)]
    if (matches.length < 2) {
      return []
    }

    const chapters: ParsedChapter[] = []

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i]
      const startIndex = match.index!
      const endIndex = i < matches.length - 1 ? matches[i + 1].index! : content.length

      const title = match[0].trim()
      const chapterContent = content.slice(startIndex + match[0].length, endIndex).trim()

      chapters.push({
        index: i,
        title,
        content: chapterContent,
      })
    }

    return chapters
  }

  getChapterList(chapters: ParsedChapter[]): Array<{ index: number; title: string }> {
    return chapters.map(ch => ({
      index: ch.index,
      title: ch.title,
    }))
  }
}
