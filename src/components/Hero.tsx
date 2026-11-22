import { ArrowDown, Code2 } from 'lucide-react';
import { PROJECT_META } from '../data/projectContent';

export function Hero() {
  const chips = [
    { label: 'Student', value: PROJECT_META.studentName },
    { label: 'Roll No', value: PROJECT_META.rollNo },
    { label: 'Guide', value: PROJECT_META.guide },
    { label: 'Subject', value: PROJECT_META.subject },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-white py-14 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      {/* Subtle warm radial glow behind the hero top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-coral-500/8 blur-3xl dark:bg-coral-500/12"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-coral-600 dark:text-coral-400">
            {PROJECT_META.course} · {PROJECT_META.semester}
          </p>

          <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.12] dark:text-zinc-50">
            {PROJECT_META.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
            {PROJECT_META.tagline}
          </p>

          {/* Academic project chips (Student, Roll No, Guide, Subject) */}
          <dl className="mt-7 flex flex-wrap gap-2.5">
            {chips.map((chip) => (
              <div
                key={chip.label}
                className="inline-flex items-baseline gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {chip.label}
                </dt>
                <dd className="font-medium text-zinc-900 dark:text-zinc-100">
                  {chip.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Primary & secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#demo"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-coral-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 active:scale-[0.99]"
            >
              <span>Try the Live Demo</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#data-structure"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors duration-150 hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>View Code</span>
            </a>
          </div>

          <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-400">
            {PROJECT_META.college} · {PROJECT_META.affiliation}
          </p>
        </div>
      </div>
    </section>
  );
}
