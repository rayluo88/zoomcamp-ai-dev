
const { setupWSConnection } = require("./y-utils.js");

const port = process.env.PORT || 1234;

Bun.serve({
    port,
    async fetch(req, server) {
        const url = new URL(req.url);

        // WebSocket Upgrade
        if (url.pathname !== "/health" && !url.pathname.startsWith("/assets")) {
            // Logic: If it's not health check and not a static asset, try upgrade.
            // But we should be careful. Y-websocket usually connects to a specific path or root.
            // Let's assume websocket is strictly for room syncing if the client requests upgrade.
            if (server.upgrade(req, { data: { url: url.pathname } })) {
                return undefined;
            }
        }

        // Static File Serving (for Container/Production)
        // In Docker, we will copy client/dist to server/public
        const filePath = url.pathname === "/" ? "/index.html" : url.pathname;
        const publicDir = "./public";

        let file = Bun.file(publicDir + filePath);
        if (await file.exists()) {
            return new Response(file);
        }

        // SPA Fallback: If file not found, serve index.html
        // (Only if it looks like a page request, not an API/Asset request)
        if (!url.pathname.startsWith("/assets")) {
            file = Bun.file(publicDir + "/index.html");
            if (await file.exists()) {
                return new Response(file);
            }
        }

        return new Response("Not Found", { status: 404 });
    },
    websocket: {
        open(ws: any) {
            // Shim Node.js 'ws' library interface on top of Bun's WebSocket
            ws.listeners = {};

            ws.on = (event: string, listener: Function) => {
                if (!ws.listeners[event]) ws.listeners[event] = [];
                ws.listeners[event].push(listener);
            };

            ws.emit = (event: string, ...args: any[]) => {
                if (ws.listeners[event]) {
                    ws.listeners[event].forEach((l: Function) => l(...args));
                }
            };

            // y-websocket/bin/utils setupWSConnection expects (ws, req)
            // It uses req.url to determine the room name.
            // We pass our mock req object stored in ws.data
            setupWSConnection(ws, ws.data);
        },
        message(ws: any, message) {
            // Adapt Bun message to 'ws' message event
            // Bun message can be string or Buffer (Uint8Array)
            // y-websocket expects binary Yjs updates
            ws.emit('message', message);
        },
        close(ws: any, code, message) {
            ws.emit('close', code, message);
        }
    }
});

console.log(`Listening on port ${port} `);