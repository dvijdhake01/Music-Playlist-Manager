import { FEATURES } from '../data/projectContent';

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-zinc-200/80 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
            Capabilities
          </p>
          <h2
            id="features-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            Core Playlist Operations
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            Designed around a menu-driven C console architecture where every playback and editing
            action maps cleanly to pointer operations on a doubly linked list.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/60 p-6 transition-colors hover:border-coral-300/80 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-coral-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono font-medium text-coral-600 dark:text-coral-400">
                    {feature.complexity}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {feature.summary}
                </p>
              </div>

              <p className="mt-4 border-t border-zinc-200/80 pt-3.5 text-xs leading-relaxed text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                {feature.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
