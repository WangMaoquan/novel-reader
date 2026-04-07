/**
 * 需要安装jszip和xml2js：
 *
 * 然后在package.json中添加脚本：
 * "parse-epub": "node scripts/epub-parse-analysis.js"
 */

import JSZip from 'jszip';
import { parseString } from 'xml2js';
import fs from 'fs';
import path from 'path';

function readEpubStructure(filePath) {
  const data = fs.readFileSync(filePath);

  return JSZip.loadAsync(data).then(function (zip) {
    // 找container.xml
    const containerFile = zip.file('META-INF/container.xml');
    if (!containerFile) throw new Error('no container.xml');

    return containerFile.async('string').then(function (containerXml) {
      // 从container.xml解析出opf路径
      return new Promise(function (resolve, reject) {
        parseString(containerXml, function (err, result) {
          if (err) reject(err);
          else resolve(result);
        });
      }).then(function (containerJson) {
        const opfPath = containerJson.container.rootfiles[0].rootfile[0]['$']['full-path'];

        // 读content.opf
        const opfFile = zip.file(opfPath);
        if (!opfFile) throw new Error('no content.opf');

        return opfFile.async('string').then(function (opfXml) {
          return new Promise(function (resolve, reject) {
            parseString(opfXml, function (err, result) {
              if (err) reject(err);
              else resolve(result);
            });
          }).then(function (opfJson) {
            // 解析metadata
            const metaObj = opfJson.package.metadata[0];

            // 解析spine
            const spineObj = {
              $: opfJson.package.spine[0]['$'],
              itemref: opfJson.package.spine[0].itemref,
            };

            console.log('metadata start');
            console.log(JSON.stringify(opfJson.package.metadata[0]));
            console.log('metadata end');
            console.log('spine start');
            console.log(JSON.stringify(spineObj));
            console.log('spine end');
            const meta = {
              title: metaObj['dc:title'] ? metaObj['dc:title'][0] : 'unknown',
              creator: metaObj['dc:creator'] ? metaObj['dc:creator'][0] : undefined,
              language: metaObj['dc:language'] ? metaObj['dc:language'][0] : undefined,
              publisher: metaObj['dc:publisher'] ? metaObj['dc:publisher'][0] : undefined,
            };

            // manifest映射
            const manifest = opfJson.package.manifest[0].item;
            const manifestMap = {};
            for (var i = 0; i < manifest.length; i++) {
              var item = manifest[i];
              manifestMap[item['$'].id] = item['$'].href;
            }

            // spine顺序
            const spine = opfJson.package.spine[0].itemref;
            const spineFiles = [];
            for (var j = 0; j < spine.length; j++) {
              var sp = spine[j];
              var href = manifestMap[sp['$'].idref];
              if (href) spineFiles.push(href);
            }

            const baseDir = path.dirname(opfPath);
            const chapters = [];
            const images = {};

            // 遍历spine，读各章节文件
            var idx = 0;
            var promises = [];

            for (var k = 0; k < spineFiles.length; k++) {
              var relPath = spineFiles[k];
              var fullPath = path.posix.join(baseDir, relPath);
              var file = zip.file(fullPath);
              if (!file) continue;

              var promise = file.async('string').then(function (html) {
                // 简单提取标题
                var titleMatch =
                  html.match(/<title>(.*?)<\/title>/i) || html.match(/<h1[^>]*>(.*?)<\/h1>/i);
                var title = titleMatch
                  ? titleMatch[1].replace(/<[^>]+>/g, '').trim()
                  : '章节' + (idx + 1);

                // 提取正文文本
                var body = html
                  .replace(/<script[^>]*>.*?<\/script>/gis, '')
                  .replace(/<style[^>]*>.*?<\/style>/gis, '')
                  .replace(/<[^>]+>/g, '\n')
                  .replace(/\n+/g, '\n')
                  .trim();

                chapters.push({ id: idx, title: title, body: body, file: fullPath });
                idx++;
              });
              promises.push(promise);
            }

            return Promise.all(promises).then(function () {
              // 找封面图片
              var coverFile;
              var manifestArr = opfJson.package.manifest[0].item;
              for (var m = 0; m < manifestArr.length; m++) {
                var it = manifestArr[m];
                if (
                  it['$']['media-type'] &&
                  it['$']['media-type'].startsWith('image/') &&
                  (it['$'].id.includes('cover') || it['$'].href.includes('cover'))
                ) {
                  var coverPath = path.posix.join(baseDir, it['$'].href);
                  var cover = zip.file(coverPath);
                  if (cover) {
                    coverFile = coverPath;
                    var imgData = cover.async('nodebuffer');
                    return imgData.then(function (buffer) {
                      var outDir = './covers';
                      if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
                      var coverName = path.basename(coverPath);
                      fs.writeFileSync(path.join(outDir, coverName), buffer);
                      images[coverPath] = path.join(outDir, coverName);
                    });
                  }
                  break;
                }
              }

              return {
                meta: meta,
                chapters: chapters,
                coverFile: coverFile,
                images: images,
                spine: spineObj,
              };
            });
          });
        });
      });
    });
  });
}

