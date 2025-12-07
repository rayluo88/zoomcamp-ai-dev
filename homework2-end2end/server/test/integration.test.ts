import { describe, test, expect, beforeAll, afterAll } from "bun:test";
import { spawn } from "bun";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";

describe("Collaboration Server Integration", () => {
    let serverProc: any;
    const PORT = 1234;
    const WS_URL = `ws://localhost:${PORT}`;

    beforeAll(async () => {
        // Start the server
        console.log("Starting server...");
        serverProc = spawn(["bun", "run", "index.ts"], {
            cwd: process.cwd(),
            stdout: "inherit",
            stderr: "inherit",
            env: { ...process.env, PORT: String(PORT) },
        });

        // Wait for server to be ready (naive wait)
        await new Promise((resolve) => setTimeout(resolve, 1000));
    });

    afterAll(() => {
        if (serverProc) {
            serverProc.kill();
        }
    });

    test("Two clients can connect and sync data", async () => {
        const roomName = "test-room-" + Date.now();

        // Client A
        const docA = new Y.Doc();
        const providerA = new WebsocketProvider(WS_URL, roomName, docA, { WebSocketPolyfill: WebSocket });

        // Client B
        const docB = new Y.Doc();
        const providerB = new WebsocketProvider(WS_URL, roomName, docB, { WebSocketPolyfill: WebSocket });

        // Wait for connection
        await new Promise<void>((resolve) => {
            if (providerA.wsconnected) resolve();
            else providerA.on('status', (event: any) => {
                if (event.status === 'connected') resolve();
            });
        });

        await new Promise<void>((resolve) => {
            if (providerB.wsconnected) resolve();
            else providerB.on('status', (event: any) => {
                if (event.status === 'connected') resolve();
            });
        });

        // Make changes in A
        const textA = docA.getText("monaco");
        textA.insert(0, "Hello from A");

        // Wait for B to receive changes
        await new Promise((resolve) => setTimeout(resolve, 500));

        const textB = docB.getText("monaco");
        expect(textB.toString()).toBe("Hello from A");

        // Make changes in B
        textB.insert(12, " & B"); // "Hello from A & B"

        // Wait for A to receive changes
        await new Promise((resolve) => setTimeout(resolve, 500));

        expect(textA.toString()).toBe("Hello from A & B");

        // Cleanup
        providerA.destroy();
        providerB.destroy();
    }, 10000); // 10s timeout
});
