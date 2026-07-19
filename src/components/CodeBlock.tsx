import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  children?: ReactNode;
}

/** 递归提取 ReactNode 中的纯文本 */
function extractText(node: ReactNode): string {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return extractText((node as { props: { children?: ReactNode } }).props.children);
  }
  return '';
}

/** 从 <code> 元素的 className 中提取语言标识 */
function extractLang(children: ReactNode): string {
  const codeEl = Array.isArray(children) ? children[0] : children;
  const className =
    codeEl && typeof codeEl === 'object' && 'props' in codeEl
      ? ((codeEl as { props: { className?: string } }).props.className ?? '')
      : '';
  return /language-(\w+)/.exec(className)?.[1] || 'text';
}

export default function CodeBlock({ children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lang = extractLang(children);
  const codeText = extractText(children).replace(/\n$/, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-block-lang">{lang}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs font-mono text-ink-500 hover:text-amber-400 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              已复制
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              复制
            </>
          )}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}
