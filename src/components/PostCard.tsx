import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import type { PostMeta } from '@/types/post';

interface PostCardProps {
  post: PostMeta;
  index?: number;
}

export default function PostCard({ post, index = 0 }: PostCardProps) {
  return (
    <Link
      to={`/post/${post.slug}`}
      className="group relative block animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
    >
      {/* 左侧悬停指示条 */}
      <span className="absolute left-0 top-2 bottom-2 w-0.5 bg-amber-400 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-200" />
      <article className="px-4 py-5 rounded-lg hover:bg-night-850/60 transition-colors">
        <div className="flex items-center gap-3 mb-2 font-mono text-xs text-ink-500">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {post.date}
          </span>
          <span className="text-night-600">·</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readingTime} 分钟
          </span>
        </div>
        <h3 className="font-mono text-lg font-semibold text-ink-100 group-hover:text-amber-400 transition-colors mb-2">
          {post.title}
        </h3>
        <p className="text-ink-300 text-sm leading-relaxed mb-3 line-clamp-2">
          {post.summary}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-mono rounded border border-emerald-500/30 text-emerald-400/90 bg-emerald-500/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
