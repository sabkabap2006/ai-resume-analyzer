import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(async () => {
  const { reactRouter } = await import("@react-router/dev/vite");
  const tailwindcss = (await import("@tailwindcss/vite")).default;

  return {
    plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
    optimizeDeps: {
      include: ['@react-router/dev/vite'],
      exclude: ['p-map', 'lightningcss']
    },
    build: {
      commonjsOptions: {
        transformMixedEsModules: true
      },
      target: 'esnext'
    },
    esbuild: {
      target: 'esnext'
    }
  };
});
