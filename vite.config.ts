import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import fs from 'fs'
import path from 'path' // 1. You might need to run: npm install -D @types/node

type Meta = { title: string; description: string }

/**
 * Writes <page>/index.html for every page in src/seo.json with its own title, description
 * and share tags, so search engines and link previews see them without running the app.
 */
function pageHtml(): Plugin {
  let outDir = 'dist'
  return {
    name: 'page-html',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = path.join(outDir, 'index.html')
      if (!fs.existsSync(index)) return
      const html = fs.readFileSync(index, 'utf8')
      const pages: Record<string, { path: string; ja: Meta }> = JSON.parse(
        fs.readFileSync(path.resolve(__dirname, 'src/seo.json'), 'utf8'),
      )
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      for (const page of Object.values(pages)) {
        if (page.path === '/') continue
        const title = esc(page.ja.title)
        const description = esc(page.ja.description)
        const out = html
          .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)title" content=")[^"]*/g, (_, tag) => tag + title)
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)?description" content=")[^"]*/g, (_, tag) => tag + description)
          .replace(/(<meta property="og:url" content="https?:\/\/[^"/]+)[^"]*/, (_, tag) => tag + page.path + '/')
        const dir = path.join(outDir, page.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), out)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageHtml()],
  resolve: {
    alias: {
      // 2. This matches the logic you just put in your tsconfig
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
