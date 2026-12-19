import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Different for every build. Also published as /version.json so open apps can tell they're out of date.
const buildId = new Date().toISOString()
const versionFile: Plugin = {
  name: 'version-file',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: buildId }) })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), versionFile],
  define: { __BUILD_ID__: JSON.stringify(buildId) },
  server: {
    host: true, // expose on your local network so your phone can connect
    port: 5173,
  },
})
