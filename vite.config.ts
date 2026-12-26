// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app may break with duplicate plugins:
//   - TanStack devtools, tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     Nitro (Cloudflare by default), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection.
// The Nitro target below changes only for Vercel builds.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isVercel = Boolean(process.env.VERCEL);

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
  // Keep the existing Cloudflare default for Lovable/Cloudflare builds.
  // Vercel needs Nitro's Vercel preset and Build Output API bundle.
  nitro: isVercel ? { preset: "vercel" } : true,
});
