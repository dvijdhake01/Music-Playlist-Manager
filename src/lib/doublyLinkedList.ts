/**
 * Doubly Linked List Playlist Engine
 * Mirrors the C console implementation with explicit head, tail, current pointers and count.
 */

export interface SongNode {
  id: number;
  address: string;
  name: string;
  artist: string;
  duration: number; // in seconds
  prev: SongNode | null;
  next: SongNode | null;
}

export interface PlaylistList {
  head: SongNode | null;
  tail: SongNode | null;
  current: SongNode | null;
  count: number;
  nextId: number;
}

export type LogLevel = 'info' | 'success' | 'warn' | 'error';

export interface OperationResult {
  list: PlaylistList;
  ok: boolean;
  level: LogLevel;
  command: string;
  message: string;
  matchedIds?: number[];
  playingNodeId?: number | null;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function makeAddress(id: number): string {
  const hex = (0x1000 + id * 0x48).toString(16).toUpperCase();
  return `0x${hex}`;
}

/**
 * Deep clones the doubly linked list pointer graph so React state updates remain
 * strictly immutable while preserving true SongNode.prev / SongNode.next pointer links.
 */
function clonePlaylist(source: PlaylistList): PlaylistList {
  if (!source.head) {
    return {
      head: null,
      tail: null,
      current: null,
      count: 0,
      nextId: source.nextId,
    };
  }

  let newHead: SongNode | null = null;
  let newTail: SongNode | null = null;
  let newCurrent: SongNode | null = null;

  let cursor: SongNode | null = source.head;
  while (cursor) {
    const copy: SongNode = {
      id: cursor.id,
      address: cursor.address,
      name: cursor.name,
      artist: cursor.artist,
      duration: cursor.duration,
      prev: newTail,
      next: null,
    };

    if (!newHead) {
      newHead = copy;
    }
    if (newTail) {
      newTail.next = copy;
    }
    newTail = copy;

    if (source.current && cursor.id === source.current.id) {
      newCurrent = copy;
    }

    cursor = cursor.next;
  }

  return {
    head: newHead,
    tail: newTail,
    current: newCurrent,
    count: source.count,
    nextId: source.nextId,
  };
}

function validateSongInput(
  rawName: string,
  rawArtist: string,
  rawDuration: number | string
): { valid: true; name: string; artist: string; duration: number } | { valid: false; message: string } {
  const name = rawName.trim();
  if (!name) {
    return { valid: false, message: 'Song name cannot be empty.' };
  }

  const artist = rawArtist.trim() || 'Unknown Artist';
  const durationNum = typeof rawDuration === 'number' ? rawDuration : Number(rawDuration);

  if (!Number.isFinite(durationNum) || !Number.isInteger(durationNum) || durationNum <= 0) {
    return {
      valid: false,
      message: 'Duration must be a positive whole number of seconds.',
    };
  }

  return { valid: true, name, artist, duration: durationNum };
}

export function createEmptyPlaylist(): PlaylistList {
  return {
    head: null,
    tail: null,
    current: null,
    count: 0,
    nextId: 1,
  };
}

export function createInitialPlaylist(): PlaylistList {
  let list = createEmptyPlaylist();
  const initialSongs = [
    { name: 'Perfect', artist: 'Ed Sheeran', duration: 263 },
    { name: 'Believer', artist: 'Imagine Dragons', duration: 204 },
    { name: 'Memories', artist: 'Maroon 5', duration: 189 },
  ];

  for (const song of initialSongs) {
    list = addAtEnd(list, song.name, song.artist, song.duration).list;
  }

  return list;
}

export function toArrayForward(list: PlaylistList): SongNode[] {
  const nodes: SongNode[] = [];
  let cursor = list.head;
  while (cursor) {
    nodes.push(cursor);
    cursor = cursor.next;
  }
  return nodes;
}

export function toArrayReverse(list: PlaylistList): SongNode[] {
  const nodes: SongNode[] = [];
  let cursor = list.tail;
  while (cursor) {
    nodes.push(cursor);
    cursor = cursor.prev;
  }
  return nodes;
}

export function addAtEnd(
  source: PlaylistList,
  rawName: string,
  rawArtist: string,
  rawDuration: number | string
): OperationResult {
  const validated = validateSongInput(rawName, rawArtist, rawDuration);
  if (!validated.valid) {
    return {
      list: source,
      ok: false,
      level: 'error',
      command: 'ADD_END',
      message: validated.message,
    };
  }

  const list = clonePlaylist(source);
  const newNode: SongNode = {
    id: list.nextId,
    address: makeAddress(list.nextId),
    name: validated.name,
    artist: validated.artist,
    duration: validated.duration,
    prev: null,
    next: null,
  };
  list.nextId += 1;

  if (!list.head) {
    list.head = newNode;
    list.tail = newNode;
    list.current = newNode;
  } else {
    newNode.prev = list.tail;
    if (list.tail) {
      list.tail.next = newNode;
    }
    list.tail = newNode;
  }
  list.count += 1;

  return {
    list,
    ok: true,
    level: 'success',
    command: 'ADD_END',
    message: `Added "${newNode.name}" by ${newNode.artist} (${formatDuration(newNode.duration)}) at end. [count = ${list.count}]`,
  };
}

export function addAtBeginning(
  source: PlaylistList,
  rawName: string,
  rawArtist: string,
  rawDuration: number | string
): OperationResult {
  const validated = validateSongInput(rawName, rawArtist, rawDuration);
  if (!validated.valid) {
    return {
      list: source,
      ok: false,
      level: 'error',
      command: 'ADD_BEGIN',
      message: validated.message,
    };
  }

  const list = clonePlaylist(source);
  const newNode: SongNode = {
    id: list.nextId,
    address: makeAddress(list.nextId),
    name: validated.name,
    artist: validated.artist,
    duration: validated.duration,
    prev: null,
    next: null,
  };
  list.nextId += 1;

  if (!list.head) {
    list.head = newNode;
    list.tail = newNode;
    list.current = newNode;
  } else {
    newNode.next = list.head;
    list.head.prev = newNode;
    list.head = newNode;
  }
  list.count += 1;

  return {
    list,
    ok: true,
    level: 'success',
    command: 'ADD_BEGIN',
    message: `Added "${newNode.name}" by ${newNode.artist} (${formatDuration(newNode.duration)}) at beginning. [head updated, count = ${list.count}]`,
  };
}

export function addAfterCurrent(
  source: PlaylistList,
  rawName: string,
  rawArtist: string,
  rawDuration: number | string
): OperationResult {
  if (!source.head || !source.current) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'ADD_AFTER',
      message: 'Playlist is empty.',
    };
  }

  const validated = validateSongInput(rawName, rawArtist, rawDuration);
  if (!validated.valid) {
    return {
      list: source,
      ok: false,
      level: 'error',
      command: 'ADD_AFTER',
      message: validated.message,
    };
  }

  const list = clonePlaylist(source);
  const curr = list.current!;
  const newNode: SongNode = {
    id: list.nextId,
    address: makeAddress(list.nextId),
    name: validated.name,
    artist: validated.artist,
    duration: validated.duration,
    prev: curr,
    next: curr.next,
  };
  list.nextId += 1;

  if (curr.next) {
    curr.next.prev = newNode;
  } else {
    // Current is the tail: inserting after current must update tail
    list.tail = newNode;
  }
  curr.next = newNode;
  list.count += 1;

  const tailNote = list.tail?.id === newNode.id ? ' tail updated.' : '';

  return {
    list,
    ok: true,
    level: 'success',
    command: 'ADD_AFTER',
    message: `Inserted "${newNode.name}" (${formatDuration(newNode.duration)}) after "${curr.name}".${tailNote} [count = ${list.count}]`,
  };
}

