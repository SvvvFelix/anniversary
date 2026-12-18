import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" supaya hasil build bisa ditaruh di folder/subpath hosting mana pun
export default defineConfig({
  base: "./",
  plugins: [react()],
});
