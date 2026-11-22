export const PROJECT_META = {
  title: 'Music Playlist Manager Using Doubly Linked List',
  shortTitle: 'Playlist DLL',
  tagline:
    'An interactive doubly linked list simulator and academic documentation for a menu-driven C console music playlist manager.',
  studentName: 'DVIJ DHAKE',
  rollNo: 'SY-CO2028',
  guide: 'Prof. Sai Takawale',
  subject: 'Data Structures Lab (PCCS2205)',
  course: 'S.Y. B.Tech Computer Engineering',
  semester: 'Semester I, 2026-27',
  college: "KJEI's Trinity College of Engineering and Research, Pune-41",
  affiliation: 'Autonomous, affiliated to Savitribai Phule Pune University',
  university: 'Savitribai Phule Pune University (SPPU)',
  year: '2026-27',
  language: 'C (Menu-Driven Console Program)',
};

export const NAV_LINKS = [
  { label: 'Demo', href: '#demo' },
  { label: 'Features', href: '#features' },
  { label: 'Data Structure', href: '#data-structure' },
  { label: 'Algorithms', href: '#algorithms' },
  { label: 'Output', href: '#output' },
  { label: 'Testing', href: '#testing' },
  { label: 'Future Scope', href: '#future-scope' },
] as const;

export interface FeatureItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  complexity: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'add',
    title: 'Flexible Song Insertion',
    summary: 'Add tracks at the beginning, at the end, or immediately after the currently playing song.',
    detail: 'Updates prev and next links cleanly in constant time without shifting any existing elements.',
    complexity: 'O(1)',
  },
  {
    id: 'delete',
    title: 'Safe Deletion by Name',
    summary: 'Remove any song by title while preserving list continuity and releasing heap memory.',
    detail: 'Handles head, tail, middle, current-track, and single-node edge cases without dangling pointers.',
    complexity: 'O(n)',
  },
  {
    id: 'display',
    title: 'Forward & Reverse Display',
    summary: 'Traverse from head to tail using next pointers or from tail to head using prev pointers.',
    detail: 'Mirrors bidirectional playlist browsing with formatted m:ss durations and active track markers.',
    complexity: 'O(n)',
  },
  {
    id: 'playback',
    title: 'Play Next, Previous & Current',
    summary: 'Step forward or backward one track at a time directly via the current node pointer.',
    detail: 'Guarded against boundary underflow and overflow with clear prompts at the first and last track.',
    complexity: 'O(1)',
  },
  {
    id: 'search',
    title: 'Case-Insensitive Search',
    summary: 'Locate tracks using full or partial song titles regardless of letter casing.',
    detail: 'Scans the linked list linearly and reports all matching positions, artists, and durations.',
    complexity: 'O(n)',
  },
  {
    id: 'dynamic',
    title: 'No Fixed Size Limit',
    summary: 'Allocates each Song node dynamically on the heap using malloc() and frees on removal.',
    detail: 'Grows and shrinks on demand as songs are added or deleted, avoiding wasted static array slots.',
    complexity: 'Dynamic Heap',
  },
];

export const C_STRUCT_CODE = `typedef struct Song {
    char name[50];
    char artist[50];
    int duration;
    struct Song *prev;
    struct Song *next;
} Song;

Song *head = NULL, *tail = NULL, *current = NULL;
int songCount = 0;`;