export function deleteByName(source: PlaylistList, rawQuery: string): OperationResult {
  if (!source.head) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'DELETE',
      message: 'Playlist is empty.',
    };
  }

  const query = rawQuery.trim();
  if (!query) {
    return {
      list: source,
      ok: false,
      level: 'error',
      command: 'DELETE',
      message: 'Song name cannot be empty.',
    };
  }

  const list = clonePlaylist(source);
  const lowerQuery = query.toLowerCase();

  let target: SongNode | null = list.head;
  while (target && target.name.toLowerCase() !== lowerQuery) {
    target = target.next;
  }

  if (!target) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'DELETE',
      message: `Song "${query}" not found in playlist.`,
    };
  }

  const deletedName = target.name;
  const wasHead = target === list.head;
  const wasTail = target === list.tail;
  const wasCurrent = target === list.current;

  // Relink neighbors
  if (target.prev) {
    target.prev.next = target.next;
  } else {
    list.head = target.next;
  }

  if (target.next) {
    target.next.prev = target.prev;
  } else {
    list.tail = target.prev;
  }

  // Update current pointer according to spec:
  // move current to next, or to prev if there is no next; null if list is now empty.
  if (wasCurrent) {
    if (target.next) {
      list.current = target.next;
    } else if (target.prev) {
      list.current = target.prev;
    } else {
      list.current = null;
    }
  }

  // Clear detached node pointers
  target.prev = null;
  target.next = null;
  list.count -= 1;

  const updates: string[] = [];
  if (wasHead) updates.push('head updated');
  if (wasTail) updates.push('tail updated');
  if (wasCurrent) {
    updates.push(
      list.current ? `current -> "${list.current.name}"` : 'current -> NULL'
    );
  }
  const detail = updates.length > 0 ? ` (${updates.join(', ')})` : '';

  return {
    list,
    ok: true,
    level: 'success',
    command: 'DELETE',
    message: `Deleted "${deletedName}"${detail}. [count = ${list.count}]`,
  };
}

