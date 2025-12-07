# Coding Interview Application

This repository contains the source code for the Coding Interview Application, featuring a React client and a Bun server for real-time collaboration.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Bun](https://bun.sh/) (latest version)

## Project Structure

- `client/`: Frontend application (React + Vite + TypeScript)
- `server/`: Backend application (Bun + WebSocket + Yjs)

## Getting Started

### Unified Development (Recommended)

To run both client and server concurrently:

1.  **Install all dependencies:**

    ```bash
    npm install
    npm run install:all
    ```

2.  **Start development mode:**

    ```bash
    npm run dev
    ```

    - Client: http://localhost:5173
    - Server: http://localhost:3000 (WebSocket)

### Client (Manual)

The client is built with Vite and React.

1.  **Navigate to the client directory:**

    ```bash
    cd client
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:5173`.

4.  **Build for production:**

    ```bash
    npm run build
    ```

    To preview the production build locally:

    ```bash
    npm run preview
    ```

5.  **Linting:**

    ```bash
    npm run lint
    ```

### Server (Backend)

The server utilizes Bun for high performance and built-in WebSocket support.

1.  **Navigate to the server directory:**

    ```bash
    cd server
    ```

2.  **Install dependencies:**

    ```bash
    bun install
    ```

3.  **Start the server:**

    ```bash
    bun run index.ts
    ```

    For development with hot reloading (auto-restart on file changes):

    ```bash
    bun --hot index.ts
    ```

## Testing

### Client

*Tests are yet to be configured for the client.*

### Server

Run tests using Bun's built-in test runner:

```bash
bun test
```
