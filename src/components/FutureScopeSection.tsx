import { FUTURE_SCOPE_ITEMS } from '../data/projectContent';

export function FutureScopeSection() {
  return (
    <section
      id="future-scope"
      aria-labelledby="future-scope-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
            Roadmap
          </p>
          <h2
            id="future-scope-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            Future Scope
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            Natural extensions that build directly on top of the existing doubly linked list core
            for advanced coursework and desktop audio applications.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_SCOPE_ITEMS.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-coral-300/80 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-coral-500/40"
            >
              <div>
                <div className="font-mono text-xs font-semibold tabular-nums text-coral-600 dark:text-coral-400">
                  {item.number}
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              </div>
              <p className="mt-4 border-t border-zinc-200/80 pt-3 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {item.approach}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