export function searchByName(source: PlaylistList, rawQuery: string): OperationResult {
  if (!source.head) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'SEARCH',
      message: 'Playlist is empty.',
      matchedIds: [],
    };
  }

  const query = rawQuery.trim();
  if (!query) {
    return {
      list: source,
      ok: false,
      level: 'error',
      command: 'SEARCH',
      message: 'Song name cannot be empty.',
      matchedIds: [],
    };
  }

  const lowerQuery = query.toLowerCase();
  const matches: SongNode[] = [];
  let cursor: SongNode | null = source.head;
  let pos = 1;
  const matchDetails: string[] = [];

  while (cursor) {
    if (cursor.name.toLowerCase().includes(lowerQuery)) {
      matches.push(cursor);
      matchDetails.push(`#${pos} "${cursor.name}" (${cursor.artist}, ${formatDuration(cursor.duration)})`);
    }
    cursor = cursor.next;
    pos += 1;
  }

  if (matches.length === 0) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'SEARCH',
      message: `No songs matching "${query}" found.`,
      matchedIds: [],
    };
  }

  return {
    list: source,
    ok: true,
    level: 'info',
    command: 'SEARCH',
    message: `Found ${matches.length} match${matches.length > 1 ? 'es' : ''} for "${query}": ${matchDetails.join(' | ')}`,
    matchedIds: matches.map((m) => m.id),
  };
}

export function moveNext(source: PlaylistList): OperationResult {
  if (!source.head || !source.current) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'NEXT',
      message: 'Playlist is empty.',
    };
  }

  if (!source.current.next) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'NEXT',
      message: 'This is the last song. No next song.',
    };
  }

  const list = clonePlaylist(source);
  list.current = list.current!.next;

  return {
    list,
    ok: true,
    level: 'info',
    command: 'NEXT',
    message: `Moved to next song -> "${list.current!.name}" by ${list.current!.artist} (${formatDuration(list.current!.duration)}).`,
    playingNodeId: list.current!.id,
  };
}

export function movePrev(source: PlaylistList): OperationResult {
  if (!source.head || !source.current) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'PREV',
      message: 'Playlist is empty.',
    };
  }

  if (!source.current.prev) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'PREV',
      message: 'This is the first song. No previous song.',
    };
  }

  const list = clonePlaylist(source);
  list.current = list.current!.prev;

  return {
    list,
    ok: true,
    level: 'info',
    command: 'PREV',
    message: `Moved to previous song -> "${list.current!.name}" by ${list.current!.artist} (${formatDuration(list.current!.duration)}).`,
    playingNodeId: list.current!.id,
  };
}

export function playCurrent(source: PlaylistList): OperationResult {
  if (!source.head || !source.current) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'PLAY',
      message: 'Playlist is empty.',
      playingNodeId: null,
    };
  }

  const curr = source.current;
  return {
    list: source,
    ok: true,
    level: 'success',
    command: 'PLAY',
    message: `Now Playing: "${curr.name}" — ${curr.artist} [${formatDuration(curr.duration)}] (Node ${curr.address})`,
    playingNodeId: curr.id,
  };
}

export function selectNodeById(source: PlaylistList, id: number): OperationResult {
  if (!source.head) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'SELECT',
      message: 'Playlist is empty.',
    };
  }

  const list = clonePlaylist(source);
  let cursor = list.head;
  while (cursor && cursor.id !== id) {
    cursor = cursor.next;
  }

  if (!cursor) {
    return {
      list: source,
      ok: false,
      level: 'warn',
      command: 'SELECT',
      message: 'Selected node not found.',
    };
  }

  list.current = cursor;
  return {
    list,
    ok: true,
    level: 'info',
    command: 'SELECT',
    message: `current pointer set to "${cursor.name}" by ${cursor.artist} (${formatDuration(cursor.duration)}).`,
  };
}
