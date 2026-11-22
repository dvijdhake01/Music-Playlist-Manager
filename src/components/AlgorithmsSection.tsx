import { useState } from 'react';
import { ALGORITHMS, COMPLEXITY_ROWS } from '../data/projectContent';

export function AlgorithmsSection() {
  const [activeId, setActiveId] = useState(ALGORITHMS[0].id);
  const activeAlgo = ALGORITHMS.find((a) => a.id === activeId) ?? ALGORITHMS[0];

  return (
    <section
      id="algorithms"
      aria-labelledby="algorithms-heading"
      className="border-b border-zinc-200/80 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
            Step-by-Step Logic
          </p>
          <h2
            id="algorithms-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            Algorithms & Time Complexity
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            Select any operation below to inspect the exact pointer-update steps performed by the
            program, followed by Big-O runtime analysis.
          </p>
        </div>

        {/* Interactive Algorithm Tabs */}
        <div className="mt-8">
          <div
            role="tablist"
            aria-label="Playlist algorithms"
            className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {ALGORITHMS.map((algo) => {
              const selected = algo.id === activeAlgo.id;
              return (
                <button
                  key={algo.id}
                  role="tab"
                  type="button"
                  id={`tab-${algo.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${algo.id}`}
                  onClick={() => setActiveId(algo.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 ${
                    selected
                      ? 'bg-white text-coral-600 shadow-sm dark:bg-zinc-800 dark:text-coral-400'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {algo.title}
                </button>
              );
            })}
          </div>

          {/* Active Algorithm Panel */}
          <div
            role="tabpanel"
            id={`panel-${activeAlgo.id}`}
            aria-labelledby={`tab-${activeAlgo.id}`}
            className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                {activeAlgo.title}
              </h3>
              <span className="font-mono text-xs font-semibold text-coral-600 dark:text-coral-400">
                Time Complexity: {activeAlgo.complexity}
              </span>
            </div>

            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{activeAlgo.summary}</p>

            <ol className="mt-5 space-y-3">
              {activeAlgo.steps.map((step, idx) => (
                <li key={idx} className="flex items-baseline gap-3.5 text-sm leading-relaxed">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-coral-500/12 font-mono text-xs font-semibold tabular-nums text-coral-700 dark:bg-coral-500/20 dark:text-coral-300">
                    {idx + 1}
                  </span>
                  <span className="text-zinc-800 dark:text-zinc-200">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-lg border border-zinc-200 bg-white px-4 py-3 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
              <span className="mr-2 font-semibold text-coral-600 dark:text-coral-400">
                Key pointer step:
              </span>
              <code>{activeAlgo.pointerNote}</code>
            </div>
          </div>
        </div>

        {/* Time Complexity Table */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Time & Auxiliary Space Complexity
          </h3>

          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <table className="w-full min-w-[580px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <th scope="col" className="px-5 py-3.5">
                    Operation
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Time Complexity
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Aux. Space
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Explanation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {COMPLEXITY_ROWS.map((row) => (
                  <tr
                    key={row.operation}
                    className="transition-colors hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40"
                  >
                    <th
                      scope="row"
                      className="px-5 py-3.5 font-medium text-zinc-900 dark:text-zinc-100"
                    >
                      {row.operation}
                    </th>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold tabular-nums text-coral-600 dark:text-coral-400">
                      {row.time}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
                      {row.space}
                    </td>
                    <td className="px-5 py-3.5 text-zinc-600 dark:text-zinc-300">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
