import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeftRight,
  Disc3,
  Play,
  Plus,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import {
  addAfterCurrent,
  addAtBeginning,
  addAtEnd,
  createInitialPlaylist,
  deleteByName,
  formatDuration,
  moveNext,
  movePrev,
  playCurrent,
  searchByName,
  selectNodeById,
  toArrayForward,
  toArrayReverse,
  type LogLevel,
  type OperationResult,
  type PlaylistList,
  type SongNode,
} from '../lib/doublyLinkedList';

interface LogEntry {
  id: number;
  command: string;
  message: string;
  level: LogLevel;
}

function logColor(level: LogLevel): string {
  switch (level) {
    case 'success':
      return 'text-emerald-400';
    case 'warn':
      return 'text-amber-300';
    case 'error':
      return 'text-rose-400';
    default:
      return 'text-sky-300';
  }
}

export function PlaylistDemo() {
  const [playlist, setPlaylist] = useState<PlaylistList>(() => createInitialPlaylist());
  const [reverseView, setReverseView] = useState(false);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [searchMatchIds, setSearchMatchIds] = useState<number[]>([]);
  const [activeSearchQuery, setActiveSearchQuery] = useState('');

  // Form states
  const [songName, setSongName] = useState('');
  const [songArtist, setSongArtist] = useState('');
  const [songDuration, setSongDuration] = useState('');
  const [deleteQuery, setDeleteQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Console log state (in React state, no localStorage)
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      command: 'INIT',
      level: 'info',
      message:
        'Loaded initial playlist with 3 songs: Perfect (4:23) <-> Believer (3:24) <-> Memories (3:09). head = current = "Perfect", tail = "Memories".',
    },
  ]);
  const [logSeq, setLogSeq] = useState(2);

  const appendLog = (command: string, message: string, level: LogLevel) => {
    setLogs((prev) => [{ id: logSeq, command, message, level }, ...prev].slice(0, 40));
    setLogSeq((s) => s + 1);
  };

  const applyResult = (result: OperationResult, clearForm = false) => {
    setPlaylist(result.list);
    appendLog(result.command, result.message, result.level);

    if (result.playingNodeId !== undefined) {
      setPlayingId(result.playingNodeId);
    } else if (playingId !== null) {
      // Ensure playingId still exists in list
      const exists = toArrayForward(result.list).some((n) => n.id === playingId);
      if (!exists) {
        setPlayingId(null);
      }
    }

    if (result.matchedIds !== undefined) {
      setSearchMatchIds(result.matchedIds);
    }

    if (clearForm && result.ok) {
      setSongName('');
      setSongArtist('');
      setSongDuration('');
    }
  };

  const handleAdd = (mode: 'end' | 'beginning' | 'after') => {
    const res =
      mode === 'end'
        ? addAtEnd(playlist, songName, songArtist, songDuration)
        : mode === 'beginning'
          ? addAtBeginning(playlist, songName, songArtist, songDuration)
          : addAfterCurrent(playlist, songName, songArtist, songDuration);
    applyResult(res, true);
  };

  const handleAddFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleAdd('end');
  };

  const handleDelete = (e: FormEvent) => {
    e.preventDefault();
    const res = deleteByName(playlist, deleteQuery);
    applyResult(res);
    if (res.ok) {
      setDeleteQuery('');
      setSearchMatchIds((prev) =>
        prev.filter((id) => toArrayForward(res.list).some((n) => n.id === id))
      );
    }
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const res = searchByName(playlist, searchQuery);
    setActiveSearchQuery(searchQuery.trim());
    applyResult(res);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActiveSearchQuery('');
    setSearchMatchIds([]);
    appendLog('SEARCH', 'Cleared search highlights.', 'info');
  };

  const handlePrev = () => {
    const res = movePrev(playlist);
    applyResult(res);
  };

  const handleNext = () => {
    const res = moveNext(playlist);
    applyResult(res);
  };

  const handlePlay = () => {
    const res = playCurrent(playlist);
    applyResult(res);
  };

  const handleToggleView = () => {
    if (!playlist.head) {
      setReverseView((prev) => !prev);
      appendLog('DISPLAY', 'Playlist is empty.', 'warn');
      return;
    }
    const nextReverse = !reverseView;
    setReverseView(nextReverse);
    const ordered = nextReverse ? toArrayReverse(playlist) : toArrayForward(playlist);
    const arrow = nextReverse ? ' <- ' : ' -> ';
    const label = nextReverse ? 'Reverse (tail -> head)' : 'Forward (head -> tail)';
    appendLog(
      'DISPLAY',
      `${label}: ${ordered.map((n) => n.name).join(arrow)} [${playlist.count} song${playlist.count === 1 ? '' : 's'}]`,
      'info'
    );
  };

  const handleSelectNode = (node: SongNode) => {
    const res = selectNodeById(playlist, node.id);
    applyResult(res);
  };

  const handleReset = () => {
    const fresh = createInitialPlaylist();
    setPlaylist(fresh);
    setReverseView(false);
    setPlayingId(null);
    setSearchMatchIds([]);
    setActiveSearchQuery('');
    setSongName('');
    setSongArtist('');
    setSongDuration('');
    setDeleteQuery('');
    setSearchQuery('');
    appendLog(
      'RESET',
      'Reset to default 3-song playlist: Perfect (4:23), Believer (3:24), Memories (3:09).',
      'info'
    );
  };

  const orderedNodes = reverseView ? toArrayReverse(playlist) : toArrayForward(playlist);
  const totalSeconds = orderedNodes.reduce((acc, node) => acc + node.duration, 0);

  return (
    <section
      id="demo"
      aria-labelledby="demo-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-coral-600 dark:text-coral-400">
              Interactive Simulator
            </p>
            <h2
              id="demo-heading"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50"
            >
              Live Doubly Linked List Playlist
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base dark:text-zinc-300">
              Inspect live <code className="text-coral-600 dark:text-coral-400">head</code>,{' '}
              <code className="text-coral-600 dark:text-coral-400">tail</code>, and{' '}
              <code className="text-coral-600 dark:text-coral-400">current</code> pointers as you
              add, delete, traverse, and search songs. Click any node card to move{' '}
              <code className="text-coral-600 dark:text-coral-400">current</code>.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 sm:self-auto dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-coral-400 dark:hover:text-coral-400"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Sample Songs</span>
          </button>
        </div>

        {/* Main simulator container */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          {/* Now Playing + Playback Transport Bar */}
          <div className="flex flex-col gap-4 border-b border-zinc-200 bg-zinc-50/70 px-5 py-4 lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800 dark:bg-zinc-900/70">
            <div className="flex min-w-0 items-center gap-3.5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                  playlist.current && playingId === playlist.current.id
                    ? 'border-coral-500/40 bg-coral-500 text-white'
                    : 'border-zinc-200 bg-white text-coral-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-coral-400'
                }`}
              >
                <Disc3
                  className={`h-5 w-5 ${
                    playlist.current && playingId === playlist.current.id ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '4s' }}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>
                    {playlist.current
                      ? playingId === playlist.current.id
                        ? 'Now Playing'
                        : 'Current Track'
                      : 'Playback Idle'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {playlist.count} {playlist.count === 1 ? 'song' : 'songs'}
                  </span>
                  {playlist.count > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Total {formatDuration(totalSeconds)}
                      </span>
                    </>
                  )}
                </div>
                <p className="truncate font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {playlist.current ? (
                    <>
                      {playlist.current.name}{' '}
                      <span className="font-sans text-sm font-normal text-zinc-500 dark:text-zinc-400">
                        — {playlist.current.artist} ({formatDuration(playlist.current.duration)})
                      </span>
                    </>
                  ) : (
                    <span className="text-zinc-500 dark:text-zinc-400">Playlist is empty.</span>
                  )}
                </p>
              </div>
            </div>

            {/* Playback & View Transport Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
              >
                <SkipBack className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={handlePlay}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-coral-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Play Current</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
              >
                <span>Next</span>
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleToggleView}
                aria-pressed={reverseView}
                className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 ${
                  reverseView
                    ? 'border-coral-500 bg-coral-50 text-coral-700 dark:border-coral-500/70 dark:bg-coral-900/25 dark:text-coral-300'
                    : 'border-zinc-300 bg-white text-zinc-800 hover:border-coral-400 hover:text-coral-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400'
                }`}
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                <span>{reverseView ? 'Reverse View' : 'Forward View'}</span>
              </button>
            </div>
          </div>

          {/* Global Pointers Readout Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3 text-xs dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono">
              <span className="text-zinc-600 dark:text-zinc-400">
                <strong className="font-semibold text-sky-700 dark:text-sky-400">head</strong> ={' '}
                <span className="text-zinc-900 dark:text-zinc-100">
                  {playlist.head ? `"${playlist.head.name}" (${playlist.head.address})` : 'NULL'}
                </span>
              </span>
              <span className="text-zinc-600 dark:text-zinc-400">
                <strong className="font-semibold text-violet-700 dark:text-violet-400">tail</strong>{' '}
                ={' '}
                <span className="text-zinc-900 dark:text-zinc-100">
                  {playlist.tail ? `"${playlist.tail.name}" (${playlist.tail.address})` : 'NULL'}
                </span>
              </span>
              <span className="text-zinc-600 dark:text-zinc-400">
                <strong className="font-semibold text-coral-600 dark:text-coral-400">current</strong>{' '}
                ={' '}
                <span className="text-zinc-900 dark:text-zinc-100">
                  {playlist.current
                    ? `"${playlist.current.name}" (${playlist.current.address})`
                    : 'NULL'}
                </span>
              </span>
              <span className="tabular-nums text-zinc-600 dark:text-zinc-400">
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">count</strong> ={' '}
                {playlist.count}
              </span>
            </div>

            <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {reverseView ? 'Traversal: tail -> prev -> ... -> head' : 'Traversal: head -> next -> ... -> tail'}
            </div>
          </div>

          {/* Visual Doubly Linked List Node Track */}
          <div className="bg-zinc-50/40 px-5 py-8 dark:bg-zinc-950/60">
            {orderedNodes.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
                <p className="font-mono text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  head = NULL · tail = NULL · current = NULL · count = 0
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Playlist is empty.
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Add a song below or restore the 3 sample tracks to inspect pointer links.
                </p>
              </div>
            ) : (
              <div
                className="dll-scroll flex items-center gap-2 overflow-x-auto pb-3 pt-1"
                role="list"
                aria-label="Doubly linked list song nodes"
              >
                {/* Left NULL terminator */}
                <div className="flex shrink-0 items-center gap-2 pr-1">
                  <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-100 px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                    NULL
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-zinc-400 dark:text-zinc-500"
                  >
                    ←
                  </span>
                </div>

                <AnimatePresence initial={false} mode="popLayout">
                  {orderedNodes.map((node, index) => {
                    const isHead = playlist.head?.id === node.id;
                    const isTail = playlist.tail?.id === node.id;
                    const isCurrent = playlist.current?.id === node.id;
                    const isMatch = searchMatchIds.includes(node.id);
                    const isPlaying = playingId === node.id && isCurrent;

                    return (
                      <motion.div
                        key={node.id}
                        layout
                        initial={{ opacity: 0, scale: 0.94, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: -8 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="flex shrink-0 items-center gap-2"
                        role="listitem"
                      >
                        {/* Song Node Card */}
                        <button
                          type="button"
                          onClick={() => handleSelectNode(node)}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`group relative flex w-[236px] flex-col rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 ${
                            isCurrent
                              ? 'border-coral-500 bg-coral-50/70 ring-2 ring-coral-500/20 dark:border-coral-400 dark:bg-coral-900/20 dark:ring-coral-400/20'
                              : isMatch
                                ? 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-500/20 dark:border-amber-400 dark:bg-amber-950/30 dark:ring-amber-400/20'
                                : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700'
                          }`}
                        >
                          {/* Pointer role badges row (head / tail / current / match) */}
                          <div className="flex min-h-[22px] flex-wrap items-center justify-between gap-1.5">
                            <div className="flex flex-wrap items-center gap-1">
                              {isHead && (
                                <span className="rounded bg-sky-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
                                  head
                                </span>
                              )}
                              {isCurrent && (
                                <span className="rounded bg-coral-500 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                                  current
                                </span>
                              )}
                              {isTail && (
                                <span className="rounded bg-violet-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-violet-800 dark:bg-violet-900/50 dark:text-violet-300">
                                  tail
                                </span>
                              )}
                              {isMatch && (
                                <span className="rounded bg-amber-200 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900 dark:bg-amber-800/70 dark:text-amber-200">
                                  match
                                </span>
                              )}
                            </div>

                            <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                              {node.address}
                            </span>
                          </div>

                          {/* Song details */}
                          <div className="mt-2.5">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="truncate font-display text-base font-bold text-zinc-900 dark:text-zinc-50">
                                {node.name}
                              </h3>
                              <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300">
                                {formatDuration(node.duration)}
                              </span>
                            </div>
                            <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                              <span className="truncate">{node.artist}</span>
                              <span className="shrink-0 font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                                {node.duration}s
                              </span>
                            </div>
                          </div>

                          {isPlaying && (
                            <div className="mt-2 text-[11px] font-semibold text-coral-600 dark:text-coral-400">
                              Playing now
                            </div>
                          )}

                          {/* Internal prev & next pointer cells */}
                          <div className="mt-3.5 grid grid-cols-2 gap-1.5 border-t border-zinc-200/80 pt-2.5 font-mono text-[11px] dark:border-zinc-800">
                            <div className="truncate rounded bg-zinc-100/90 px-2 py-1 text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300">
                              <span className="text-zinc-400 dark:text-zinc-500">prev: </span>
                              {node.prev ? (
                                <span title={node.prev.name}>← {node.prev.name}</span>
                              ) : (
                                <span className="text-zinc-400 dark:text-zinc-500">NULL</span>
                              )}
                            </div>
                            <div className="truncate rounded bg-zinc-100/90 px-2 py-1 text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300">
                              <span className="text-zinc-400 dark:text-zinc-500">next: </span>
                              {node.next ? (
                                <span title={node.next.name}>{node.next.name} →</span>
                              ) : (
                                <span className="text-zinc-400 dark:text-zinc-500">NULL</span>
                              )}
                            </div>
                          </div>
                        </button>

                        {/* Bidirectional arrow between nodes */}
                        {index < orderedNodes.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="flex shrink-0 flex-col items-center justify-center gap-0.5 px-0.5 text-zinc-400 dark:text-zinc-500"
                          >
                            <span className="font-mono text-[10px] leading-none text-coral-500/90 dark:text-coral-400">
                              {reverseView ? 'prev' : 'next'}
                            </span>
                            <svg
                              width="34"
                              height="18"
                              viewBox="0 0 34 18"
                              fill="none"
                              className="text-zinc-400 dark:text-zinc-500"
                            >
                              {/* Top arrow right */}
                              <path
                                d="M2 5H31M31 5L26.5 1.5M31 5L26.5 8.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              {/* Bottom arrow left */}
                              <path
                                d="M32 13H3M3 13L7.5 9.5M3 13L7.5 16.5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span className="font-mono text-[10px] leading-none">
                              {reverseView ? 'next' : 'prev'}
                            </span>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {/* Right NULL terminator */}
                <div className="flex shrink-0 items-center gap-2 pl-1">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-zinc-400 dark:text-zinc-500"
                  >
                    →
                  </span>
                  <div className="rounded-lg border border-dashed border-zinc-300 bg-zinc-100 px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
                    NULL
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Controls Deck */}
          <div className="grid gap-6 border-t border-zinc-200 p-5 lg:grid-cols-12 dark:border-zinc-800">
            {/* Add Song Form */}
            <form
              onSubmit={handleAddFormSubmit}
              className="flex flex-col justify-between gap-4 lg:col-span-7"
            >
              <div>
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Add Song Node
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="song-name"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Song Name *
                    </label>
                    <input
                      id="song-name"
                      type="text"
                      value={songName}
                      onChange={(e) => setSongName(e.target.value)}
                      placeholder="e.g. Blinding Lights"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-coral-500 focus:outline-none focus:ring-2 focus:ring-coral-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="song-artist"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Artist
                    </label>
                    <input
                      id="song-artist"
                      type="text"
                      value={songArtist}
                      onChange={(e) => setSongArtist(e.target.value)}
                      placeholder="e.g. The Weeknd"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-coral-500 focus:outline-none focus:ring-2 focus:ring-coral-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="song-duration"
                      className="block text-xs font-medium text-zinc-600 dark:text-zinc-400"
                    >
                      Duration (sec) *
                    </label>
                    <input
                      id="song-duration"
                      type="number"
                      value={songDuration}
                      onChange={(e) => setSongDuration(e.target.value)}
                      placeholder="e.g. 200"
                      className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-coral-500 focus:outline-none focus:ring-2 focus:ring-coral-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-coral-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add at End</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAdd('beginning')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add at Beginning</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAdd('after')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add after Current</span>
                </button>
              </div>
            </form>

            {/* Delete & Search Column */}
            <div className="flex flex-col gap-4 border-t border-zinc-200 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 dark:border-zinc-800">
              {/* Delete by Name */}
              <form onSubmit={handleDelete}>
                <label
                  htmlFor="delete-name"
                  className="block font-display text-sm font-bold text-zinc-900 dark:text-zinc-100"
                >
                  Delete Song by Name
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="delete-name"
                    type="text"
                    value={deleteQuery}
                    onChange={(e) => setDeleteQuery(e.target.value)}
                    placeholder="Exact song name (e.g. Believer)"
                    className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-coral-500 focus:outline-none focus:ring-2 focus:ring-coral-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-900/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </form>

              {/* Search by Full or Partial Name */}
              <form onSubmit={handleSearch}>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="search-name"
                    className="block font-display text-sm font-bold text-zinc-900 dark:text-zinc-100"
                  >
                    Search Song (Partial / Case-Insensitive)
                  </label>
                  {activeSearchQuery && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-coral-600 dark:text-zinc-400 dark:hover:text-coral-400"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    id="search-name"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder='Try "beli" or "mem"'
                    className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-coral-500 focus:outline-none focus:ring-2 focus:ring-coral-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-coral-400 hover:text-coral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-coral-400 dark:hover:text-coral-400"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Search</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Console-Style Program Output Log */}
          <div className="border-t border-zinc-800 bg-zinc-950 text-zinc-100">
            <div className="flex items-center justify-between border-b border-zinc-800/90 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                <Terminal className="h-3.5 w-3.5 text-coral-400" aria-hidden="true" />
                <span className="font-mono">Program Console Output</span>
              </div>
              <button
                type="button"
                onClick={() => setLogs([])}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-400"
              >
                Clear Log
              </button>
            </div>

            <div
              role="log"
              aria-live="polite"
              aria-label="Playlist simulator console output"
              className="max-h-44 overflow-y-auto px-4 py-3 font-mono text-xs leading-6"
            >
              {logs.length === 0 ? (
                <p className="text-zinc-500">Console log cleared. Perform an operation above.</p>
              ) : (
                logs.map((entry) => (
                  <div key={entry.id} className="flex items-baseline gap-2.5">
                    <span className="shrink-0 select-none text-zinc-600">
                      #{String(entry.id).padStart(2, '0')}
                    </span>
                    <span className={`shrink-0 font-semibold ${logColor(entry.level)}`}>
                      [{entry.command}]
                    </span>
                    <span className="text-zinc-200">{entry.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
