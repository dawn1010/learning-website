import type { Post, PostMeta, TocItem } from '@/types/post';

/** 自定义 frontmatter 解析器(浏览器兼容,不依赖 Node.js Buffer) */
interface ParsedFrontmatter {
  data: Record<string, unknown>;
  content: string;
}

function parseScalar(value: string): unknown {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?\d+$/.test(trimmed)) return parseInt(trimmed, 10);
  if (/^-?\d+\.\d+$/.test(trimmed)) return parseFloat(trimmed);
  return trimmed;
}

function parseValue(valueStr: string): unknown {
  const trimmed = valueStr.trim();
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((s) => parseScalar(s));
  }
  return parseScalar(trimmed);
}

function parseFrontmatter(raw: string): ParsedFrontmatter {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, content: raw };
  const [, frontmatter, content] = match;
  const data: Record<string, unknown> = {};
  for (const line of frontmatter.split('\n')) {
    const m = /^(\w+)\s*:\s*(.*)$/.exec(line.trim());
    if (m) data[m[1]] = parseValue(m[2]);
  }
  return { data, content: content.trim() };
}

// 构建时批量加载所有 Markdown 文件(以纯文本形式)
const postFiles = import.meta.glob<string>('../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

/** 计算阅读时长(分钟):中文按 300 字/分,英文按 200 词/分 */
function calculateReadingTime(content: string): number {
  const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (content.replace(/[\u4e00-\u9fa5]/g, '').match(/[a-zA-Z]+/g) || []).length;
  const minutes = Math.ceil(chineseChars / 300 + englishWords / 200);
  return Math.max(1, minutes);
}

/** 统计字数:中文字符 + 英文单词 */
function calculateWordCount(content: string): number {
  const chineseChars = (content.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (content.replace(/[\u4e00-\u9fa5]/g, '').match(/[a-zA-Z]+/g) || []).length;
  return chineseChars + englishWords;
}

/** 从文件名提取 slug */
function extractSlug(path: string): string {
  const filename = path.split('/').pop() || path;
  return filename.replace(/\.md$/, '');
}

/** 解析单篇文章 */
function parsePost(slug: string, raw: string): Post {
  const { data, content } = parseFrontmatter(raw);
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? new Date().toISOString().slice(0, 10)),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    summary: String(data.summary ?? ''),
    draft: Boolean(data.draft ?? false),
    content,
    readingTime: calculateReadingTime(content),
    wordCount: calculateWordCount(content),
  };
}

/** 全部文章(过滤草稿,按日期倒序) */
const allPosts: Post[] = Object.entries(postFiles)
  .map(([path, raw]) => parsePost(extractSlug(path), raw as string))
  .filter((post) => !post.draft)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getAllPosts(): Post[] {
  return allPosts;
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  allPosts.forEach((post) => post.tags.forEach((tag) => tagSet.add(tag)));
  return Array.from(tagSet).sort();
}

export function getPostBySlug(slug: string): Post | undefined {
  return allPosts.find((post) => post.slug === slug);
}

/** 获取相邻文章(列表按日期倒序,prev 为更早一篇,next 为更新一篇) */
export function getAdjacentPosts(slug: string): { prev?: PostMeta; next?: PostMeta } {
  const index = allPosts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  const prev = index < allPosts.length - 1 ? allPosts[index + 1] : undefined;
  const next = index > 0 ? allPosts[index - 1] : undefined;
  return { prev, next };
}

export function getStats(): { totalPosts: number; totalWords: number; lastUpdate: string } {
  const totalPosts = allPosts.length;
  const totalWords = allPosts.reduce((sum, post) => sum + post.wordCount, 0);
  const lastUpdate = allPosts[0]?.date ?? '';
  return { totalPosts, totalWords, lastUpdate };
}

/** 标题转 slug(支持中英文) */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** 从 Markdown 内容提取 H2/H3 标题生成目录 */
export function extractToc(content: string): TocItem[] {
  const lines = content.split('\n');
  const items: TocItem[] = [];
  let inCodeBlock = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[#*`_~]/g, '').trim();
      items.push({ id: slugify(text), text, level });
    }
  }
  return items;
}
