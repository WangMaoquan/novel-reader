import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import AdmZip = require('adm-zip');
import { parseStringPromise } from 'xml2js';

export interface EpubChapter {
  index: number;
  title: string;
  href: string;
  content?: string;
}

export interface EpubMetadata {
  title: string;
  author?: string;
  cover?: string;
}

@Injectable()
export class EpubParserService {
  async parse(filePath: string): Promise<{
    metadata: EpubMetadata;
    chapters: EpubChapter[];
    totalChapters: number;
  }> {
    const fileBuffer = fs.readFileSync(filePath);
    const zip = new AdmZip(fileBuffer);
    const entries = zip.getEntries();

    // 解析 META-INF/container.xml 找到 rootfile
    const containerEntry = entries.find(e => e.entryName === 'META-INF/container.xml');
    if (!containerEntry) {
      throw new Error('无效的 EPUB 文件：找不到 container.xml');
    }

    const containerXml = containerEntry.getData().toString('utf8');
    const container = await parseStringPromise(containerXml);
    const rootfilePath = container.container.rootfiles[0].rootfile[0]['$']['full-path'];

    // 解析 content.opf
    const opfEntry = entries.find(e => e.entryName === rootfilePath);
    if (!opfEntry) {
      throw new Error('无效的 EPUB 文件：找不到 content.opf');
    }

    const opfXml = opfEntry.getData().toString('utf8');
    const opf = await parseStringPromise(opfXml);

    // 提取元数据
    const metadata = this.extractMetadata(opf);

    // 获取基础路径
    const basePath = path.dirname(rootfilePath);

    // 解析目录
    const chapters = await this.extractChapters(zip, entries, opf, basePath);

    return {
      metadata,
      chapters,
      totalChapters: chapters.length,
    };
  }

  private extractMetadata(opf: Record<string, unknown>): EpubMetadata {
    const packageData = opf as {
      package?: {
        metadata?: Array<{
          'dc:title'?: string[];
          'dc:creator'?: string[];
        }>;
      };
    };
    const metadata = packageData.package?.metadata?.[0] || {};

    return {
      title: metadata['dc:title']?.[0] || '未知书名',
      author: metadata['dc:creator']?.[0],
    };
  }

  private async extractChapters(
    zip: AdmZip,
    entries: AdmZip.IZipEntry[],
    opf: Record<string, unknown>,
    basePath: string,
  ): Promise<EpubChapter[]> {
    const chapters: EpubChapter[] = [];
    const packageData = opf as {
      package?: {
        spine?: Array<{
          itemref: Array<{ $: { idref: string } }>;
        }>;
        manifest?: Array<{
          item: Array<{ $: { id: string; href: string } }>;
        }>;
      };
    };

    const spine = packageData.package?.spine?.[0]?.itemref || [];
    const manifest = packageData.package?.manifest?.[0]?.item || [];

    // 创建 id -> href 映射
    const idToHref: Record<string, string> = {};
    for (const item of manifest) {
      idToHref[item['$'].id] = item['$'].href;
    }

    for (let i = 0; i < spine.length; i++) {
      const idref = spine[i]['$'].idref;
      const href = idToHref[idref];
      if (!href) continue;

      const fullPath = basePath ? `${basePath}/${href}` : href;
      const entry = entries.find(e => e.entryName === fullPath);

      let title = `第 ${i + 1} 章`;
      let content = '';

      if (entry) {
        const html = entry.getData().toString('utf8');
        // 简单提取标题
        const titleMatch =
          html.match(/<title>(.*?)<\/title>/i) || html.match(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/i);
        if (titleMatch) {
          title = titleMatch[1].replace(/<[^>]+>/g, '').trim();
        }
        // 提取纯文本内容
        content = this.extractText(html);
      }

      chapters.push({
        index: i,
        title,
        href: fullPath,
        content,
      });
    }

    return chapters;
  }

  private extractText(html: string): string {
    // 移除 script 和 style 标签
    let text = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    text = text.replace(/<style[\s\S]*?<\/style>/gi, '');
    // 移除所有 HTML 标签
    text = text.replace(/<[^>]+>/g, '\n');
    // 移除多余空白
    text = text.replace(/&nbsp;/g, ' ');
    text = text.replace(/&lt;/g, '<');
    text = text.replace(/&gt;/g, '>');
    text = text.replace(/&amp;/g, '&');
    // 多个换行合并为一个
    text = text.replace(/\n+/g, '\n');
    // 去除首尾空白
    text = text.trim();
    return text;
  }

  getChapterList(
    chapters: EpubChapter[],
  ): Array<{ index: number; title: string; href: string; content: string }> {
    return chapters.map(ch => ({
      index: ch.index,
      title: ch.title,
      href: ch.href,
      content: ch.content || '',
    }));
  }
}
