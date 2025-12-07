# Stage 1: Build Frontend
FROM oven/bun:1 AS frontend-builder
WORKDIR /app/client

# Copy package files (we assume package-lock.json from npm init exists)
COPY client/package.json client/package-lock.json* client/bun.lockb* ./
RUN bun install

# Copy source and build
COPY client .
RUN bun run build

# Stage 2: Setup Backend
FROM oven/bun:1 AS backend-builder
WORKDIR /app/server

# Copy package files
COPY server/package.json server/bun.lockb* ./
RUN bun install --production

# Stage 3: Final Image
FROM oven/bun:1
WORKDIR /app

# Copy backend dependencies and source
COPY --from=backend-builder /app/server/node_modules ./server/node_modules
COPY server ./server

# Copy built frontend assets to server's public directory
# (server/index.ts is configured to serve static files from ./public)
COPY --from=frontend-builder /app/client/dist ./server/public

WORKDIR /app/server

# Environment variables
ENV PORT=1234
ENV NODE_ENV=production

EXPOSE 1234

CMD ["bun", "run", "index.ts"]
