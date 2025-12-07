# Product Requirements Document (PRD): Online Coding Interview Platform

## 1. Introduction
The goal is to build a web-based platform for online coding interviews. This platform will allow interviewers to create sessions, invite candidates via a link, and collaborate on code in real-time. It will also support safely executing code within the browser.

## 2. Key Features

### 2.1. Session Management
- **Create Session**: Users can generate a unique session ID.
- **Share Link**: A shareable URL (e.g., `.../room/<session-id>`) allows others to join.
- **Real-time Updates**: User presence (who is online) should be visible.

### 2.2. Mathematical Code Editor
- **Collaborative Editing**: Multiple users can edit the same code file simultaneously (Google Docs style).
- **Syntax Highlighting**: specific highlighting for supported languages (JavaScript, Python).
- **Line Numbers & Indentation**: Standard IDE features.

### 2.3. Code Execution
- **Browser-based Execution**: Code is executed on the client side to ensure safety and low cost (no backend execution environment to manage).
- **Supported Languages**:
    - **JavaScript**: Executed via Web Workers to prevent blocking the UI and provide basic sandboxing.
    - **Python**: Executed via Pyodide (WebAssembly) in the browser.
- **Output Console**: Displays standard output (stdout) and errors (stderr).

## 3. Technology Stack

### 3.1. Frontend
- **Framework**: React (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (for modern, premium aesthetics)
- **Editor**: Monaco Editor (VS Code's editor core)
- **Collaboration**: Yjs (CRDT library) + `y-websocket` + `y-monaco` binding. This ensures robust real-time conflict resolution.
- **Runtimes**:
    - Web Workers (JS)
    - Pyodide (Python)

### 3.2. Backend (Signaling Server)
- **Runtime**: Bun
- **Server**: `Bun.serve()` (Native WebSockets)
- **Real-time**: `y-websocket` protocol handling logic adapted for Bun's native `websocket` handler.
- **Deployment**: Localhost for MVP.

## 4. User Flow
1.  **Landing Page**: User clicks "Start Interview" -> Generates UUID -> Redirects to `/room/:roomID`.
2.  **Interview Room**:
    -   User sees a code editor (left/center) and an output panel (right/bottom).
    -   User can copy the current URL to share.
    -   When another user joins, they see the existing code and can edit.
    -   Cursors of other users are visible.
    -   "Run Code" button executes the code in the selected language and shows output.

## 5. Security Considerations
- **Execution Safety**: Since code runs in the user's browser (client-side), the server is safe from malicious code. The "victim" of malicious code is only the user running it, but Web Workers/WASM provide a sandbox that protects the main thread and DOM access to some degree.
- **Data Persistence**: For this MVP, data is ephemeral (in-memory on server for active sessions).

## 6. Future Enhancements (Out of Scope)
- Persistent database for interview history.
- Audio/Video calling integration.
- More languages via server-side execution (Piston API).
