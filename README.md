<div align="center">

# 🔗 Unrolled Doubly Linked List Visualizer

**An interactive, educational Data Structures & Applications web app to visualize, learn, and demonstrate Unrolled Doubly Linked Lists in real time.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vitest](https://img.shields.io/badge/Vitest-14_Tests_Passing-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

</div>

---

## ✨ Overview

An **Unrolled Doubly Linked List (UDLL)** combines the dynamic flexibility of a doubly linked list with the CPU cache locality of contiguous arrays. Instead of storing a single value per node, each node stores a fixed-capacity array of up to **`K`** integers alongside **`prev`** and **`next`** pointers—cutting pointer memory overhead by up to **`K×`** and reducing `GET(index)` traversals to **`O(N / K)`** hops.

```text
NULL ◀── [ PREV | 10 | 20 | — | — | NEXT ] ⇄ [ PREV | 30 | 40 | 50 | 60 | NEXT ] ──▶ NULL
           Node 1 (HEAD, size 2/4)               Node 2 (TAIL, size 4/4)
```

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| **Interactive Visualizer** | Side-by-side operation panel & live `[PREV \| ELEMENTS \| NEXT]` node diagram with `HEAD`, `TAIL`, occupancy counts, tooltips, and auto-scroll. |
| **Learning Mode** | Step-by-step animated timeline (`Prev`, `Next`, `Play`, `Pause`, `Speed 0.5x–2x`), before/after structure diffs, and clear English voice narration (`Voice On/Off`). |
| **Demonstration Mode** | Distraction-free faculty presentation workspace with instant updates, `Run Demo (10..60)`, `Display`, confirmation-protected `Reset`, and collapsible operation history. |
| **Real DSA Engine** | Complete JavaScript implementation of `INSERT`, `DELETE`, `SEARCH`, `GET`, and `DISPLAY` with node splitting (`⌈K/2⌉`), merging, redistribution, and runtime pointer verification. |
| **3 Persistent Themes** | Instant switching between **Light**, **Dark**, and **Eye Comfort** themes saved in `localStorage`. |
| **Educational Pages** | Interactive **Node Structure**, **Algorithms & Pseudocode**, **Complexity Analysis**, **Data Structure Comparison**, and **About Project**. |
| **Responsive UI** | Stationary `100dvh` sidebar on desktop, slide-over drawer on tablet, and mobile bottom navigation with horizontally scrollable nodes. |

---

## 🧠 Supported Operations & Complexity

Let **`N`** be the total number of elements and **`K`** be the maximum node capacity:

| Operation | Best | Average | Worst | Notes |
| :--- | :---: | :---: | :---: | :--- |
| **`INSERT(value)`** | `O(1)` | `O(1)` amortized | `O(K)` | Appends to tail in `O(1)`; splits full node (`size == K`) into `⌈K/2⌉` + remaining in `O(K)`. |
| **`DELETE(value)`** | `O(1)` | `O(N/K + K)` | `O(N/K + K)` | Removes first match, shifts elements, and **merges** (`sum ≤ K`) or **redistributes** (`sum > K`). |
| **`SEARCH(value)`** | `O(1)` | `O(N)` | `O(N)` | Cache-friendly linear scan across contiguous node arrays; returns 0-based index or `-1`. |
| **`GET(index)`** | `O(1)` | `O(N/K)` *(fixed K)* | `O(N/K + K)` *(variable K)* | Jumps whole nodes by `node.size` and indexes directly inside the target node. |
| **`DISPLAY()`** | `O(N)` | `O(N)` | `O(N)` | Sequential forward (or backward via `prev`) traversal across all nodes. |

---

## 📁 Project Structure

```text
unrolled-doubly-linked-list/
├── c/
│   └── unrolled_doubly_linked_list.c    # Standalone C reference implementation (compile with gcc)
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                          # Root state, mode routing, and history/trace controller
    ├── AppRender.test.jsx               # Component render & ErrorBoundary tests
    ├── index.css                        # Theme variables (Light, Dark, Eye Comfort) & layout CSS
    ├── dsa/
    │   ├── UnrolledDoublyLinkedList.js  # Core UDLL data structure & step-trace engine
    │   └── UnrolledDoublyLinkedList.test.js
    ├── components/
    │   ├── Layout.jsx                   # Fixed 100dvh sidebar, mobile nav & theme switcher
    │   ├── DashboardView.jsx            # Overview KPIs, quick launchers & mini diagram
    │   ├── VisualizerView.jsx           # Side-by-side interactive playground
    │   ├── LearningModeView.jsx         # Custom step-through workspace + voice narration
    │   ├── DemoModeView.jsx             # Faculty demonstration view + operation history
    │   ├── VisualizerCanvas.jsx         # Animated node cards, pointers, highlights & tooltips
    │   ├── OperationPanel.jsx           # Validated Insert/Delete/Search/Get controls
    │   ├── StepPlayer.jsx               # Timeline playback & before/after inspection
    │   ├── NodeStructureView.jsx        # Interactive single-node memory anatomy
    │   ├── AlgorithmsView.jsx           # Step-by-step procedures & pseudocode
    │   ├── ComplexityView.jsx           # Time/space complexity & K trade-off analysis
    │   ├── ComparisonView.jsx           # Array vs Linked List vs ULL vs UDLL
    │   ├── AboutView.jsx                # Project objectives, features & student info
    │   ├── VoiceToggle.jsx              # Web Speech API voice toggle & selector
    │   └── ErrorBoundary.jsx            # Graceful recovery fallback
    ├── data/
    │   └── educationalContent.js        # Algorithms, complexity & comparison data
    └── utils/
        └── voiceNarrator.js             # Clear neutral-English speech synthesizer
```

---

## 🛠️ Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/<YOUR_USERNAME>/unrolled-doubly-linked-list.git
cd unrolled-doubly-linked-list

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev -- --host

# 4. Run unit & render tests
npm test

# 5. Build for production
npm run build
```

---

## 🎓 Academic Context

- **Subject:** Data Structures and Applications
- **Objective:** Implement an efficient linked data structure storing multiple integers per node to reduce pointer overhead, improve spatial cache locality, and provide an interactive visualization for learning and faculty evaluation.
