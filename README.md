# 🎵 Music Playlist Manager Using Doubly Linked List

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![C](https://img.shields.io/badge/Concept-C-A8B9CC?logo=c&logoColor=black)](https://en.cppreference.com/w/c)
[![GitHub stars](https://img.shields.io/github/stars/dvijdhake01/Music-Playlist-Manager?style=flat)](https://github.com/dvijdhake01/Music-Playlist-Manager/stargazers)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-00C853?style=for-the-badge&logo=vercel&logoColor=white)](https://music-playlist-manager-eight.vercel.app)

**Learn data structures through an interactive music playlist.**

A web-based educational simulator that demonstrates how a doubly linked list can be used to organize and navigate songs. Developed as a Data Structures Lab mini-project, it combines an interactive visual interface with C programming examples, algorithm explanations and academic documentation.

> This project simulates playlist operations and playback status. It does not stream or play actual audio files.

## 📚 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Data Structure](#-data-structure)
- [Time Complexity](#-time-complexity)
- [Getting Started](#-getting-started)
- [How to Use](#-how-to-use)
- [Project Structure](#-project-structure)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Future Scope](#-future-scope)
- [Author](#-author)

## 📖 Overview

Music playlists are a practical example of bidirectional navigation. A doubly linked list represents each song as a node connected to its neighboring songs, allowing users to move in either direction and update the playlist without shifting array elements.

The project brings this concept to life through a TypeScript-based linked-list engine and a React interface. Students can observe how nodes and references change during operations, while studying the corresponding C implementation concepts.

## ✨ Features

| Feature | Description |
| --- | --- |
| Song insertion | Add songs at the front, back or after the selected node. |
| Song deletion | Remove the first case-insensitive exact title match and reconnect its neighbors. |
| Bidirectional navigation | Move to the next or previous song, or select a node directly. |
| Playback simulation | Display the selected track as playing without streaming audio. |
| Search | Find songs using full or partial titles, ignoring letter case. |
| Linked-list visualization | Inspect node relationships, illustrative addresses and head, tail and current references. |
| Playlist display | Switch between forward and reverse traversal and view song counts and total duration. |
| Operation console | Inspect feedback from playlist operations and invalid inputs. |
| Reset | Restore the initial sample playlist. |
| Learning resources | Explore C examples, algorithm steps, complexity analysis, console output and documented test cases. |
| Responsive interface | Use the simulator on different screen sizes with light and dark themes. |

## 🛠 Technology Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Interactive UI and state management |
| TypeScript | Typed application logic and linked-list engine |
| Vite | Development server and production bundling |
| Tailwind CSS 4 | Responsive styling and theming |
| Lucide React | Interface icons |
| Motion | UI animations |
| C | Reference language for the academic data structure examples |

The simulator runs in the browser. Playlist state is held in memory and resets when the page is reloaded; no database is required for the core demo.

## 🧠 Data Structure

Each song node contains a unique ID, a title, an artist, a duration in seconds, an illustrative address, and two references: `prev` and `next`.

```text
         head                       current                      tail
           |                           |                           |
           v                           v                           v
NULL <- [ Song A ] <------------> [ Song B ] <------------> [ Song C ] -> NULL
```

- `head` identifies the first node.
- `tail` identifies the last node.
- `current` identifies the selected track.
- `prev` and `next` connect neighboring nodes.
- `count` records the number of songs.

The browser uses linked JavaScript objects rather than raw memory pointers. Hexadecimal addresses displayed in the simulator are educational labels, not actual memory addresses.

## ⏱ Time Complexity

The following table separates conventional in-place doubly linked list operations (as taught in C) from the current browser engine.

| Operation | Conventional DLL | Browser engine |
| --- | :---: | :---: |
| Insert at beginning | O(1) | O(n) |
| Insert at end with tail | O(1) | O(n) |
| Insert after current | O(1) | O(n) |
| Delete by title | O(n) | O(n) |
| Search by title | O(n) | O(n) |
| Move next / previous | O(1) | O(n) |
| Simulate play current | O(1) | O(1) |
| Traverse forward / reverse | O(n) | O(n) |

Here `n` is the number of songs. The list itself uses O(n) storage. The browser engine clones the linked graph for successful state-changing operations to preserve React state immutability, adding O(n) time and auxiliary space to those updates. The table describes engine operations, not additional UI rendering costs.

## 🚀 Getting Started

### Prerequisites

- Git
- A modern Node.js release (Node.js 22.12+ or a newer supported LTS release is recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/dvijdhake01/Music-Playlist-Manager.git
cd Music-Playlist-Manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

The repository includes an `.env.example` from the Google AI Studio template. The core playlist simulator does not require a Gemini API key or an external API. Never commit real API keys or secrets.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run TypeScript type checking |
| `npm run build` | Generate the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |

## 🎮 How to Use

1. Open the interactive demo on the homepage.
2. Enter a song title, artist and positive whole-number duration in seconds.
3. Choose where to insert the song and observe the updated node connections.
4. Select a song or use the navigation controls to move between tracks.
5. Use search, deletion and reverse display to explore other list operations.
6. Check the console output to understand each operation, or reset to start again.

## 📁 Project Structure

```text
Music-Playlist-Manager/
├── src/
│   ├── components/             # Interactive UI and documentation sections
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── PlaylistDemo.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── DataStructureSection.tsx
│   │   ├── AlgorithmsSection.tsx
│   │   ├── SampleOutputSection.tsx
│   │   ├── TestingSection.tsx
│   │   ├── FutureScopeSection.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── projectContent.ts   # Academic content and C examples
│   ├── lib/
│   │   └── doublyLinkedList.ts  # Core playlist logic
│   └── App.tsx                 # Main application component
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Selected files and directories are shown for clarity.*

## 🧪 Testing

The website includes a documented 20-case academic test matrix for the C playlist concept. The following scenarios are useful for manual verification of the browser simulator:

| Scenario | Expected behavior |
| --- | --- |
| Add the first song to an empty playlist | All three main references point to the new node. |
| Insert at either end | The appropriate boundary reference changes. |
| Delete a middle node | Its neighboring nodes remain connected. |
| Delete the selected song | The next node is selected if available; otherwise the previous node, or no node if empty. |
| Navigate beyond a boundary | A warning appears without wrapping around. |
| Search using different letter case | Matching titles are highlighted. |
| Submit an empty title or invalid duration | The operation is rejected. |
| Remove the final node | The playlist becomes empty. |

Run `npm run lint` to check types and `npm run build` to check production bundling. The repository's package scripts do not currently define an automated test runner. The academic test matrix is documentation, not a live automated test report for the web application.

## 🌐 Deployment

The frontend can be deployed as a static Vite website using a service such as Vercel, Netlify or Render Static Sites.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output / publish directory | `dist` |

For a local production preview:

```bash
npm run build
npm run preview
```

## 🔮 Future Scope

- Real audio playback using the HTML Audio API.
- Persistent playlists using browser storage or a database.
- Multiple playlists and playlist import/export.
- Shuffle, repeat and sorting capabilities.
- Automated tests for linked-list invariants and edge cases.
- Undo and redo for playlist modifications.

## 👨‍💻 Author

**Dvij Dhake** — Computer Engineering Student

| Academic detail | Information |
| --- | --- |
| Roll number | SY-CO2028 |
| Course | S.Y. B.Tech Computer Engineering |
| Subject | Data Structures Lab (PCCS2205) |
| Academic year | 2026–27 |
| Institution | KJEI's Trinity College of Engineering and Research, Pune |
| Project guide | Prof. Sai Takawale |

GitHub: [@dvijdhake01](https://github.com/dvijdhake01)

## 🤝 Contributions

Suggestions and bug reports are welcome. Open an [issue](https://github.com/dvijdhake01/Music-Playlist-Manager/issues) to share feedback or discuss improvements.

## 📄 License

No explicit license is currently included in the repository. Public visibility does not by itself grant permission to redistribute or reuse the code; contact the repository owner for permission.

---

If you find this project useful for learning data structures, consider giving the repository a ⭐.
