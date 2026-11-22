import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  COMPARISON_ROWS,
  C_STRUCT_CODE,
  FULL_C_PROGRAM_CODE,
} from '../data/projectContent';
import { CodeBlock } from './CodeBlock';

export function DataStructureSection() {
  const [showFullProgram, setShowFullProgram] = useState(false);

  return (
    <section
      id="data-structure"
      aria-labelledby="data-structure-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
            Memory & Pointers
          </p>
          <h2
            id="data-structure-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
          >
            Doubly Linked List Architecture
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            Unlike an array stored in a fixed contiguous block, a doubly linked list stores each
            song as an independent heap-allocated node linked in both directions.
          </p>
        </div>

        {/* Concept Explanation + C Struct Split */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Plain explanation + visual node anatomy */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                How Each Song Node Works
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Every <code className="text-coral-600 dark:text-coral-400">Song</code> node holds
                three data fields (title, artist, duration in seconds) and two self-referential
                pointers: <code className="text-coral-600 dark:text-coral-400">prev</code> pointing
                to the preceding song and{' '}
                <code className="text-coral-600 dark:text-coral-400">next</code> pointing to the
                following song.
              </p>

              {/* Node Memory Block Diagram */}
              <div
                aria-label="Memory layout of a single Song node"
                className="mt-5 grid grid-cols-3 overflow-hidden rounded-lg border border-zinc-200 font-mono text-xs dark:border-zinc-700"
              >
                <div className="border-r border-zinc-200 bg-zinc-50 p-3 text-center dark:border-zinc-700 dark:bg-zinc-900">
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">*prev</div>
                  <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    Previous node
                  </div>
                </div>
                <div className="border-r border-zinc-200 bg-coral-50/60 p-3 text-center dark:border-zinc-700 dark:bg-coral-900/20">
                  <div className="font-semibold text-coral-700 dark:text-coral-300">Song Data</div>
                  <div className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
                    name, artist, sec
                  </div>
                </div>
                <div className="bg-zinc-50 p-3 text-center dark:bg-zinc-900">
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">*next</div>
                  <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                    Next node
                  </div>
                </div>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 font-mono font-semibold text-sky-700 dark:text-sky-400">
                    head
                  </dt>
                  <dd className="text-zinc-600 dark:text-zinc-300">
                    Points to the first track; its <code className="font-mono">prev</code> is always{' '}
                    <code className="font-mono">NULL</code>.
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 font-mono font-semibold text-violet-700 dark:text-violet-400">
                    tail
                  </dt>
                  <dd className="text-zinc-600 dark:text-zinc-300">
                    Points to the last track for O(1) appends and reverse traversal; its{' '}
                    <code className="font-mono">next</code> is <code className="font-mono">NULL</code>.
                  </dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-20 shrink-0 font-mono font-semibold text-coral-600 dark:text-coral-400">
                    current
                  </dt>
                  <dd className="text-zinc-600 dark:text-zinc-300">
                    Tracks the active song so Next and Previous execute in constant O(1) time.
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: C Struct + Full C Reference Toggle */}
          <div className="space-y-4 lg:col-span-7">
            <CodeBlock
              code={C_STRUCT_CODE}
              title="song_struct.h"
              language="C"
            />

            <div>
              <button
                type="button"
                onClick={() => setShowFullProgram((prev) => !prev)}
                aria-expanded={showFullProgram}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
              >
                {showFullProgram ? (
                  <>
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    <span>Hide Full C Core Implementation</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    <span>View Core C Implementation (playlist.c)</span>
                  </>
                )}
              </button>

              {showFullProgram && (
                <div className="mt-4">
                  <CodeBlock
                    code={FULL_C_PROGRAM_CODE}
                    title="playlist.c"
                    language="C99"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comparison Table: Array vs Singly Linked List vs Doubly Linked List */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Data Structure Comparison
          </h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Why a Doubly Linked List is the best fit for a music playlist with bidirectional
            navigation and frequent edits.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <th scope="col" className="px-5 py-3.5">
                    Criterion
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Array
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Singly Linked List
                  </th>
                  <th
                    scope="col"
                    className="bg-coral-50/70 px-5 py-3.5 text-coral-700 dark:bg-coral-900/20 dark:text-coral-300"
                  >
                    Doubly Linked List (Used)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.criterion}
                    className="transition-colors hover:bg-zinc-50/60 dark:hover:bg-zinc-900/40"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 font-display font-semibold text-zinc-900 dark:text-zinc-100"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">{row.array}</td>
                    <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">{row.sll}</td>
                    <td className="bg-coral-50/35 px-5 py-4 font-medium text-zinc-900 dark:bg-coral-900/10 dark:text-zinc-100">
                      {row.dll}
                    </td>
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
