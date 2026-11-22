import { PROJECT_META } from '../data/projectContent';

export function Footer() {
  return (
    <footer className="bg-white py-12 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
              {PROJECT_META.title}
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {PROJECT_META.course}
              <br />
              {PROJECT_META.subject} · {PROJECT_META.semester}
            </p>
          </div>

          <dl className="space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">Student:</dt>
              <dd className="font-semibold text-zinc-900 dark:text-zinc-100">
                {PROJECT_META.studentName}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">Roll No:</dt>
              <dd className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                {PROJECT_META.rollNo}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-zinc-500 dark:text-zinc-400">Project Guide:</dt>
              <dd className="font-semibold text-zinc-900 dark:text-zinc-100">
                {PROJECT_META.guide}
              </dd>
            </div>
          </dl>

          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            <p className="font-semibold text-zinc-900 dark:text-zinc-100">
              {PROJECT_META.college}
            </p>
            <p className="mt-1">{PROJECT_META.affiliation}</p>
            <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              Academic Year {PROJECT_META.year} · Original Implementation: {PROJECT_META.language}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
