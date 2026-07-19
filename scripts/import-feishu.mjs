#!/usr/bin/env node
/**
 * 飞书知识库批量导入工具
 * 将飞书知识库文档转换为 Markdown 文件,图片下载到本地
 *
 * 用法:
 *   node scripts/import-feishu.mjs --space <space_id>             导入整个知识库
 *   node scripts/import-feishu.mjs --node <node_token>           导入单个知识库节点
 *   node scripts/import-feishu.mjs --doc <document_id>           导入单个文档(obj_token)
 *   node scripts/import-feishu.mjs --list                        列出所有知识库
 *
 * 环境变量(.env):
 *   FEISHU_APP_ID=cli_xxx
 *   FEISHU_APP_SECRET=xxx
 */

import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const POSTS_DIR = resolve(ROOT_DIR, 'src/content/posts');
const IMAGES_DIR = resolve(ROOT_DIR, 'public/images/feishu');
const ENV_FILE = resolve(ROOT_DIR, '.env');

// ===== 配置 =====
const FEISHU_BASE = 'https://open.feishu.cn/open-apis';
const DELAY_MS = 300;

// ===== 飞书 block_type 枚举(2025 最新版) =====
// 参考: https://open.feishu.cn/document/server-docs/docs/docs/docx-v1/document/block
const BlockType = {
  Page: 1, // 页面(根块)
  Text: 2, // 文本段落
  Heading1: 3,
  Heading2: 4,
  Heading3: 5,
  Heading4: 6,
  Heading5: 7,
  Heading6: 8,
  Heading7: 9,
  Heading8: 10,
  Heading9: 11,
  Bullet: 12, // 无序列表
  Ordered: 13, // 有序列表
  Code: 14, // 代码块
  Quote: 15, // 引用块
  Todo: 17, // 待办事项
  Bitable: 18, // 多维表格
  Callout: 19, // 高亮块/callout
  ChatCard: 20,
  Diagram: 21,
  Divider: 22, // 分割线
  File: 23, // 文件
  Grid: 24, // 分栏容器
  GridColumn: 25, // 分栏列
  Iframe: 26, // 内嵌
  Image: 27, // 图片
  ISV: 28, // 第三方块
  Mindnote: 29,
  Sheet: 30,
  Table: 31, // 表格
  TableCell: 32, // 单元格
  View: 33,
  QuoteContainer: 34, // 引用容器
  Task: 35,
  OKR: 36,
  Undefined: 999,
};

// ===== 读取 .env =====
function loadEnv() {
  if (!existsSync(ENV_FILE)) return {};
  const env = {};
  const lines = readFileSync(ENV_FILE, 'utf-8').split('\n');
  for (const line of lines) {
    const m = /^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
    if (m && !m[1].startsWith('#')) env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
  return env;
}

const env = { ...process.env, ...loadEnv() };

// ===== 飞书代码语言枚值映射(数字 -> 字符串) =====
// 参考: https://open.feishu.cn/document/server-docs/docs/docs/docx-v1/document/block/Code
const CodeLanguageMap = {
  1: 'java', 2: 'c', 3: 'cpp', 4: 'csharp', 5: 'python', 6: 'php', 7: 'go',
  8: 'ruby', 9: 'rust', 10: 'scala', 11: 'kotlin', 12: 'swift', 13: 'typescript',
  14: 'javascript', 15: 'dart', 16: 'lua', 17: 'perl', 18: 'r', 19: 'julia',
  20: 'haskell', 21: 'erlang', 22: 'elixir', 23: 'clojure', 24: 'html', 25: 'css',
  26: 'scss', 27: 'less', 28: 'json', 29: 'yaml', 30: 'xml', 31: 'markdown',
  32: 'sql', 33: 'bash', 34: 'shell', 35: 'powershell', 36: 'dockerfile',
  37: 'makefile', 38: 'cmake', 39: 'gradle', 40: 'ini', 41: 'toml', 42: 'properties',
  43: 'diff', 44: 'plaintext', 45: 'tex', 46: 'latex', 47: 'graphviz', 48: 'plantuml',
  49: 'mermaid', 50: 'protobuf', 51: 'thrift', 52: 'graphql', 53: 'regex',
  54: 'nginx', 55: 'apache', 56: 'vim', 57: 'assembly', 58: 'verilog', 59: 'vhdl',
  60: 'systemverilog', 61: 'matlab', 62: 'fortran', 63: 'pascal', 64: 'ada',
  65: 'cobol', 66: 'plaintext', 67: 'objective-c', 68: 'groovy', 69: 'fsharp',
  70: 'nim', 71: 'ocaml', 72: 'crystal', 73: 'elm', 74: 'purescript', 75: 'reason',
  76: 'zig', 77: 'v', 78: 'carbon', 79: 'mojo', 80: 'vue', 81: 'svelte',
  82: 'astro', 83: 'solidity', 84: 'move', 85: 'cairo', 86: 'wat',
};

function resolveCodeLanguage(lang) {
  // 可能是数字、字符串数字、或字符串
  if (typeof lang === 'number') return CodeLanguageMap[lang] || '';
  if (typeof lang === 'string') {
    if (/^\d+$/.test(lang)) return CodeLanguageMap[parseInt(lang, 10)] || '';
    return lang.toLowerCase();
  }
  return '';
}

// ===== 工具函数 =====
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);
}

