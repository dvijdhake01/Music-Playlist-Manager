import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { TEST_CASES, type TestCaseRow } from '../data/projectContent';

type FilterCategory = 'All' | TestCaseRow['category'];

const CATEGORIES: FilterCategory[] = ['All', 'Core', 'Deletion', 'Edge Case', 'Validation'];

export function TestingSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const visibleTests =
    filter === 'All' ? TEST_CASES : TEST_CASES.filter((t) => t.category === filter);

  return (
    <section
      id="testing"
      aria-labelledby="testing-heading"
      className="border-b border-zinc-200/80 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
              Verification & Memory Safety
            </p>
            <h2
              id="testing-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Testing & Sanitizer Checks
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
              Every boundary condition, pointer update, and invalid input path was verified against
              a structured 20-case test suite.
            </p>
          </div>

          {/* 20 / 20 tests passed summary callout */}
          <div className="flex shrink-0 items-center gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 px-5 py-3.5 dark:border-emerald-900/70 dark:bg-emerald-950/40">
            <CheckCircle2
              className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div>
              <div className="font-display text-xl font-bold tabular-nums text-emerald-900 dark:text-emerald-200">
                20 / 20 tests passed
              </div>
              <div className="text-xs text-emerald-800/80 dark:text-emerald-300/80">
                0 warnings · 0 memory leaks
              </div>
            </div>
          </div>
        </div>

        {/* Compiler & Sanitizer Verification Banner */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 p-5 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-900/60">
          <ShieldCheck
            className="h-5 w-5 shrink-0 text-coral-600 dark:text-coral-400"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            Compiled with{' '}
            <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
              -Wall -Wextra
            </code>{' '}
            with no warnings, and checked with{' '}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
              AddressSanitizer
            </strong>{' '}
            and{' '}
            <strong className="font-semibold text-zinc-900 dark:text-zinc-100">UBSan</strong>{' '}
            (<code className="rounded bg-zinc-200/70 px-1.5 py-0.5 text-xs font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
              -fsanitize=address,undefined
            </code>
            ) with no memory errors or leaks.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter test cases by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              const count =
                category === 'All'
                  ? TEST_CASES.length
                  : TEST_CASES.filter((t) => t.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 ${
                    active
                      ? 'bg-white text-coral-600 shadow-sm dark:bg-zinc-800 dark:text-coral-400'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
            Showing {visibleTests.length} of {TEST_CASES.length} test cases
          </p>
        </div>

        {/* Test Cases Table */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <th scope="col" className="w-12 px-4 py-3.5">
                  #
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Test Case
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Category
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Action / Input
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Verified Result
                </th>
                <th scope="col" className="w-24 px-4 py-3.5 text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {visibleTests.map((tc) => (
                <tr
                  key={tc.id}
                  className="transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40"
                >
                  <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {String(tc.id).padStart(2, '0')}
                  </td>
                  <th
                    scope="row"
                    className="px-4 py-3.5 font-medium text-zinc-900 dark:text-zinc-100"
                  >
                    {tc.name}
                  </th>
                  <td className="px-4 py-3.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {tc.category}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-zinc-600 dark:text-zinc-300">
                    {tc.inputAction}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-zinc-700 dark:text-zinc-300">
                    {tc.expectedResult}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tc.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
