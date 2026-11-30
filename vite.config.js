import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                inicio: resolve("index.html"),
                login: resolve("login.html"),
                registro: resolve("registro.html"),
                admin: resolve("admin.html")
            }
        }
    }
});