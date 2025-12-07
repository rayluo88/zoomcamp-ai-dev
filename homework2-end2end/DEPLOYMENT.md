# Deployment Guide - Render

This guide explains how to deploy the Coding Interview Application to [Render](https://render.com).

## Prerequisites
1.  A GitHub (or GitLab) account.
2.  A [Render](https://render.com) account.
3.  The code pushed to a GitHub repository.

## 1. Deploy the Backend (Server)

1.  Log in to Render and click **New +** -> **Web Service**.
2.  Connect your GitHub repository.
3.  **Basic Configuration**:
    -   **Name**: `zoomcamp-server` (or similar)
    -   **Region**: Closest to you (e.g., Singapore, Ohio).
    -   **Branch**: `main`
    -   **Root Directory**: `server`
    -   **Runtime**: **Bun**
    -   **Build Command**: `bun install`
    -   **Start Command**: `bun run index.ts`
4.  **Plans**: Select "Free".
5.  Click **Create Web Service**.
6.  Wait for the deployment to finish. **Copy the Service URL** (e.g., `https://zoomcamp-server.onrender.com`).

## 2. Deploy the Frontend (Client)

1.  Dashboard -> **New +** -> **Static Site**.
2.  Connect the **same** GitHub repository.
3.  **Basic Configuration**:
    -   **Name**: `zoomcamp-client`
    -   **Root Directory**: `client`
    -   **Build Command**: `npm install && npm run build`
    -   **Publish Directory**: `dist`
4.  **Environment Variables**:
    -   Click "Advanced" -> "Environment Variables".
    -   Key: `VITE_WS_URL`
    -   Value: Your Server URL, but replace `https://` with `wss://` (e.g., `wss://zoomcamp-server.onrender.com`).
5.  Click **Create Static Site**.

## 3. Verification

1.  Visit the **Client URL** provided by Render.
2.  The application should load.
3.  (Once collaboration is enabled) The app will connect to the backend securely using WSS.