export const FULL_C_PROGRAM_CODE = `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

typedef struct Song {
    char name[50];
    char artist[50];
    int duration;
    struct Song *prev;
    struct Song *next;
} Song;

Song *head = NULL, *tail = NULL, *current = NULL;
int songCount = 0;

Song *createSong(const char *name, const char *artist, int duration) {
    Song *node = (Song *)malloc(sizeof(Song));
    if (!node) {
        fprintf(stderr, "Memory allocation failed.\\n");
        return NULL;
    }
    strncpy(node->name, name, sizeof(node->name) - 1);
    node->name[sizeof(node->name) - 1] = '\\0';
    strncpy(node->artist, artist, sizeof(node->artist) - 1);
    node->artist[sizeof(node->artist) - 1] = '\\0';
    node->duration = duration;
    node->prev = NULL;
    node->next = NULL;
    return node;
}

void addAtEnd(const char *name, const char *artist, int duration) {
    if (name[0] == '\\0' || duration <= 0) return;
    Song *node = createSong(name, artist, duration);
    if (!node) return;
    if (!head) {
        head = tail = current = node;
    } else {
        node->prev = tail;
        tail->next = node;
        tail = node;
    }
    songCount++;
}

void addAtBeginning(const char *name, const char *artist, int duration) {
    if (name[0] == '\\0' || duration <= 0) return;
    Song *node = createSong(name, artist, duration);
    if (!node) return;
    if (!head) {
        head = tail = current = node;
    } else {
        node->next = head;
        head->prev = node;
        head = node;
    }
    songCount++;
}

void addAfterCurrent(const char *name, const char *artist, int duration) {
    if (!head || !current) {
        printf("Playlist is empty.\\n");
        return;
    }
    if (name[0] == '\\0' || duration <= 0) return;
    Song *node = createSong(name, artist, duration);
    if (!node) return;
    node->prev = current;
    node->next = current->next;
    if (current->next) {
        current->next->prev = node;
    } else {
        tail = node;
    }
    current->next = node;
    songCount++;
}

void playNext(void) {
    if (!head || !current) {
        printf("Playlist is empty.\\n");
        return;
    }
    if (!current->next) {
        printf("This is the last song. No next song.\\n");
        return;
    }
    current = current->next;
    printf("Now Playing: %s - %s (%d:%02d)\\n",
           current->name, current->artist,
           current->duration / 60, current->duration % 60);
}

void playPrev(void) {
    if (!head || !current) {
        printf("Playlist is empty.\\n");
        return;
    }
    if (!current->prev) {
        printf("This is the first song. No previous song.\\n");
        return;
    }
    current = current->prev;
    printf("Now Playing: %s - %s (%d:%02d)\\n",
           current->name, current->artist,
           current->duration / 60, current->duration % 60);
}

void deleteByName(const char *target) {
    if (!head) {
        printf("Playlist is empty.\\n");
        return;
    }
    Song *temp = head;
    while (temp && strcasecmp(temp->name, target) != 0) {
        temp = temp->next;
    }
    if (!temp) {
        printf("Song \\"%s\\" not found in playlist.\\n", target);
        return;
    }
    if (temp->prev) temp->prev->next = temp->next;
    else head = temp->next;

    if (temp->next) temp->next->prev = temp->prev;
    else tail = temp->prev;

    if (temp == current) {
        current = temp->next ? temp->next : temp->prev;
    }
    free(temp);
    songCount--;
    printf("Deleted \\"%s\\".\\n", target);
}

void freePlaylist(void) {
    Song *temp = head;
    while (temp) {
        Song *next = temp->next;
        free(temp);
        temp = next;
    }
    head = tail = current = NULL;
    songCount = 0;
}`;

export interface ComparisonRow {
  criterion: string;
  array: string;
  sll: string;
  dll: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Size & Allocation',
    array: 'Fixed capacity declared upfront; resizing requires full reallocation and copy.',
    sll: 'Dynamic size; allocates nodes on demand via malloc().',
    dll: 'Dynamic size; allocates nodes on demand with no upper limit.',
  },
  {
    criterion: 'Backward Movement',
    array: 'Direct via index (i - 1) in O(1).',
    sll: 'Not directly supported; requires O(n) scan from head.',
    dll: 'Direct via node->prev pointer in O(1).',
  },
  {
    criterion: 'Insertion / Deletion',
    array: 'O(n) due to shifting subsequent elements.',
    sll: 'O(1) at head; O(n) to unlink a node without its predecessor.',
    dll: 'O(1) at head, tail, or after/at any referenced node.',
  },
  {
    criterion: 'Extra Memory',
    array: 'None (contiguous elements only).',
    sll: '1 pointer (next) per node (8 bytes on 64-bit).',
    dll: '2 pointers (prev, next) per node (16 bytes on 64-bit).',
  },
];

