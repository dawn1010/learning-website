#!/usr/bin/env node
/**
 * CSDN 文章批量爬取工具
 * 将 CSDN 博客文章转换为 Markdown 文件,存入 src/content/posts/
 *
 * 用法:
 *   node scripts/import-csdn.mjs --user <CSDN用户名>          爬取用户所有文章
 *   node scripts/import-csdn.mjs --file <urls.txt>            爬取 URL 列表
 *   node scripts/import-csdn.mjs --url <文章URL>              爬取单篇文章
 *   node scripts/import-csdn.mjs --user <用户名> --cookie <cookie>  带登录态
 */

import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';

const __dirname = dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = resolve(__dirname, '../src/content/posts');

// ===== 配置 =====
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const DELAY_MS = 1500;
const MAX_RETRY = 3;

// ===== Turndown 配置:HTML 转 Markdown =====
const turndown = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
  emDelimiter: '*',
  hr: '---',
});

// 移除不需要的元素
turndown.remove(['script', 'style', 'iframe', 'noscript', 'svg']);

// 代码块规则:保留语言标识
turndown.addRule('fencedCodeBlock', {
  filter: (node) => node.nodeName === 'PRE',
  replacement: (_content, node) => {
    const codeEl = node.querySelector('code');
    const className = codeEl?.getAttribute('class') || '';
    const dataLang = node.getAttribute('data-language') || '';
    const lang =
      /language-(\w+)/.exec(className)?.[1] ||
      /hljs\s+(\w+)/.exec(className)?.[1] ||
      dataLang ||
      '';
    const code = (codeEl?.textContent || node.textContent || '').replace(/\n$/, '');
    return `\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`;
  },
});

// 图片规则:保留 alt 和 src
turndown.addRule('images', {
  filter: 'img',
  replacement: (_content, node) => {
    const alt = node.getAttribute('alt') || '';
    const src = node.getAttribute('src') || '';
    if (!src) return '';
    return `![${alt}](${src})`;
  },
});

// ===== 工具函数 =====
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/** 生成 URL 友好的 slug(支持中英文) */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 60);
}

/** 带重试的 fetch */
async function fetchWithRetry(url, options = {}, retry = 0) {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        ...options.headers,
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } catch (err) {
    if (retry < MAX_RETRY) {
      console.log(`  ⚠ 重试 ${retry + 1}/${MAX_RETRY}: ${err.message}`);
      await sleep(DELAY_MS * (retry + 2));
      return fetchWithRetry(url, options, retry + 1);
    }
    throw err;
  }
}

/** 清理 Markdown:去除多余空行 */
function cleanupMarkdown(md) {
  return md
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\s+/, '')
    .replace(/\s+$/, '\n');
}

