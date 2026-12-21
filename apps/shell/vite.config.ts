
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  plugins: [
    federation({
      name: "shell",

      
remotes: {
  storefront: {
    type: "module",
    name: "storefront",
    entry: "http://localhost:5174/remoteEntry.js",
    entryGlobalName: "storefront",
    shareScope: "default",
  },

  admin: {
    type: "module",
    name: "admin",
    entry: "http://localhost:5175/remoteEntry.js",
    entryGlobalName: "admin",
    shareScope: "default",
  },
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
    port: 5173,
    strictPort: true,
  },
});
