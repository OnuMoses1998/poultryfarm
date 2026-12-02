import { defineConfig } from 'vite'
import { resolve } from 'path'
const pages = ['index','welcome','signup','login','reset','farm','flock','attendants','add-attendant','roles','settings','overview','flocks','flock-detail','flock-new','alerts','daily-log','activity','change-password','security','account','edit-profile','role-form']
// Lets /login open login.html in `npm run dev` (Vercel does this in production via cleanUrls)
const cleanUrls = () => ({ name: 'clean-urls', configureServer(s) { s.middlewares.use((req, _res, next) => {
  const u = req.url.split('?')[0].replace(/^\//, ''); if (pages.includes(u)) req.url = '/' + u + '.html'; next() }) } })
export default defineConfig({
  plugins: [cleanUrls()],
  build: { rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, resolve(__dirname, p + '.html')])) } },
})