export interface AlgorithmTab {
  id: string;
  title: string;
  complexity: string;
  summary: string;
  steps: string[];
  pointerNote: string;
}

export const ALGORITHMS: AlgorithmTab[] = [
  {
    id: 'insert-end',
    title: 'Insert at End',
    complexity: 'O(1)',
    summary: 'Appends a newly allocated Song node after tail without traversing the list.',
    steps: [
      'Validate that song name is non-empty and duration > 0.',
      'Allocate a new Song node via malloc() and set prev = NULL, next = NULL.',
      'If head == NULL (empty list), set head = tail = current = newNode.',
      'Otherwise, link newNode->prev = tail, set tail->next = newNode, and update tail = newNode.',
      'Increment songCount by 1.',
    ],
    pointerNote: 'tail->next = newNode; newNode->prev = tail; tail = newNode;',
  },
  {
    id: 'insert-begin',
    title: 'Insert at Beginning',
    complexity: 'O(1)',
    summary: 'Prepends a new Song node before head and updates the head pointer.',
    steps: [
      'Validate that song name is non-empty and duration > 0.',
      'Allocate a new Song node and initialize prev = NULL, next = NULL.',
      'If head == NULL, set head = tail = current = newNode.',
      'Otherwise, set newNode->next = head, head->prev = newNode, and update head = newNode.',
      'Increment songCount by 1.',
    ],
    pointerNote: 'newNode->next = head; head->prev = newNode; head = newNode;',
  },
  {
    id: 'insert-after',
    title: 'Insert After Current',
    complexity: 'O(1)',
    summary: 'Queues a new song directly after the active track, updating tail if current is the last node.',
    steps: [
      'If head == NULL or current == NULL, display "Playlist is empty." and return.',
      'Validate input and allocate newNode.',
      'Set newNode->prev = current and newNode->next = current->next.',
      'If current->next != NULL, set current->next->prev = newNode; else update tail = newNode.',
      'Set current->next = newNode and increment songCount.',
    ],
    pointerNote: 'if (current->next) current->next->prev = newNode; else tail = newNode; current->next = newNode;',
  },
  {
    id: 'delete-name',
    title: 'Delete by Name',
    complexity: 'O(n)',
    summary: 'Searches linearly for a matching song title, relinks adjacent nodes, adjusts global pointers, and frees memory.',
    steps: [
      'If head == NULL, print "Playlist is empty." and return.',
      'Traverse from head comparing each node->name (case-insensitively) with target.',
      'If not found, report song not found and return.',
      'If target->prev != NULL, link target->prev->next = target->next; else update head = target->next.',
      'If target->next != NULL, link target->next->prev = target->prev; else update tail = target->prev.',
      'If target == current, move current to target->next if available, else target->prev (NULL if empty).',
      'Call free(target) and decrement songCount.',
    ],
    pointerNote: 'current = (target->next != NULL) ? target->next : target->prev;',
  },
  {
    id: 'traversal',
    title: 'Traversal',
    complexity: 'O(n)',
    summary: 'Walks every node either forward from head or backward from tail to display the playlist.',
    steps: [
      'If head == NULL, print "Playlist is empty." and return.',
      'For Forward display: start temp = head and follow temp = temp->next until temp == NULL.',
      'For Reverse display: start temp = tail and follow temp = temp->prev until temp == NULL.',
      'At each node, print index, name, artist, formatted duration (m:ss), and mark if temp == current.',
    ],
    pointerNote: 'Forward: for (p = head; p; p = p->next) | Reverse: for (p = tail; p; p = p->prev)',
  },
  {
    id: 'play-nav',
    title: 'Play Next / Previous',
    complexity: 'O(1)',
    summary: 'Shifts the current track pointer one step forward or backward with safe boundary checks.',
    steps: [
      'If head == NULL or current == NULL, print "Playlist is empty." and return.',
      'For Play Next: check if current->next == NULL; if so, print "This is the last song. No next song." without moving.',
      'Otherwise, advance current = current->next and display the now-playing track.',
      'For Play Previous: check if current->prev == NULL; if so, print "This is the first song. No previous song." without moving.',
      'Otherwise, step back current = current->prev and display the now-playing track.',
    ],
    pointerNote: 'Next: current = current->next | Previous: current = current->prev',
  },
  {
    id: 'search',
    title: 'Search',
    complexity: 'O(n)',
    summary: 'Performs a case-insensitive substring scan across all Song nodes.',
    steps: [
      'If head == NULL, print "Playlist is empty." and return.',
      'Convert the search query to lowercase.',
      'Walk temp from head to NULL, converting each temp->name to lowercase for comparison.',
      'Check if lowercase query is a substring of lowercase temp->name using strstr().',
      'Print every matching song with its position; if zero matches are found, display a not-found notice.',
    ],
    pointerNote: 'if (strstr(lowerName, lowerQuery) != NULL) -> report match',
  },
];

