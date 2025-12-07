# Development Plan: Online Coding Interview Platform

## 1. Project Structure
We will use a simple monorepo structure:
```
homework2-end2end/
├── client/         # React Frontend (Vite)
└── server/         # Express Backend
```

## 2. Implementation Steps

### Phase 1: Project Initialization & Backend
1.  **Initialize Directories**: Create `client` and `server`.
2.  **Server Setup**:
    -   Use **Bun** for server runtime.
    -   Initialize `server`: `cd server && bun init`.
    -   Install dependencies: `bun add y-websocket yjs`.
    -   Create `index.ts` using `Bun.serve()` with native WebSocket support.
    -   Implement "room" logic using `y-websocket`'s core logic but wired into Bun's `message` / `open` / `close` handlers.
    -   **Goal**: A running Bun server that accepts WebSocket connections.

### Phase 2: Frontend Foundation
1.  **Vite App**: Initialize React + TypeScript app in `client`.
2.  **Dependencies**: Install `yjs`, `y-websocket`, `y-monaco`, `monaco-editor`, `@monaco-editor/react`, `reacter-router-dom`.
3.  **Styling**: Setup Tailwind CSS.
4.  **Routing**: Implement `/` (Landing) and `/room/:roomId` (Editor) routes.

### Phase 3: Collaborative Editor
1.  **Monaco Setup**: Render a basic Monaco Editor in the room.
2.  **Collaboration Hook**:
    -   Connect `y-websocket` provider to the backend.
    -   Bind `yjs` text type to Monaco model using `y-monaco`.
    -   Add "Cursors" awareness (shows other users' names/colors).
3.  **Goal**: Two browser windows can type in the same editor and see changes instantly.

### Phase 4: Code Execution (The "Safe" Part)
1.  **Language Selector**: Dropdown to switch between 'javascript' and 'python'.
2.  **JavaScript Runner**:
    -   Implement a `worker.js`.
    -   Send code to worker -> `eval()` (or `Function()`) -> capture `console.log` -> return output.
3.  **Python Runner**:
    -   Integrate `pyodide` (load script from CDN or npm).
    -   Initialize pyodide instance.
    -   Run python code -> capture `stdout` -> return output.
4.  **Output Console**: A UI component to display logs.

### Phase 5: UI/UX Polynomial
1.  **Landing Page**: A nice button "Create Interview" that generates a UUID and navigates.
2.  **Theme**: Dark mode editor, nice header, copy link button.
3.  **Toast Notifications**: "User joined", "Link copied", etc.

## 3. Detailed Task List (Checklist)

- [ ] **Setup**
    - [ ] Create folder structure
    - [ ] `cd server` && `npm init -y` && `npm install express ws y-websocket yjs`
    - [ ] `cd client` && `npm create vite@latest .`
- [ ] **Backend**
    - [ ] Create `server.js` with WebSocket upgrade handling.
- [ ] **Frontend Core**
    - [ ] Setup Router.
    - [ ] Create `EditorPage` and `LandingPage`.
- [ ] **Editor Implementation**
    - [ ] Integrate Monaco Editor.
    - [ ] Connect Yjs provider.
- [ ] **Execution Engine**
    - [ ] Build JS Web Worker.
    - [ ] Integrate Pyodide.
- [ ] **Polish**
    - [ ] Styling and Aesthetics.
