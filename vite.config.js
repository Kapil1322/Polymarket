import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic', // React 17+ supports automatic runtime
      jsxImportSource: 'react',
    })
  ],
  server: {
    port: 3000,
  },
})
