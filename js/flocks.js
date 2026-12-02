import { api } from './api.js'
import { $, esc, requireAuth, mountNav, showError } from './ui.js'
requireAuth(); mountNav('flocks')
let all = [], type = 'All'
const badge = (s) => (/low/i.test(s) ? 'bg-orange-500/15 text-orange-600' : /harvest/i.test(s) ? 'bg-brand/15 text-brand' : 'bg-mint text-brand')
const render = () => {
  const q = $('q').value.toLowerCase()
  const rows = all.filter((f) => (type === 'All' || f.type === type) && (f.name + ' ' + (f.pen || '')).toLowerCase().includes(q))
  $('list').innerHTML = rows.map((f) => `<div class="card2 !p-3"><div class="flex items-center justify-between"><h2 class="font-bold">${esc(f.name)}</h2><span class="badge ${badge(f.status)}">${esc(f.status)}</span></div>
    <div class="mt-1 flex gap-6 text-xs text-muted"><span>${esc(f.pen)}</span><span>${f.weeks} Weeks</span></div>
    <div class="mt-2.5 flex gap-2"><div class="tile"><div class="text-xs text-muted">Birds</div><div class="text-sm font-bold">${Number(f.birds).toLocaleString()}</div></div>
    <div class="tile"><div class="text-xs text-muted">7d Loss</div><div class="text-sm font-bold text-red-600">${f.loss} birds</div></div>
    <div class="tile"><div class="text-xs text-muted">Output</div><div class="text-sm font-bold text-brand">${esc(f.output)}</div></div></div>
    <a href="/flock-detail?id=${encodeURIComponent(f.id)}" class="mt-2.5 block border-t border-edge pt-2.5 text-right text-sm font-semibold text-brand">View Details ›</a></div>`).join('')
    || '<p class="text-center text-sm text-muted">No flocks found</p>'
}
$('q').addEventListener('input', render)
$('chips').addEventListener('click', (e) => { const c = e.target.closest('[data-t]'); if (!c) return
  type = c.dataset.t; document.querySelectorAll('#chips .chip').forEach((x) => x.classList.toggle('chip-sel', x === c)); render() })
api.listFlocks().then((l) => { all = l; render() }).catch((e) => showError($('err'), e.message))
