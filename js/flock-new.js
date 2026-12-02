import { api } from './api.js'
import { $, requireAuth, onSubmit, param } from './ui.js'
requireAuth()
let type = 'Layer'; const id = param('id'), f = $('f')
const pick = (t) => { type = t; document.querySelectorAll('#types .chip').forEach((x) => x.classList.toggle('chip-sel', x.dataset.t === t)) }
$('types').addEventListener('click', (e) => { const c = e.target.closest('[data-t]'); if (c) pick(c.dataset.t) })
if (id) {
  $('ttl').textContent = 'Edit Flock'; f.querySelector('button[type=submit]').textContent = 'Save changes'
  api.getFlock(id).then((x) => { pick(x.type); f.hatchDate.value = x.hatchDate || ''; f.breed.value = x.breed || ''; f.birds.value = x.birds; f.housing.value = x.pen || ''; f.notes.value = x.notes || '' })
    .catch(() => location.replace('/flocks'))
} else f.hatchDate.value = new Date().toISOString().slice(0, 10)
onSubmit(f, async (v) => {
  if (!v.breed.trim() || !(+v.birds > 0)) throw new Error('Enter the breed and a valid quantity.')
  const d = { type, breed: v.breed.trim(), birds: +v.birds, housing: v.housing.trim(), hatchDate: v.hatchDate, notes: v.notes.trim() }
  if (id) await api.updateFlock(id, d); else await api.createFlock({ ...d, name: d.breed })
  location.href = id ? '/flock-detail?id=' + encodeURIComponent(id) : '/flocks'
})