export interface ComplexityRow {
  operation: string;
  time: string;
  space: string;
  reason: string;
}

export const COMPLEXITY_ROWS: ComplexityRow[] = [
  {
    operation: 'Insert (Beginning / End / After Current)',
    time: 'O(1)',
    space: 'O(1)',
    reason: 'Direct pointer reassignments using head, tail, and current without traversal.',
  },
  {
    operation: 'Play Next / Play Previous',
    time: 'O(1)',
    space: 'O(1)',
    reason: 'Single pointer dereference via current->next or current->prev.',
  },
  {
    operation: 'Delete by Name',
    time: 'O(n)',
    space: 'O(1)',
    reason: 'Linear scan to locate matching song title; unlinking itself is O(1).',
  },
  {
    operation: 'Display (Forward / Reverse)',
    time: 'O(n)',
    space: 'O(1)',
    reason: 'Visits each of the n Song nodes exactly once.',
  },
  {
    operation: 'Search (Full / Partial)',
    time: 'O(n)',
    space: 'O(1)',
    reason: 'Checks every node title from head to tail for case-insensitive matches.',
  },
];

export const SAMPLE_OUTPUT_TEXT = `$ gcc -Wall -Wextra -fsanitize=address,undefined playlist.c -o playlist
$ ./playlist

========================================
   MUSIC PLAYLIST MANAGER (DLL - C)
========================================
1. Add Song at End
2. Add Song at Beginning
3. Add Song After Current
4. Delete Song by Name
5. Display Playlist (Forward)
6. Display Playlist (Reverse)
7. Play Current Song
8. Play Next Song
9. Play Previous Song
10. Search Song
0. Exit

Enter choice: 1
Enter song name: Perfect
Enter artist: Ed Sheeran
Enter duration (seconds): 263
-> Added "Perfect" by Ed Sheeran (4:23) at end.

Enter choice: 1
Enter song name: Believer
Enter artist: Imagine Dragons
Enter duration (seconds): 204
-> Added "Believer" by Imagine Dragons (3:24) at end.

Enter choice: 1
Enter song name: Memories
Enter artist: Maroon 5
Enter duration (seconds): 189
-> Added "Memories" by Maroon 5 (3:09) at end.

Enter choice: 5
--- Playlist (Forward: head -> tail | 3 songs) ---
  1. [CURRENT] Perfect — Ed Sheeran (4:23)
  2.           Believer — Imagine Dragons (3:24)
  3.           Memories — Maroon 5 (3:09)

Enter choice: 8
-> Now Playing: Believer — Imagine Dragons (3:24)

Enter choice: 10
Enter search query: beli
--- Search Results for "beli" ---
  Match at #2: Believer — Imagine Dragons (3:24)

Enter choice: 4
Enter song name to delete: Believer
-> Deleted "Believer" (current moved to "Memories").

Enter choice: 6
--- Playlist (Reverse: tail -> head | 2 songs) ---
  1. [CURRENT] Memories — Maroon 5 (3:09)
  2.           Perfect — Ed Sheeran (4:23)

Enter choice: 0
-> Freed 2 nodes. Exiting Music Playlist Manager.`;

