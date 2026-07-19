import { Github, Mail, Code2, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <div className="container max-w-prose py-24 relative z-10">
      <div className="animate-fade-in-up">
        <p className="font-mono text-sm text-amber-400 mb-4">// About me</p>
        <h1 className="font-serif text-4xl font-bold text-ink-50 mb-6">关于这个站点</h1>

        <div className="prose-night">
          <h2>这是什么</h2>
          <p>
            这是我的个人学习档案,一个安放技术笔记与思考的地方。
            网站采用纯前端方案构建,文章以 Markdown 文件形式存储,构建时打包为静态资源。
          </p>

          <h2>技术栈</h2>
          <ul>
            <li><strong>框架</strong>:React 18 + TypeScript</li>
            <li><strong>构建</strong>:Vite 6</li>
            <li><strong>样式</strong>:TailwindCSS 3</li>
            <li><strong>Markdown</strong>:react-markdown + remark-gfm + rehype-highlight</li>
            <li><strong>部署</strong>:可部署到 Vercel / Netlify / GitHub Pages / Nginx</li>
          </ul>

          <h2>如何添加文章</h2>
          <p>
            在 <code>src/content/posts/</code> 目录下新建 <code>.md</code> 文件,
            文件头部使用 YAML frontmatter 定义元数据:
          </p>
          <pre><code>{`---
title: "文章标题"
date: 2026-07-20
tags: ["标签1", "标签2"]
summary: "文章摘要"
draft: false
---

正文内容...`}</code></pre>
          <p>保存后刷新页面即可看到新文章。</p>

          <h2>联系我</h2>
          <p>如果这些文字对你有帮助,或者想交流技术,欢迎通过以下方式联系:</p>
        </div>

        <div className="flex items-center gap-5 mt-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-ink-300 hover:text-amber-400 transition-colors group"
          >
            <Github className="w-4 h-4" />
            <span className="border-b border-transparent group-hover:border-amber-400 transition-colors">GitHub</span>
          </a>
          <a
            href="mailto:hello@example.com"
            className="flex items-center gap-2 text-sm text-ink-300 hover:text-amber-400 transition-colors group"
          >
            <Mail className="w-4 h-4" />
            <span className="border-b border-transparent group-hover:border-amber-400 transition-colors">邮箱</span>
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-night-700/50 flex items-center gap-6 text-ink-500">
          <div className="flex items-center gap-2 font-mono text-xs">
            <Code2 className="w-3.5 h-3.5" />
            Built with React
          </div>
          <div className="flex items-center gap-2 font-mono text-xs">
            <BookOpen className="w-3.5 h-3.5" />
            夜读 · learning.log
          </div>
        </div>
      </div>
    </div>
  );
}
