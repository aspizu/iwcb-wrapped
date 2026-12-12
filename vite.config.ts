export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {tsconfigPaths: true},
})

import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import {defineConfig} from "vite"
