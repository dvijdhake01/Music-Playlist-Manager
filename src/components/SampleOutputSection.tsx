import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { SAMPLE_OUTPUT_TEXT } from '../data/projectContent';

export function SampleOutputSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_OUTPUT_TEXT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = SAMPLE_OUTPUT_TEXT.split('\n');

  const lineClass = (line: string): string => {
    if (line.startsWith('$ ')) return 'text-coral-300 font-semibold';
    if (line.startsWith('-> ')) return 'text-emerald-400';
    if (line.startsWith('--- ')) return 'text-sky-300 font-semibold';
    if (line.startsWith('Enter ')) return 'text-amber-200';
    if (line.includes('[CURRENT]')) return 'text-white font-semibold';
    return 'text-zinc-300';
  };

  return (
    <section
      id="output"
      aria-labelledby="output-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
            C Console Session
          </p>
          <h2
            id="output-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            Sample Program Output
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            An actual terminal transcript demonstrating compilation with sanitizers, inserting 3
            songs, displaying forward, playing next, searching <code className="font-mono">"beli"</code>,
            deleting a track, and displaying the playlist in reverse.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm">
          {/* Terminal top chrome */}
          <div className="flex items-center justify-between gap-4 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs text-zinc-300">
              <Terminal className="h-4 w-4 text-coral-400" aria-hidden="true" />
              <span className="font-mono font-medium">bash — ./playlist</span>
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
                  <span>Copy Output</span>
                </>
              )}
            </button>
          </div>

          {/* Terminal transcript */}
          <div className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
            <pre className="m-0">
              {lines.map((line, i) => (
                <div key={i} className={`whitespace-pre ${lineClass(line)}`}>
                  {line.length > 0 ? line : ' '}
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
