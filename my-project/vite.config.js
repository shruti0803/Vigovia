import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), 
     tailwindcss(),
  ],
   colors: {
    primary: 'rgb(220,38,38)', // instead of oklch(...)
  },
})
