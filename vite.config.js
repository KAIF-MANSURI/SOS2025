import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // base: "/admin/",
  define: {
    "import.meta.env.VITE_REACT_APP_API_KEY":
      '"http://3.72.244.24:3000/"',
  },
})
