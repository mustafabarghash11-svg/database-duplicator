import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";

export default defineConfig({
  tanstackStart: {
    server: {
      entry: "server",
    },
    prerender: {
      enabled: true,
      autoSubfolderIndex: true,
      autoStaticPathsDiscovery: true,
      crawlLinks: true,
    },
  },
  vite: {
    plugins: [
      // إجبار Nitro على استخدام Node.js Server بدلاً من Cloudflare
      // حتى يعمل خادم المعاينة أثناء الـ prerender على Vercel
      nitro({
        preset: "node-server",
      }),
    ],
  },
});
