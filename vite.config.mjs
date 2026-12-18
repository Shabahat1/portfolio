import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

// Use the public CV's mail link as the default so it needn't be duplicated in code.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const cv = readFileSync('public/syed-shabahat-hussain.pdf', 'latin1')
  const address = cv
    .match(/\/URI\s*\(mailto([^)]*)\)/i)?.[1]
    .replace(/\\([0-7]{3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)))
    .slice(1)
  const contact = env.VITE_CONTACT_EMAIL || address
  if (!contact || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))
    throw Error('Set VITE_CONTACT_EMAIL to your public contact address.')
  return {
    base: '/portfolio/',
    plugins: [react(), tailwindcss()],
    define: { 'import.meta.env.VITE_CONTACT_EMAIL': JSON.stringify(contact) },
  }
})
