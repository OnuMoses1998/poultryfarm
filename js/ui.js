import { getToken } from './api.js'
export const $ = (id) => document.getElementById(id)
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
export const requireAuth = () => { if (!getToken()) location.replace('/login') }
export const showError = (el, msg, ok) => { el.textContent = msg || ''; el.className = 'er' + (ok ? ' er-ok' : '') }
export function passwordToggles() {
  document.querySelectorAll('.show').forEach((s) => s.addEventListener('click', () => {
    const i = $(s.dataset.for); i.type = i.type === 'password' ? 'text' : 'password'; s.textContent = i.type === 'password' ? 'Show' : 'Hide' }))
}
// Runs fn on submit with a loading state; errors are shown in #err
export function onSubmit(form, fn) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const b = form.querySelector('button[type=submit]'), label = b.textContent
    const err = form.querySelector('.er') || $('err'); showError(err, ''); b.disabled = true; b.textContent = 'Please wait…'
    try { await fn(Object.fromEntries(new FormData(form))) } catch (x) { showError(err, x.message) }
    finally { b.disabled = false; b.textContent = label }
  })
}

export const param = (k) => new URLSearchParams(location.search).get(k)
export const me = () => { try { return JSON.parse(localStorage.getItem('pb_me') || '{}') } catch { return {} } }
export const contactParts = (m) => { const c = m.contact || ''; return { email: m.email ?? (c.includes('@') ? c : ''), phone: m.phone ?? (c && !c.includes('@') ? c : '') } }
// Bottom navigation for the three main tabs (Overview, Flocks, Alerts)
export function mountNav(active) {
  const items = [['overview', '/overview', '▦', 'Overview'], ['flocks', '/flocks', '🛡️', 'Flocks'], ['alerts', '/alerts', '🔔', 'Alerts']]
  const main = document.querySelector('main'); main.style.paddingBottom = '96px'
  main.parentElement.insertAdjacentHTML('beforeend', `<nav class="absolute inset-x-3.5 bottom-3 z-10 flex gap-1 rounded-2xl border border-edge bg-card p-1.5 shadow-sm">${items.map(([k, href, ic, label]) =>
    `<a href="${href}" class="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold ${k === active ? 'bg-mint text-brand' : 'text-ink'}"><span class="text-lg leading-none">${ic}</span>${label}</a>`).join('')}</nav>`)
}
