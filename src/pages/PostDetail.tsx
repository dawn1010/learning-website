import { useEffect, useMemo, type ReactNode } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { ArrowLeft, Calendar, Clock, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { getPostBySlug, getAdjacentPosts, extractToc, slugify } from '@/lib/posts';
import TableOfContents from '@/components/TableOfContents';
import CodeBlock from '@/components/CodeBlock';

/** 递归提取 ReactNode 中的纯文本 */
function extractText(children: ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractText).join('');
  if (children && typeof children === 'object' && 'props' in children) {
    return extractText((children as { props: { children?: ReactNode } }).props.children);
  }
  return '';
}

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const post = slug ? getPostBySlug(slug) : undefined;
  const adjacent = useMemo(() => (slug ? getAdjacentPosts(slug) : {}), [slug]);
  const toc = useMemo(() => (post ? extractToc(post.content) : []), [post]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="container max-w-prose py-32 text-center relative z-10">
        <p className="font-mono text-ink-500 mb-4">// 404 · 文章未找到</p>
        <button onClick={() => navigate('/')} className="text-amber-400 hover:underline">
          返回首页
        </button>
      </div>
    );
  }

  return (
    <div className="container pt-24 pb-16 relative z-10">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_220px] gap-12 max-w-content mx-auto">
        <article className="max-w-prose mx-auto w-full">
          {/* 返回按钮 */}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-amber-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>

          {/* 文章头部 */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-4 font-mono text-xs text-ink-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {post.date}
              </span>
              <span className="text-night-600">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {post.readingTime} 分钟阅读
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink-50 leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-mono rounded border border-emerald-500/30 text-emerald-400/90 bg-emerald-500/5"
                >
                  <Tag className="w-2.5 h-2.5" />
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8 h-px bg-gradient-to-r from-amber-400/40 via-night-700 to-transparent" />
          </header>

          {/* 正文 */}
          <div className="prose-night">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={{
                h2: ({ children }) => <h2 id={slugify(extractText(children))}>{children}</h2>,
                h3: ({ children }) => <h3 id={slugify(extractText(children))}>{children}</h3>,
                pre: CodeBlock,
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          {/* 上一篇/下一篇 */}
          {(adjacent.prev || adjacent.next) && (
            <nav className="mt-16 pt-8 border-t border-night-700/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {adjacent.prev ? (
                <Link
                  to={`/post/${adjacent.prev.slug}`}
                  className="group block p-4 rounded-lg border border-night-700 hover:border-amber-400/50 transition-colors"
                >
                  <div className="flex items-center gap-1 text-xs font-mono text-ink-500 mb-1">
                    <ChevronLeft className="w-3 h-3" />
                    上一篇
                  </div>
                  <div className="text-sm text-ink-200 group-hover:text-amber-400 transition-colors line-clamp-1">
                    {adjacent.prev.title}
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
              {adjacent.next ? (
                <Link
                  to={`/post/${adjacent.next.slug}`}
                  className="group block p-4 rounded-lg border border-night-700 hover:border-amber-400/50 transition-colors sm:text-right"
                >
                  <div className="flex items-center gap-1 text-xs font-mono text-ink-500 mb-1 sm:justify-end">
                    下一篇
                    <ChevronRight className="w-3 h-3" />
                  </div>
                  <div className="text-sm text-ink-200 group-hover:text-amber-400 transition-colors line-clamp-1">
                    {adjacent.next.title}
                  </div>
                </Link>
              ) : (
                <div className="hidden sm:block" />
              )}
            </nav>
          )}
        </article>

        {/* 目录 */}
        <aside className="w-full">
          <TableOfContents items={toc} />
        </aside>
      </div>
    </div>
  );
}
