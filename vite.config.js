import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
  rolldownOptions: {
    output: {
      codeSplitting: {
        groups: [
          {
            name: 'three-vendor',
            test: /node_modules[\\/](three|@react-three)[\\/]/,
            priority: 20,
          },
          {
            name: 'motion-vendor',
            test: /node_modules[\\/]framer-motion[\\/]/,
            priority: 15,
          },
          {
            name: 'vendor',
            test: /node_modules[\\/]/,
            priority: 5,
          },
        ],
      },
    },
  },
},

})
