
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    federation({
      name: "admin",
      filename: "remoteEntry.js",

      exposes: {
        "./App": "./src/App.tsx",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.3.1",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.3.1",
        },
      },

      dts: {
        consumeTypes: false,
      },
    }),
    react(),
    tailwindcss(),
  ],

  server: {
    port: 5175,
    strictPort: true,
  },
});
