import { cn } from '@/lib/utils';

interface TagFilterProps {
  tags: string[];
  selected: string | null;
  onSelect: (tag: string | null) => void;
}

export default function TagFilter({ tags, selected, onSelect }: TagFilterProps) {
  if (tags.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          'px-3 py-1 text-xs font-mono rounded-full border transition-colors',
          selected === null
            ? 'border-amber-400 bg-amber-400/10 text-amber-400'
            : 'border-night-600 text-ink-400 hover:border-night-500 hover:text-ink-200'
        )}
      >
        全部
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          className={cn(
            'px-3 py-1 text-xs font-mono rounded-full border transition-colors',
            selected === tag
              ? 'border-amber-400 bg-amber-400/10 text-amber-400'
              : 'border-night-600 text-ink-400 hover:border-night-500 hover:text-ink-200'
          )}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