// ===== 获取用户文章列表 =====
async function getArticleList(username, cookie) {
  console.log(`📋 获取用户 ${username} 的文章列表(从主页解析)...`);
  const articles = [];
  const seenUrls = new Set();

  // 遍历主页分页,最多 10 页
  for (let page = 1; page <= 10; page++) {
    const pageUrl =
      page === 1
        ? `https://blog.csdn.net/${username}`
        : `https://blog.csdn.net/${username}/article/list/${page}`;
    console.log(`  第 ${page} 页...`);

    try {
      const html = await fetchWithRetry(pageUrl, {
        headers: cookie ? { Cookie: cookie } : {},
      });
      const $ = cheerio.load(html);
      let newCount = 0;

      // 方式一:cheerio 解析文章项
      $('.article-item-box a, .blog-list-box a').each((_, el) => {
        const href = $(el).attr('href') || '';
        const match = /article\/details\/(\d+)/.exec(href);
        if (!match) return;
        const articleUrl = `https://blog.csdn.net/${username}/article/details/${match[1]}`;
        if (seenUrls.has(articleUrl)) return;
        seenUrls.add(articleUrl);
        const title =
          $(el).find('h4, .title, .blog-list-content-title, .blog_title').text().trim() ||
          $(el).text().trim() ||
          '';
        articles.push({
          url: articleUrl,
          title: title.replace(/\s+/g, ' ').slice(0, 120),
          date: '',
          tags: [],
          summary: '',
        });
        newCount++;
      });

      // 方式二:正则兜底(如果 cheerio 未匹配到)
      if (newCount === 0) {
        const regex = /href="(https?:\/\/blog\.csdn\.net\/[^/]+\/article\/details\/\d+[^"]*)"/g;
        const matches = [...html.matchAll(regex)];
        for (const m of matches) {
          const articleUrl = m[1].split('?')[0];
          if (seenUrls.has(articleUrl)) continue;
          seenUrls.add(articleUrl);
          articles.push({ url: articleUrl, title: '', date: '', tags: [], summary: '' });
          newCount++;
        }
      }

      console.log(`  本页新增 ${newCount} 篇,累计 ${articles.length} 篇`);
      if (newCount === 0) break;

      await sleep(DELAY_MS);
    } catch (err) {
      console.error(`  ⚠ 第 ${page} 页获取失败: ${err.message}`);
      console.error(`  💡 建议改用 --file 模式:将文章 URL 每行一个写入文本文件`);
      break;
    }
  }

  return articles;
}

