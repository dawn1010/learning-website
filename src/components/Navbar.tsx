import { Link, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/', label: '首页', exact: true },
  { to: '/about', label: '关于', exact: false },
];

export default function Navbar() {
  const location = useLocation();

  const isActive = (item: { to: string; exact: boolean }) =>
    item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-night-900/75 border-b border-night-700/50">
      <nav className="container flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2 group">
          <BookOpen className="w-[18px] h-[18px] text-amber-400 group-hover:rotate-6 transition-transform" />
          <span className="font-mono text-sm font-semibold tracking-wide text-ink-100">夜读</span>
          <span className="font-mono text-xs text-ink-500 hidden sm:inline">· learning.log</span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'px-3 py-1.5 text-sm rounded-md transition-colors',
                isActive(item) ? 'text-amber-400' : 'text-ink-400 hover:text-ink-100'
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
