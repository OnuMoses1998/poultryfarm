import { api } from './api.js'
import { $, esc, requireAuth, onSubmit } from './ui.js'
requireAuth()
$('date').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
api.getFarm().then((f) => { $('farm').textContent = f.name || 'Your farm' }).catch(() => {})
api.listFlocks().then((l) => { $('flock').innerHTML = l.map((f) => `<option value="${esc(f.id)}">${esc(f.name)}</option>`).join('') || '<option value="">No flocks yet</option>' }).catch(() => {})
// Offline support: logs saved offline are queued on the device and synced when back online
const QK = 'pb_logq', queue = () => { try { return JSON.parse(localStorage.getItem(QK) || '[]') } catch { return [] } }
const banner = () => $('offline').classList.toggle('hidden', navigator.onLine)
const flush = async () => { const l = queue(); if (!l.length || !navigator.onLine) return
  try { for (const d of l) await api.saveLog(d); localStorage.removeItem(QK) } catch { /* retry next time */ } }
addEventListener('online', () => { banner(); flush() }); addEventListener('offline', banner); banner(); flush()
const show = (done) => { $('f').classList.toggle('hidden', done); $('done').classList.toggle('hidden', !done) }
onSubmit($('f'), async (v) => {
  if (!v.flock) throw new Error('Add a flock first.')
  const d = { flockId: v.flock, eggs: +v.eggs || 0, feedKg: +v.feed || 0, mortality: +v.mortality || 0, note: v.note.trim(), date: new Date().toISOString() }
  if (navigator.onLine) { await api.saveLog(d); $('doneMsg').textContent = 'Your daily log has been saved' }
  else { localStorage.setItem(QK, JSON.stringify([...queue(), d])); $('doneMsg').textContent = 'Saved on this device. It will sync when you are back online.' }
  $('f').reset(); show(true)
})
$('again').addEventListener('click', () => show(false))
