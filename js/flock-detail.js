import { api } from './api.js'
import { $, esc, requireAuth, param, showError } from './ui.js'
requireAuth()
const id = param('id'); $('edit').href = '/flock-new?id=' + encodeURIComponent(id || '')
api.getFlock(id).then((f) => {
  $('name').textContent = f.name; $('sub').textContent = `${f.type}: ${Number(f.birds).toLocaleString()}`
  $('breed').textContent = f.breed || '—'; $('pen').textContent = f.pen || '—'; $('hatch').textContent = f.hatchDate || '—'; $('status').textContent = f.status || '—'; $('notes').textContent = f.notes || ''
  $('tl').innerHTML = (f.timeline || []).map((t) => `<div><div class="flex h-24 items-center justify-center rounded-xl bg-mint text-4xl">${esc(t.icon)}</div><div class="mt-1 text-center text-xs text-muted">${esc(t.label)}</div></div>`).join('')
    || '<p class="col-span-2 text-center text-sm text-muted">No timeline entries yet</p>'
}).catch((e) => showError($('err'), e.message))
