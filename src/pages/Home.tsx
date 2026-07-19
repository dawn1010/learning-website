import { useMemo, useState } from 'react';
import { Github, Mail, ArrowDown, FileText, Type, CalendarClock } from 'lucide-react';
import { getAllPosts, getAllTags, getStats } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import TagFilter from '@/components/TagFilter';

export default function Home() {
  const posts = useMemo(() => getAllPosts(), []);
  const tags = useMemo(() => getAllTags(), []);
  const stats = useMemo(() => getStats(), []);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    if (!selectedTag) return posts;
    return posts.filter((post) => post.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div className="relative z-10">
      {/* 英雄区 */}
      <section className="container pt-32 pb-12 max-w-prose">
        <div className="animate-fade-in-up">
          <p className="font-mono text-sm text-amber-400 mb-4">// Hello, world</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink-50 leading-[1.2] mb-6">
            记录每一次
            <br />
            <span className="text-amber-400">深夜的</span>学习
          </h1>
          <p className="text-base sm:text-lg text-ink-300 leading-relaxed mb-8">
            这里是我的个人学习档案,收录技术笔记、阅读心得与实践总结。
            愿这些文字如同案头台灯的微光,照亮每一个求知的夜晚。
          </p>
          <div className="flex items-center gap-5">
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
        </div>
      </section>

      {/* 统计数据条 */}
      <section className="container max-w-prose">
        <div
          className="grid grid-cols-3 gap-4 py-6 border-y border-night-700/50 animate-fade-in"
          style={{ animationDelay: '200ms', animationFillMode: 'both' }}
        >
          <StatItem icon={<FileText className="w-3.5 h-3.5" />} value={String(stats.totalPosts)} label="篇文章" />
          <StatItem icon={<Type className="w-3.5 h-3.5" />} value={`${Math.round(stats.totalWords / 1000)}k`} label="字累计" />
          <StatItem icon={<CalendarClock className="w-3.5 h-3.5" />} value={stats.lastUpdate || '—'} label="最近更新" />
        </div>
      </section>

      {/* 文章列表 */}
      <section className="container max-w-prose py-12">
        <div className="flex items-center mb-6">
          <h2 className="font-mono text-xs text-ink-500 uppercase tracking-[0.2em] flex items-center gap-1.5">
            <ArrowDown className="w-3 h-3" />
            学习笔记
          </h2>
        </div>
        <div className="mb-8">
          <TagFilter tags={tags} selected={selectedTag} onSelect={setSelectedTag} />
        </div>
        <div className="space-y-1">
          {filteredPosts.length === 0 ? (
            <p className="text-center text-ink-500 py-12 font-mono text-sm">暂无该分类的文章</p>
          ) : (
            filteredPosts.map((post, index) => (
              <PostCard key={post.slug} post={post} index={index} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function StatItem({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-ink-500 mb-1">{icon}</div>
      <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 leading-none">{value}</div>
      <div className="font-mono text-xs text-ink-500 mt-1.5">{label}</div>
    </div>
  );
}