// ===== 解析单篇文章页面 =====
async function fetchArticle(article, cookie) {
  console.log(`📄 爬取: ${article.title || article.url}`);

  const html = await fetchWithRetry(article.url, {
    headers: cookie ? { Cookie: cookie } : {},
  });
  const $ = cheerio.load(html);

  // 提取标题
  if (!article.title) {
    article.title =
      $('h1.title-article').text().trim() ||
      $('meta[property="og:title"]').attr('content') ||
      'untitled';
  }

  // 提取正文 HTML
  let $content = $('#article_content #content_views').first();
  if ($content.length === 0) $content = $('#article_content').first();
  if ($content.length === 0) $content = $('#content_views').first();

  // 去除 CSDN 特有的干扰元素
  $content
    .find(
      '.hide-preCode-box, .hljs-button, .copy-btn, .toolbar-advert, .recommend-box, #recommendNps, .comment-edit-box, .tool-box, .more-toolbox, .recommend-item-box, .aside-box, .bdsharebuttonbox, .ula-box'
    )
    .remove();

  // 提取日期(CSDN 文本形如 "已于 2026-01-30" / "于 2026-02-03",直接用正则提取)
  if (!article.date) {
    const rawDate =
      $('.bar-content .time').text() ||
      $('meta[property="article:published_time"]').attr('content') ||
      $('meta[property="og:release_date"]').attr('content') ||
      '';
    const dateMatch = /(\d{4}-\d{2}-\d{2})/.exec(rawDate);
    article.date = dateMatch ? dateMatch[1] : new Date().toISOString().slice(0, 10);
  }

  // 提取标签
  if (article.tags.length === 0) {
    const tagsStr = $('meta[name="keywords"]').attr('content') || '';
    article.tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t && !t.includes('CSDN'))
      .slice(0, 5);
  }
  // 兜底:若无标签,加一个默认标签
  if (article.tags.length === 0) {
    article.tags = ['转载'];
  }

  // 转换为 Markdown
  const contentHtml = $content.html() || '';
  let markdown = turndown.turndown(contentHtml);
  markdown = cleanupMarkdown(markdown);

  // 生成摘要
  if (!article.summary) {
    article.summary = markdown
      .replace(/^#+\s.*$/gm, '')
      .replace(/[#*`>\-\[\]()!]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120);
  }

  article.content = markdown;
  return article;
}

// ===== 保存为 Markdown 文件 =====
function saveArticle(article) {
  mkdirSync(POSTS_DIR, { recursive: true });

  let slug = slugify(article.title) || `post-${Date.now()}`;
  let filename = `${slug}.md`;
  let counter = 1;
  while (existsSync(resolve(POSTS_DIR, filename))) {
    filename = `${slug}-${counter}.md`;
    counter++;
  }

  const escapeStr = (s) => String(s).replace(/"/g, '\\"').replace(/\n/g, ' ');
  const tagsStr = article.tags.map((t) => `"${escapeStr(t)}"`).join(', ');

  const frontmatter = `---
title: "${escapeStr(article.title)}"
date: ${article.date}
tags: [${tagsStr}]
summary: "${escapeStr(article.summary)}"
draft: false
---

`;

  const filepath = resolve(POSTS_DIR, filename);
  writeFileSync(filepath, frontmatter + article.content, 'utf-8');
  console.log(`  ✓ 已保存: src/content/posts/${filename}`);
  return filepath;
}

// ===== 参数解析与主流程 =====
async function main() {
  const args = process.argv.slice(2);
  const getArg = (name) => {
    const idx = args.indexOf(name);
    return idx >= 0 ? args[idx + 1] : null;
  };

  const username = getArg('--user');
  const file = getArg('--file');
  const singleUrl = getArg('--url');
  const cookie = getArg('--cookie');

  let articles = [];

  if (username) {
    articles = await getArticleList(username, cookie);
  } else if (file) {
    if (!existsSync(file)) {
      console.error(`✗ 文件不存在: ${file}`);
      process.exit(1);
    }
    const content = readFileSync(file, 'utf-8');
    const urls = content
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'));
    articles = urls.map((url) => ({ url, title: '', date: '', tags: [], summary: '' }));
    console.log(`📋 从 ${file} 加载了 ${articles.length} 个 URL`);
  } else if (singleUrl) {
    articles = [{ url: singleUrl, title: '', date: '', tags: [], summary: '' }];
  } else {
    console.log(`
CSDN 文章爬取工具 · 批量迁移到个人网站

用法:
  node scripts/import-csdn.mjs --user <用户名>            爬取指定用户的所有公开文章
  node scripts/import-csdn.mjs --file <urls.txt>          爬取 URL 列表文件(每行一个 URL)
  node scripts/import-csdn.mjs --url <文章URL>            爬取单篇文章

可选:
  --cookie <cookie字符串>    登录态 Cookie(遇到反爬/私密文章时使用)

示例:
  node scripts/import-csdn.mjs --user zhangsan
  node scripts/import-csdn.mjs --file my-articles.txt
  node scripts/import-csdn.mjs --user zhangsan --cookie "uuid=xxx; UserName=xxx; ..."

文件保存到: src/content/posts/
`);
    process.exit(0);
  }

  if (articles.length === 0) {
    console.log('\n未找到任何文章');
    process.exit(0);
  }

  console.log(`\n🚀 开始爬取 ${articles.length} 篇文章...\n`);

  let success = 0;
  const failed = [];

  for (let i = 0; i < articles.length; i++) {
    const article = articles[i];
    console.log(`[${i + 1}/${articles.length}]`);

    try {
      const full = await fetchArticle(article, cookie);
      saveArticle(full);
      success++;
    } catch (err) {
      console.error(`  ✗ 失败: ${err.message}`);
      failed.push({ url: article.url, title: article.title, error: err.message });
    }

    if (i < articles.length - 1) await sleep(DELAY_MS);
  }

  console.log(`\n${'='.repeat(40)}`);
  console.log(`✓ 成功: ${success} 篇`);
  if (failed.length > 0) {
    console.log(`✗ 失败: ${failed.length} 篇`);
    console.log('\n失败列表:');
    failed.forEach((f) => console.log(`  - ${f.title || f.url}: ${f.error}`));
  }
  console.log(`📁 保存目录: ${POSTS_DIR}`);
  console.log(`\n💡 提示: 重新运行 dev server 即可在网站看到新文章`);

  // Node 26 在 libuv 异步关闭阶段会崩溃,显式退出规避
  process.exit(0);
}

main().catch((err) => {
  console.error('运行出错:', err);
  process.exit(1);
});