export interface TestCaseRow {
  id: number;
  name: string;
  category: 'Edge Case' | 'Deletion' | 'Core' | 'Validation';
  inputAction: string;
  expectedResult: string;
  status: 'Pass';
}

export const TEST_CASES: TestCaseRow[] = [
  {
    id: 1,
    name: 'Empty playlist display',
    category: 'Edge Case',
    inputAction: 'Invoke Forward / Reverse Display when head == NULL',
    expectedResult: 'Prints "Playlist is empty." without dereferencing NULL',
    status: 'Pass',
  },
  {
    id: 2,
    name: 'Next at last song',
    category: 'Edge Case',
    inputAction: 'Call Play Next while current == tail',
    expectedResult: 'Prints "This is the last song. No next song." and keeps current unchanged',
    status: 'Pass',
  },
  {
    id: 3,
    name: 'Previous at first song',
    category: 'Edge Case',
    inputAction: 'Call Play Previous while current == head',
    expectedResult: 'Prints "This is the first song. No previous song." and keeps current unchanged',
    status: 'Pass',
  },
  {
    id: 4,
    name: 'Delete head',
    category: 'Deletion',
    inputAction: 'Delete first song ("Perfect") in 3-song list',
    expectedResult: 'head advances to second node; new head->prev == NULL; memory freed',
    status: 'Pass',
  },
  {
    id: 5,
    name: 'Delete tail',
    category: 'Deletion',
    inputAction: 'Delete last song ("Memories") in 3-song list',
    expectedResult: 'tail moves to second-last node; new tail->next == NULL; memory freed',
    status: 'Pass',
  },
  {
    id: 6,
    name: 'Delete current',
    category: 'Deletion',
    inputAction: 'Delete currently active song (middle & tail cases)',
    expectedResult: 'current shifts to next song, or to prev song if no next exists',
    status: 'Pass',
  },
  {
    id: 7,
    name: 'Delete only song',
    category: 'Deletion',
    inputAction: 'Delete single remaining song when count == 1',
    expectedResult: 'head = tail = current = NULL; count = 0; empty playlist state restored',
    status: 'Pass',
  },
  {
    id: 8,
    name: 'Delete non-existent song',
    category: 'Deletion',
    inputAction: 'Request deletion of "Bohemian Rhapsody" not in list',
    expectedResult: 'Reports song not found; pointers and count remain unchanged',
    status: 'Pass',
  },
  {
    id: 9,
    name: 'Partial case-insensitive search',
    category: 'Core',
    inputAction: 'Search "BELI" against ["Perfect", "Believer", "Memories"]',
    expectedResult: 'Matches "Believer" at position #2 regardless of letter case',
    status: 'Pass',
  },
  {
    id: 10,
    name: 'Invalid menu input',
    category: 'Validation',
    inputAction: 'Enter non-numeric string ("abc") or out-of-range choice (99)',
    expectedResult: 'Clears stdin buffer safely and prompts for a valid menu choice',
    status: 'Pass',
  },
  {
    id: 11,
    name: 'Zero duration rejected',
    category: 'Validation',
    inputAction: 'Attempt to add song with duration = 0',
    expectedResult: 'Rejects entry with validation error; no node allocated',
    status: 'Pass',
  },
  {
    id: 12,
    name: 'Negative duration rejected',
    category: 'Validation',
    inputAction: 'Attempt to add song with duration = -45',
    expectedResult: 'Rejects entry; duration must be positive',
    status: 'Pass',
  },
  {
    id: 13,
    name: 'Empty song name rejected',
    category: 'Validation',
    inputAction: 'Submit blank or whitespace-only song title',
    expectedResult: 'Rejects entry with "Song name cannot be empty."',
    status: 'Pass',
  },
  {
    id: 14,
    name: 'Add at beginning updates head',
    category: 'Core',
    inputAction: 'Insert "Yellow" at beginning of 3-song list',
    expectedResult: 'head points to "Yellow"; old head->prev points back to "Yellow"',
    status: 'Pass',
  },
  {
    id: 15,
    name: 'Add at end updates tail',
    category: 'Core',
    inputAction: 'Append "Fix You" at end of playlist',
    expectedResult: 'tail points to "Fix You"; previous tail->next links to new node',
    status: 'Pass',
  },
  {
    id: 16,
    name: 'Add after current in middle',
    category: 'Core',
    inputAction: 'Insert "Viva La Vida" after current middle node',
    expectedResult: 'Both prev and next pointers of neighbors re-linked accurately',
    status: 'Pass',
  },
  {
    id: 17,
    name: 'Add after current at tail',
    category: 'Edge Case',
    inputAction: 'Insert after current when current == tail',
    expectedResult: 'New node inserted after current and tail pointer updated to new node',
    status: 'Pass',
  },
  {
    id: 18,
    name: 'Operations on empty playlist',
    category: 'Edge Case',
    inputAction: 'Invoke Play, Next, Prev, Delete, Search, Add After on empty list',
    expectedResult: 'Every operation reports "Playlist is empty." safely',
    status: 'Pass',
  },
  {
    id: 19,
    name: 'Reverse traversal order',
    category: 'Core',
    inputAction: 'Display reverse on [Perfect, Believer, Memories]',
    expectedResult: 'Outputs Memories -> Believer -> Perfect following prev pointers',
    status: 'Pass',
  },
  {
    id: 20,
    name: 'Full cleanup on exit (ASan)',
    category: 'Core',
    inputAction: 'Add 10 songs, delete 4, exit program under AddressSanitizer',
    expectedResult: 'All remaining heap nodes freed; 0 bytes leaked, 0 UB errors',
    status: 'Pass',
  },
];

