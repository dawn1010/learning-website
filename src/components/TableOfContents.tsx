import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import type { TocItem } from '@/types/post';

interface TableOfContentsProps {
  items: TocItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: [0, 1] }
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="hidden xl:block">
      <div className="sticky top-20">
        <div className="font-mono text-xs text-ink-500 mb-3 uppercase tracking-wider">目录</div>
        <ul className="space-y-1 border-l border-night-700">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  'block py-1 text-sm transition-colors border-l-2 -ml-px hover:text-amber-300',
                  item.level === 3 && 'pl-7',
                  item.level === 2 && 'pl-3',
                  activeId === item.id
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-ink-400'
                )}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
