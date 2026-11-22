import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
  language?: string;
  showLineNumbers?: boolean;
}

const C_KEYWORDS = new Set([
  'typedef',
  'struct',
  'char',
  'int',
  'void',
  'const',
  'if',
  'else',
  'while',
  'for',
  'return',
  'sizeof',
]);

const C_CONSTANTS = new Set(['NULL']);

interface Token {
  type: 'keyword' | 'type' | 'constant' | 'string' | 'number' | 'comment' | 'preprocessor' | 'plain';
  value: string;
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  // Preprocessor directive
  if (/^\s*#/.test(line)) {
    return [{ type: 'preprocessor', value: line }];
  }

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // String or char literal
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\' && j + 1 < line.length) {
          j += 2;
        } else if (line[j] === quote) {
          j += 1;
          break;
        } else {
          j += 1;
        }
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j += 1;
      }
      const word = line.slice(i, j);
      if (C_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (C_CONSTANTS.has(word)) {
        tokens.push({ type: 'constant', value: word });
      } else if (word === 'Song') {
        tokens.push({ type: 'type', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Numeric literal
    if (/[0-9]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[0-9]/.test(line[j])) {
        j += 1;
      }
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Punctuation or whitespace
    tokens.push({ type: 'plain', value: line[i] });
    i += 1;
  }

  return tokens;
}

function tokenClass(type: Token['type']): string {
  switch (type) {
    case 'keyword':
      return 'text-[#FF8A75] font-medium';
    case 'type':
      return 'text-[#7DD3FC] font-medium';
    case 'constant':
      return 'text-[#FCD34D]';
    case 'string':
      return 'text-[#86EFAC]';
    case 'number':
      return 'text-[#FDBA74]';
    case 'comment':
      return 'text-zinc-500 italic';
    case 'preprocessor':
      return 'text-[#C4B5FD]';
    default:
      return 'text-zinc-100';
  }
}

export function CodeBlock({
  code,
  title = 'playlist.c',
  language = 'C',
  showLineNumbers = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm">
      <div className="flex items-center justify-between gap-4 border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2.5 text-xs text-zinc-400">
          <span className="font-mono font-medium text-zinc-200">{title}</span>
          <span aria-hidden="true">·</span>
          <span>{language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-200 transition-colors hover:border-coral-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-400"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <pre className="m-0">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="table-row">
                {showLineNumbers && (
                  <span
                    aria-hidden="true"
                    className="table-cell select-none pr-4 text-right tabular-nums text-zinc-600"
                  >
                    {idx + 1}
                  </span>
                )}
                <span className="table-cell whitespace-pre">
                  {tokenizeLine(line).map((tok, tIdx) => (
                    <span key={tIdx} className={tokenClass(tok.type)}>
                      {tok.value}
                    </span>
                  ))}
                  {line.length === 0 ? '\n' : ''}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
