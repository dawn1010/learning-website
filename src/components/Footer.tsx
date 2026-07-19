import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-night-700/50 mt-20 relative z-10">
      <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="font-mono text-xs text-ink-500">
          © {year} 夜读 · learning.log
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-ink-500">
          <span>Built with</span>
          <Heart className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span>React · Vite · Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