function escapeStr(s) {
  return String(s).replace(/"/g, '\\"').replace(/\n/g, ' ').replace(/\r/g, ' ');
}

// ===== 飞书 API =====
let accessToken = null;
let tokenExpireAt = 0;

async function getAccessToken() {
  const now = Date.now();
  if (accessToken && now < tokenExpireAt - 60000) return accessToken;

  const appId = env.FEISHU_APP_ID;
  const appSecret = env.FEISHU_APP_SECRET;
  if (!appId || !appSecret) {
    throw new Error('未配置 FEISHU_APP_ID / FEISHU_APP_SECRET,请在 .env 文件中设置');
  }

  const res = await fetch(`${FEISHU_BASE}/auth/v3/tenant_access_token/internal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ app_id: appId, app_secret: appSecret }),
  });
  const data = await res.json();
  if (data.code !== 0) throw new Error(`获取 token 失败: ${data.msg} (code=${data.code})`);

  accessToken = data.tenant_access_token;
  tokenExpireAt = now + data.expire * 1000;
  return accessToken;
}

async function feishuRequest(path, options = {}) {
  const token = await getAccessToken();
  const url = path.startsWith('http') ? path : `${FEISHU_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json; charset=utf-8',
      ...options.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  return res.json();
}

// ===== 1. 列出所有知识库 =====
async function listSpaces() {
  console.log('📚 获取知识库列表...\n');
  let pageToken = '';
  const spaces = [];
  let hasMore = true;
  while (hasMore) {
    const data = await feishuRequest(
      `/wiki/v2/spaces?page_size=50${pageToken ? `&page_token=${pageToken}` : ''}`
    );
    if (data.code !== 0) throw new Error(`获取知识库列表失败: ${data.msg}`);
    const list = data.data?.items || [];
    spaces.push(...list);
    pageToken = data.data?.page_token || '';
    hasMore = !!data.data?.has_more;
  }

  console.log(`找到 ${spaces.length} 个知识库:\n`);
  spaces.forEach((s, i) => {
    console.log(`  ${i + 1}. [${s.space_id}] ${s.name}`);
  });
  console.log('\n用法: node scripts/import-feishu.mjs --space <space_id>');
  return spaces;
}

// ===== 2. 通过节点 token 反查 space_id 和 obj_token =====
async function getNodeInfo(nodeToken) {
  const data = await feishuRequest(`/wiki/v2/spaces/get_node?token=${nodeToken}`);
  if (data.code !== 0) throw new Error(`查询节点失败: ${data.msg}`);
  return data.data.node;
}

// ===== 2.1 获取知识库信息(名字等) =====
async function getSpaceInfo(spaceId) {
  try {
    const data = await feishuRequest(`/wiki/v2/spaces/${spaceId}`);
    if (data.code === 0 && data.data?.space) {
      return data.data.space;
    }
  } catch (e) {
    // 忽略,可能权限不够
  }
  return { space_id: spaceId, name: '' };
}

// ===== 3. 递归获取整棵节点树 =====
async function getAllNodesRecursive(spaceId, parentNodeToken = '') {
  const allNodes = [];
  let pageToken = '';
  let hasMore = true;
  while (hasMore) {
    const url = parentNodeToken
      ? `/wiki/v2/spaces/${spaceId}/nodes/${parentNodeToken}/children?page_size=50${
          pageToken ? `&page_token=${pageToken}` : ''
        }`
      : `/wiki/v2/spaces/${spaceId}/nodes?page_size=50${
          pageToken ? `&page_token=${pageToken}` : ''
        }`;
    const data = await feishuRequest(url);
    if (data.code !== 0) {
      console.warn(`  ⚠ 获取子节点失败 (${parentNodeToken || 'root'}): ${data.msg}`);
      break;
    }
    const items = data.data?.items || [];
    allNodes.push(...items);
    pageToken = data.data?.page_token || '';
    hasMore = !!data.data?.has_more;
    await sleep(DELAY_MS);
  }

  const result = [];
  for (const node of allNodes) {
    result.push(node);
    if (node.has_child) {
      console.log(`  ↳ 递归子节点: ${node.title}`);
      const children = await getAllNodesRecursive(spaceId, node.node_token);
      result.push(...children);
    }
  }
  return result;
}

// ===== 4. 获取文档块内容 =====
async function getDocumentBlocks(documentId) {
  const blocks = [];
  let pageToken = '';
  let hasMore = true;
  while (hasMore) {
    const data = await feishuRequest(
      `/docx/v1/documents/${documentId}/blocks?page_size=500${
        pageToken ? `&page_token=${pageToken}` : ''
      }`
    );
    if (data.code !== 0) throw new Error(`获取文档块失败: ${data.msg}`);
    const items = data.data?.items || [];
    blocks.push(...items);
    pageToken = data.data?.page_token || '';
    hasMore = !!data.data?.has_more;
    await sleep(DELAY_MS);
  }
  return blocks;
}

// ===== 5. 下载图片 =====
const downloadedImages = new Map();

async function downloadImage(fileToken) {
  if (downloadedImages.has(fileToken)) return downloadedImages.get(fileToken);

  mkdirSync(IMAGES_DIR, { recursive: true });
  const token = await getAccessToken();
  const filename = `${fileToken.slice(0, 24)}.png`;
  const filepath = join(IMAGES_DIR, filename);
  const webPath = `/images/feishu/${filename}`;

  if (existsSync(filepath)) {
    downloadedImages.set(fileToken, webPath);
    return webPath;
  }

  try {
    const res = await fetch(`${FEISHU_BASE}/drive/v1/medias/${fileToken}/download`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      console.warn(`    ⚠ 图片下载失败 ${fileToken}: HTTP ${res.status}`);
      downloadedImages.set(fileToken, '');
      return '';
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    writeFileSync(filepath, buffer);
    downloadedImages.set(fileToken, webPath);
    return webPath;
  } catch (err) {
    console.warn(`    ⚠ 图片下载异常 ${fileToken}: ${err.message}`);
    downloadedImages.set(fileToken, '');
    return '';
  }
}

// ===== 6. 块转 Markdown =====

/** 提取文本元素的纯文本(用于表格单元格、摘要) */
function extractPlainText(textBlock) {
  if (!textBlock?.elements) return '';
  return textBlock.elements
    .map((el) => {
      if (el.text_run) return el.text_run.content || '';
      if (el.mention_user) return el.mention_user.user_name || '';
      if (el.mention_doc) return el.mention_doc.title || '';
      if (el.equation) return el.equation.content || '';
      return '';
    })
    .join('');
}

/** 渲染 inline 元素(带粗体/斜体/链接等样式) */
function renderInline(textBlock) {
  if (!textBlock?.elements) return '';
  return textBlock.elements
    .map((el) => {
      if (el.text_run) {
        let content = el.text_run.content || '';
        const style = el.text_run.text_element_style || {};
        if (style.inline_code) return `\`${content}\``;
        if (style.bold) content = `**${content}**`;
        if (style.italic) content = `*${content}*`;
        if (style.strikethrough) content = `~~${content}~~`;
        if (style.link?.url) content = `[${content}](${style.link.url})`;
        return content;
      }
      if (el.mention_user) return el.mention_user.user_name || '';
      if (el.mention_doc) {
        const title = el.mention_doc.title || '文档';
        return `[${title}](https://feishu.cn/docx/${el.mention_doc.token})`;
      }
      if (el.equation) return `$${el.equation.content || ''}$`;
      return '';
    })
    .join('');
}

/** 递归处理子块 */
async function renderChildren(block, blockMap, depth = 0) {
  const childTokens = block.children || [];
  const childBlocks = childTokens.map((t) => blockMap[t]).filter(Boolean);
  return await blocksToMarkdown(childBlocks, blockMap, depth);
}

/** 批量块转 Markdown */
async function blocksToMarkdown(blocks, blockMap, depth = 0) {
  let md = '';
  for (const block of blocks) {
    md += await blockToMarkdown(block, blockMap, depth);
  }
  return md;
}

/** 单个块转 Markdown(基于正确的 block_type 编号) */
async function blockToMarkdown(block, blockMap, depth = 0) {
  const type = block.block_type;
  const indent = '  '.repeat(depth);

  switch (type) {
    case BlockType.Page:
      return await renderChildren(block, blockMap, depth);

    case BlockType.Text:
      return `${renderInline(block.text)}\n\n`;

    case BlockType.Heading1:
      return `# ${renderInline(block.heading1)}\n\n`;
    case BlockType.Heading2:
      return `## ${renderInline(block.heading2)}\n\n`;
    case BlockType.Heading3:
      return `### ${renderInline(block.heading3)}\n\n`;
    case BlockType.Heading4:
      return `#### ${renderInline(block.heading4)}\n\n`;
    case BlockType.Heading5:
      return `##### ${renderInline(block.heading5)}\n\n`;
    case BlockType.Heading6:
      return `###### ${renderInline(block.heading6)}\n\n`;
    case BlockType.Heading7:
    case BlockType.Heading8:
    case BlockType.Heading9: {
      const key = `heading${type - BlockType.Heading1 + 1}`;
      return `###### ${renderInline(block[key])}\n\n`;
    }

    case BlockType.Bullet: {
      const text = renderInline(block.bullet);
      let childMd = '';
      if (block.children?.length) {
        childMd = await renderChildren(block, blockMap, depth + 1);
      }
      return `${indent}- ${text}\n${childMd}`;
    }

    case BlockType.Ordered: {
      const text = renderInline(block.ordered);
      let childMd = '';
      if (block.children?.length) {
        childMd = await renderChildren(block, blockMap, depth + 1);
      }
      return `${indent}1. ${text}\n${childMd}`;
    }

    case BlockType.Code: {
      const style = block.code?.style || {};
      const lang = resolveCodeLanguage(style.language);
      const text = renderInline(block.code).replace(/\n$/, '');
      return `\`\`\`${lang}\n${text}\n\`\`\`\n\n`;
    }

    case BlockType.Quote: {
      const text = renderInline(block.quote);
      let childMd = '';
      if (block.children?.length) {
        childMd = await renderChildren(block, blockMap, depth + 1);
        childMd = childMd
          .split('\n')
          .map((line) => (line ? `> ${line}` : '>'))
          .join('\n');
      }
      return `> ${text}\n${childMd}\n`;
    }

    case BlockType.Todo: {
      const text = renderInline(block.todo);
      const done = block.todo?.style?.done ? 'x' : ' ';
      let childMd = '';
      if (block.children?.length) {
        childMd = await renderChildren(block, blockMap, depth + 1);
      }
      return `${indent}- [${done}] ${text}\n${childMd}`;
    }

    case BlockType.Callout: {
      let childMd = await renderChildren(block, blockMap, depth + 1);
      childMd = childMd
        .split('\n')
        .map((line) => (line ? `> ${line}` : '>'))
        .join('\n');
      return `${childMd}\n`;
    }

    case BlockType.Divider:
      return '---\n\n';

    case BlockType.Image: {
      const token = block.image?.token || '';
      const alt = block.image?.alt || '';
      if (!token) return '';
      const localPath = await downloadImage(token);
      if (localPath) return `![${alt}](${localPath})\n\n`;
      return `![${alt}](https://open.feishu.cn/drive/v1/medias/${token}/download)\n\n`;
    }

    case BlockType.File: {
      const token = block.file?.token || '';
      const name = block.file?.name || '附件';
      return `📎 [${name}](https://feishu.cn/file/${token})\n\n`;
    }

    case BlockType.Iframe: {
      const url = block.iframe?.url || '';
      return url ? `🔗 [嵌入内容](${url})\n\n` : '';
    }

    case BlockType.Grid:
    case BlockType.GridColumn:
      return await renderChildren(block, blockMap, depth);

    case BlockType.QuoteContainer: {
      let childMd = await renderChildren(block, blockMap, depth + 1);
      childMd = childMd
        .split('\n')
        .map((line) => (line ? `> ${line}` : '>'))
        .join('\n');
      return `${childMd}\n`;
    }

    case BlockType.Table: {
      const tableData = block.table || {};
      const rows = tableData.property?.row_size || 0;
      const cols = tableData.property?.column_size || 0;
      if (rows === 0 || cols === 0) return '';

      const childTokens = block.children || [];
      const childBlocks = childTokens.map((t) => blockMap[t]).filter(Boolean);

      const cells = [];
      for (let i = 0; i < childBlocks.length && i < rows * cols; i++) {
        const cellBlock = childBlocks[i];
        let cellContent = '';
        if (cellBlock.children?.length) {
          cellContent = (await renderChildren(cellBlock, blockMap, depth + 1))
            .replace(/\n\n+$/, '\n')
            .replace(/\n/g, '<br>')
            .trim();
        } else {
          cellContent = extractPlainText(cellBlock.text);
        }
        cells.push(cellContent.replace(/\|/g, '\\|'));
      }

      let md = '';
      for (let r = 0; r < rows; r++) {
        md += '|';
        for (let c = 0; c < cols; c++) {
          md += ` ${cells[r * cols + c] || ''} |`;
        }
        md += '\n';
        if (r === 0) {
          md += '|';
          for (let c = 0; c < cols; c++) md += ' --- |';
          md += '\n';
        }
      }
      return md + '\n';
    }

    case BlockType.TableCell:
      return await renderChildren(block, blockMap, depth);

    default:
      if (block.children?.length) {
        return await renderChildren(block, blockMap, depth);
      }
      return '';
  }
}

/** 将文档块列表转换为完整 Markdown */
async function documentToMarkdown(blocks) {
  const blockMap = {};
  for (const b of blocks) blockMap[b.block_id] = b;

  let topBlocks = blocks.filter((b) => !b.parent_id || b.parent_id === '0');
  if (topBlocks.length === 0) {
    const pageBlock = blocks.find((b) => b.block_type === BlockType.Page);
    if (pageBlock) {
      topBlocks = [pageBlock];
    } else {
      topBlocks = blocks;
    }
  }

  return await blocksToMarkdown(topBlocks, blockMap, 0);
}

// ===== 7. 保存 Markdown =====
function saveArticle({ title, date, tags, summary, content, slug }) {
  mkdirSync(POSTS_DIR, { recursive: true });

  slug = slug || slugify(title) || `post-${Date.now()}`;
  let filename = `${slug}.md`;
  let counter = 1;
  while (existsSync(resolve(POSTS_DIR, filename))) {
    filename = `${slug}-${counter}.md`;
    counter++;
  }

  const tagsStr = (tags || []).map((t) => `"${escapeStr(t)}"`).join(', ');

  const frontmatter = `---
title: "${escapeStr(title)}"
date: ${date}
tags: [${tagsStr}]
summary: "${escapeStr(summary)}"
draft: false
---

`;

  const filepath = resolve(POSTS_DIR, filename);
  writeFileSync(filepath, frontmatter + content, 'utf-8');
  console.log(`  ✓ 已保存: src/content/posts/${filename}`);
  return filepath;
}

// ===== 8. 爬取单篇文档 =====
async function crawlDocument(node, index = 0, total = 1, tagName = '飞书笔记') {
  const objToken = node.obj_token;
  const title = node.title || 'untitled';
  console.log(`[${index + 1}/${total}] 📄 ${title}`);

  try {
    const blocks = await getDocumentBlocks(objToken);
    console.log(`  获取到 ${blocks.length} 个块`);
    const content = await documentToMarkdown(blocks);

    const summary = content
      .replace(/^#+\s.*$/gm, '')
      .replace(/[#*`>\-\[\]()!]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120);

    const date = new Date().toISOString().slice(0, 10);
    const tags = tagName ? [tagName] : [];

    saveArticle({
      title,
      date,
      tags,
      summary,
      content,
      slug: slugify(title),
    });
    return true;
  } catch (err) {
    console.error(`  ✗ 失败: ${err.message}`);
    return false;
  }
}

// ===== 9. 从 URL 提取 node_token =====
function extractNodeTokenFromUrl(url) {
  url = url.trim();
  if (!url) return null;
  // 形如: https://xxx.feishu.cn/wiki/MwXUwl47piejtfkGHr3cIJrYnBd
  const m = /wiki\/([A-Za-z0-9]+)/.exec(url);
  return m ? m[1] : null;
}

// ===== 10. 主流程 =====
async function main() {
  const args = process.argv.slice(2);
  const getArg = (name) => {
    const idx = args.indexOf(name);
    return idx >= 0 ? args[idx + 1] : null;
  };

  const spaceId = getArg('--space');
  const nodeToken = getArg('--node');
  const docId = getArg('--doc');
  const file = getArg('--file');
  const customTag = getArg('--tag');
  const doList = args.includes('--list');

  if (doList) {
    await listSpaces();
    process.exit(0);
  }

  if (!spaceId && !nodeToken && !docId && !file) {
    console.log(`
飞书知识库导入工具 · 批量导入到个人网站

用法:
  node scripts/import-feishu.mjs --list                      列出所有知识库
  node scripts/import-feishu.mjs --space <space_id>          导入整个知识库(递归)
  node scripts/import-feishu.mjs --node <node_token>         导入单个知识库节点
  node scripts/import-feishu.mjs --doc <document_id>         导入单个文档(obj_token)
  node scripts/import-feishu.mjs --file <urls.txt>           批量导入 URL 列表(每行一个 URL)
  node scripts/import-feishu.mjs --space <space_id> --tag "标签名"

选项:
  --tag <标签名>              自定义文章标签(默认用知识库名)

配置:
  在项目根目录 .env 文件中设置:
    FEISHU_APP_ID=cli_xxx
    FEISHU_APP_SECRET=xxx

示例:
  node scripts/import-feishu.mjs --list
  node scripts/import-feishu.mjs --space 7605220746293464029
  node scripts/import-feishu.mjs --node MwXUwl47piejtfkGHr3cIJrYnBd
  node scripts/import-feishu.mjs --file my-articles.txt --tag "前端学习"
`);
    process.exit(0);
  }

  let nodes = [];
  let tagName = customTag || '';

  // 模式 1:整个知识库
  if (spaceId) {
    console.log(`\n📚 导入整个知识库 (space_id=${spaceId})`);
    const spaceInfo = await getSpaceInfo(spaceId);
    if (spaceInfo.name) {
      console.log(`  知识库: ${spaceInfo.name}`);
      if (!tagName) tagName = spaceInfo.name;
    }
    nodes = await getAllNodesRecursive(spaceId, '');
    nodes = nodes.filter((n) => n.obj_type === 'docx' || n.obj_type === 'doc');
    if (nodes.length === 0) {
      console.log('未找到任何文档(可能应用没有该知识库的读权限)');
      console.log('💡 提示: 用 --node <节点token> 或 --file <urls.txt> 模式');
      process.exit(0);
    }
  }
  // 模式 2:单个节点
  else if (nodeToken) {
    console.log(`\n📄 单节点模式 (node_token=${nodeToken})`);
    const nodeInfo = await getNodeInfo(nodeToken);
    console.log(`  标题: ${nodeInfo.title}`);
    console.log(`  obj_token: ${nodeInfo.obj_token}`);
    console.log(`  space_id: ${nodeInfo.space_id}`);
    nodes = [nodeInfo];
    if (!tagName) {
      const spaceInfo = await getSpaceInfo(nodeInfo.space_id);
      tagName = spaceInfo.name || '飞书笔记';
    }
  }
  // 模式 3:单个文档
  else if (docId) {
    console.log(`\n📄 单文档模式 (document_id=${docId})`);
    nodes = [{ obj_token: docId, title: '飞书文档', obj_type: 'docx' }];
  }
  // 模式 4:批量 URL 文件
  else if (file) {
    if (!existsSync(file)) {
      console.error(`✗ 文件不存在: ${file}`);
      process.exit(1);
    }
    const content = readFileSync(file, 'utf-8');
    const urls = content
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'));
    console.log(`\n📄 批量模式: 从 ${file} 加载了 ${urls.length} 个 URL`);

    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      const token = extractNodeTokenFromUrl(url);
      if (!token) {
        console.warn(`  ⚠ 无法解析 URL: ${url}`);
        continue;
      }
      try {
        const nodeInfo = await getNodeInfo(token);
        nodes.push(nodeInfo);
        console.log(`  [${i + 1}/${urls.length}] ✓ ${nodeInfo.title}`);
        if (!tagName && nodeInfo.space_id) {
          const spaceInfo = await getSpaceInfo(nodeInfo.space_id);
          if (spaceInfo.name) tagName = spaceInfo.name;
        }
      } catch (err) {
        console.warn(`  [${i + 1}/${urls.length}] ✗ 失败: ${err.message}`);
      }
      await sleep(DELAY_MS);
    }
  }

  if (!tagName) tagName = '飞书笔记';
  console.log(`\n🏷  标签: ${tagName}`);
  console.log(`\n🚀 开始导入 ${nodes.length} 篇文档...\n`);
  let success = 0;
  const failed = [];

  for (let i = 0; i < nodes.length; i++) {
    const ok = await crawlDocument(nodes[i], i, nodes.length, tagName);
    if (ok) success++;
    else failed.push(nodes[i]);

    if (i < nodes.length - 1) await sleep(DELAY_MS);
  }

  console.log(`\n${'='.repeat(40)}`);
  console.log(`✓ 成功: ${success} 篇`);
  console.log(`🖼  下载图片: ${downloadedImages.size} 张`);
  if (failed.length > 0) {
    console.log(`✗ 失败: ${failed.length} 篇`);
    failed.forEach((f) => console.log(`  - ${f.title || f.obj_token}: 失败`));
  }
  console.log(`📁 文章目录: src/content/posts/`);
  console.log(`📁 图片目录: public/images/feishu/`);
  console.log(`\n💡 提示: 重新运行 dev server 即可在网站看到新文章`);

  process.exit(0);
}

main().catch((err) => {
  console.error('运行出错:', err);
  process.exit(1);
});
