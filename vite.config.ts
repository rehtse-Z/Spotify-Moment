import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { dialkit } from "dialkit/vite"
import { resolve } from "node:path"

// DialKit's plugin only runs on the dev server: it powers the panel's "Save" button,
// which writes tuned values back into src/design/useDesignControls.ts.
export default defineConfig({
  plugins: [react(), dialkit()],
  build: {
    rollupOptions: {
      input: {
        portfolio: resolve(__dirname, "index.html"),
        reflection: resolve(__dirname, "reflection/index.html"),
      },
    },
  },
})
