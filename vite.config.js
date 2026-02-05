import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: true,
    port: 5173,

    // CHO PHÉP host Tailscale Serve/HTTPS
    allowedHosts: [
      "chien.tail65b324.ts.net",
      ".tail65b324.ts.net"
    ],

    // PROXY API + SOCKET về server chạy trên PC
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8787",
        changeOrigin: true
      },
      "/socket.io": {
        target: "http://127.0.0.1:8787",
        ws: true,
        changeOrigin: true
      }
    }
  }
});
