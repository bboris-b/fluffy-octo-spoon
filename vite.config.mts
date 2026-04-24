import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    resolve: {
        // Object form: Rolldown (Storybook production build) rejects `{ find, replacement }` with non-string values.
        alias: {
            "@": path.resolve(__dirname, "./"),
        },
    },
    build: {
        target: "esnext",
    },
});