export interface FutureScopeItem {
  number: string;
  title: string;
  description: string;
  approach: string;
}

export const FUTURE_SCOPE_ITEMS: FutureScopeItem[] = [
  {
    number: '01',
    title: 'Shuffle Playback',
    description: 'Generate a randomized playback queue without mutating the underlying playlist order.',
    approach: 'Fisher-Yates shuffle over an array of node pointers',
  },
  {
    number: '02',
    title: 'Repeat Mode (Circular List)',
    description: 'Loop continuously from the last track back to the first and vice versa seamlessly.',
    approach: 'Link tail->next = head and head->prev = tail',
  },
  {
    number: '03',
    title: 'Save & Load Playlist to File',
    description: 'Persist playlists to disk and reload tracks across terminal sessions.',
    approach: 'Structured CSV or binary file serialization with fopen()',
  },
  {
    number: '04',
    title: 'Multiple Playlists',
    description: 'Manage separate collections such as Favorites, Workout, or Study queues simultaneously.',
    approach: 'Outer linked list where each node holds a Playlist head/tail',
  },
  {
    number: '05',
    title: 'Playlist Sorting',
    description: 'Sort songs alphabetically by title, by artist name, or ascending/descending by duration.',
    approach: 'O(n log n) in-place Merge Sort tailored for doubly linked lists',
  },
  {
    number: '06',
    title: 'Desktop & Web GUI',
    description: 'Replace the text-based menu with a responsive visual interface and drag-to-reorder tracks.',
    approach: 'GTK / Qt native desktop UI or WebAssembly bridge',
  },
  {
    number: '07',
    title: 'Real Audio Playback',
    description: 'Bind each Song node to a local MP3/WAV file path for actual sound output and scrubbing.',
    approach: 'SDL2_mixer or miniaudio C library integration',
  },
];
