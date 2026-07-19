import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container max-w-prose py-32 text-center relative z-10">
      <p className="font-mono text-6xl text-amber-400 mb-4">404</p>
      <p className="font-serif text-xl text-ink-200 mb-2">这一页似乎还没有写下</p>
      <p className="text-sm text-ink-400 mb-8">也许它还在某个深夜等待被记录</p>
      <Link
        to="/"
        className="inline-block px-4 py-2 font-mono text-sm border border-amber-400/50 text-amber-400 rounded hover:bg-amber-400/10 transition-colors"
      >
        ← 返回首页
      </Link>
    </div>
  );
}