// 输出metadata到文件
function saveMetadata(metaObj, filename) {
  const fs = require('fs');
  const path = require('path');
  const outputDir = 'scripts/epub-output';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  const filepath = path.join(outputDir, filename);
  const jsonStr = JSON.stringify(metaObj, null, 2);
  fs.writeFileSync(filepath, jsonStr, 'utf8');
  console.log('metadata已保存到:', filepath);
}

// 输出spine到文件
function saveSpine(spineObj, filename) {
  const fs = require('fs');
  const path = require('path');
  const outputDir = 'scripts/epub-output';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  const filepath = path.join(outputDir, filename);
  const jsonStr = JSON.stringify(spineObj, null, 2);
  fs.writeFileSync(filepath, jsonStr, 'utf8');
  console.log('spine已保存到:', filepath);
}

// 测试
function main() {
  // 从文件名提取数字作为输出文件名
  const filePath = './source/继母的拖油瓶是我的前女友 - 02.epub';
  const fileNameMatch = filePath.match(/(\d+)/);
  const fileNum = fileNameMatch ? fileNameMatch[1] : 'unknown';

  readEpubStructure(filePath)
    .then(function (result) {
      // 保存metadata
      if (result.meta) {
        // 构造完整的metadata对象（包含$和各个字段）
        const fullMeta = {
          $: result.meta.$package ? result.meta.$package['$'] : {},
          'dc:title': result.meta.$package ? result.meta.$package['dc:title'] : [],
          'dc:creator': result.meta.$package ? result.meta.$package['dc:creator'] : [],
          'dc:identifier': result.meta.$package ? result.meta.$package['dc:identifier'] : [],
          'dc:source': result.meta.$package ? result.meta.$package['dc:source'] : [],
          'dc:language': result.meta.$package ? result.meta.$package['dc:language'] : [],
          'dc:contributor': result.meta.$package ? result.meta.$package['dc:contributor'] : [],
          'dc:description': result.meta.$package ? result.meta.$package['dc:description'] : [],
          'dc:publisher': result.meta.$package ? result.meta.$package['dc:publisher'] : [],
          'dc:subject': result.meta.$package ? result.meta.$package['dc:subject'] : [],
          'opf:meta': result.meta.$package ? result.meta.$package['opf:meta'] : [],
          meta: result.meta.$package ? result.meta.$package['meta'] : [],
        };
        saveMetadata(fullMeta, `${fileNum}.ebup.metadata.json`);
      }

      // 保存spine
      if (result.spine) {
        saveSpine(result.spine, `${fileNum}.ebup.spine.json`);
      }

      console.log('书名:', result.meta.title);
      console.log('作者:', result.meta.creator);
      console.log('章节数:', result.chapters.length);
      for (var i = 0; i < result.chapters.length; i++) {
        console.log(
          '  ' +
            (i + 1) +
            '. ' +
            result.chapters[i].title +
            ' (' +
            result.chapters[i].body.length +
            '字)',
        );
      }
      console.log('封面:', result.coverFile);
    })
    .catch(function (e) {
      console.error('解析出错:', e);
    });
}

main();
