// API LAYER: the only file to edit when your backend is ready (plus API_URL in config.js).
import { API_URL } from './config.js'
const BASE = (API_URL || '').replace(/\/$/, '')
const TK = 'pb_token'
export const getToken = () => localStorage.getItem(TK)
export const setToken = (t) => (t ? localStorage.setItem(TK, t) : localStorage.removeItem(TK))
async function http(method, path, body) {
  const res = await fetch(BASE + path, { method,
    headers: { 'Content-Type': 'application/json', ...(getToken() && { Authorization: 'Bearer ' + getToken() }) },
    body: body ? JSON.stringify(body) : undefined })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || data.error || 'Request failed (' + res.status + ')')
  return data
}
const real = {
  register: (d) => http('POST', '/auth/register', d),      // -> { token, user }
  login: (d) => http('POST', '/auth/login', d),            // -> { token, user }
  forgotPassword: (d) => http('POST', '/auth/forgot-password', d),
  createFarm: (d) => http('POST', '/farms', d),
  createFlock: (d) => http('POST', '/flocks', d),
  listAttendants: () => http('GET', '/attendants'),        // -> [{id,name,phone,email,role,active,shiftLead}]
  addAttendant: (d) => http('POST', '/attendants', d),
  updateAttendant: (id, d) => http('PATCH', '/attendants/' + id, d),
  removeAttendant: (id) => http('DELETE', '/attendants/' + id),
  listRoles: () => http('GET', '/roles'),                  // -> [{ id, name }]
  addRole: (d) => http('POST', '/roles', d),
  removeRole: (id) => http('DELETE', '/roles/' + id),
  getFarm: () => http('GET', '/farms/me'),                 // -> { name, location, birds }
  updateFarm: (d) => http('PATCH', '/farms/me', d),
  updateProfile: (d) => http('PATCH', '/users/me', d),     // -> user
  changePassword: (d) => http('POST', '/auth/change-password', d),
  listFlocks: () => http('GET', '/flocks'),                // -> [{id,name,type,pen,weeks,birds,loss,output,status}]
  getFlock: (id) => http('GET', '/flocks/' + id),          // + breed, hatchDate, notes, timeline[{label,icon}]
  updateFlock: (id, d) => http('PATCH', '/flocks/' + id, d),
  getOverview: () => http('GET', '/overview'),             // see mock below for the shape
  listAlerts: () => http('GET', '/alerts'),                // -> [{id,level,title,body,time,resolved}]
  resolveAlert: (id) => http('PATCH', '/alerts/' + id, { resolved: true }),
  saveLog: (d) => http('POST', '/daily-logs', d),
  listActivity: () => http('GET', '/activity'),
  updateRole: (id, d) => http('PATCH', '/roles/' + id, d),
  updateSecurity: (d) => http('PATCH', '/users/me/security', d),
}
const db = (k, def) => { try { return JSON.parse(localStorage.getItem('pb_' + k)) ?? def } catch { return def } }
const save = (k, v) => localStorage.setItem('pb_' + k, JSON.stringify(v))
const wait = (v) => new Promise((r) => setTimeout(() => r(v), 250))
const seed = [
  { id: 1, name: 'Iyke Daniels', role: 'Farm attendant', active: true, shiftLead: true },
  { id: 2, name: 'Grace Benji', role: 'Vaccination Attendant', active: true },
  { id: 3, name: 'Barry Donnel', role: 'Medication Attendant', active: false },
  { id: 4, name: 'Smith Paula', role: 'Broiler & Feeder Attendant', active: false }]
const seedRoles = [
  { id: 1, name: 'Farm Attendant', description: 'Handles daily farm activities' },
  { id: 2, name: 'Vaccination Attendant', description: 'Records and manages vaccinations' },
  { id: 3, name: 'Medication Attendant', description: 'Tracks farm medication activities' },
  { id: 4, name: 'Shift Leads', description: 'Supervises attendants and shifts' }]
const tl = [{ label: 'Vaccine Dose', icon: '💉' }, { label: 'Vet Visit', icon: '🩺' }, { label: 'Medication Applied', icon: '💊' }, { label: 'Hatched eggs', icon: '🥚' }]
const seedFlocks = [
  { id: 1, name: 'Layer Batch 01', type: 'Layer', pen: 'Pen House A', weeks: 28, birds: 2180, loss: 6, output: '89.4%', status: 'Active', breed: 'Isa Brown', hatchDate: '2026-05-10', notes: '', timeline: tl },
  { id: 2, name: 'Layer Batch 02', type: 'Layer', pen: 'Pen House B', weeks: 32, birds: 1140, loss: 4, output: '85.2%', status: 'Low Feed', breed: 'Isa Brown', hatchDate: '2026-04-12', notes: '', timeline: tl },
  { id: 3, name: 'Broiler Batch 01', type: 'Broiler', pen: 'Pen House C', weeks: 14, birds: 950, loss: 5, output: '2.45', status: 'Harvest Ready', breed: 'Ross 305', hatchDate: '2026-08-20', notes: '', timeline: tl }]
const seedAlerts = [
  { id: 1, level: 'Critical', title: 'Newcastle Vaccine Due Tomorrow', body: 'Administer Lasota booster via drinking water for broiler batch 02 in Pen C', time: '2 hours ago' },
  { id: 2, level: 'Warning', title: 'Low Layer Mash Stock ( 9 Bags )', body: 'Store 01 has less than 2 days supply left for Pen A and Pen B layers', time: '25 mins ago' },
  { id: 3, level: 'Info', title: 'Afternoon Heat Stress Check', body: 'Pen House C reached 31° C. Refresh cool water and add electrolytes', time: 'Today, 1:15 PM' }]
const seedActivity = [
  { id: 1, who: '🧑🏽', text: 'Vaccine due for flock in house 2', icons: ['💉', '👥'] },
  { id: 2, who: '👩🏾', text: 'Dose confirmed: site entry saved', icons: ['🔔', '📅'] },
  { id: 3, who: '👱‍♀️', text: 'Mortality Log: 2 Birds Recorded', icons: ['💚', '🧾'] },
  { id: 4, who: '🧔🏻', text: 'New Flock Added Via Quick Form', icons: ['➕', '💬'] },
  { id: 5, who: '🧑🏽‍🦱', text: 'Health Score dropped', icons: ['💧', '📍'] }]
const mock = {
  register: async (d) => { const u = { id: Date.now(), name: d.name, contact: d.contact }; save('user', u); return wait({ token: 'mock', user: u }) },
  login: async (d) => wait({ token: 'mock', user: db('user', { name: 'Farmer', contact: d.contact }) }),
  forgotPassword: async () => wait({ message: 'Reset code sent' }),
  createFarm: async (d) => { save('farm', d); return wait(d) },
  createFlock: async (d) => { const f = { id: Date.now(), name: d.name || d.breed || 'New Flock', type: d.type || 'Layer', pen: d.housing || '', weeks: 0, birds: +d.birds || 0, loss: 0, output: '—', status: 'Active', breed: d.breed || '', hatchDate: d.hatchDate || '', notes: d.notes || '', timeline: tl }; save('flocks', [...db('flocks', seedFlocks), f]); return wait(f) },
  listFlocks: async () => wait(db('flocks', seedFlocks)),
  getFlock: async (id) => { const f = db('flocks', seedFlocks).find((x) => String(x.id) === String(id)); if (!f) throw new Error('Flock not found'); return wait(f) },
  updateFlock: async (id, d) => { const l = db('flocks', seedFlocks).map((x) => (String(x.id) === String(id) ? { ...x, ...d, pen: d.housing ?? x.pen, birds: +d.birds || x.birds } : x)); save('flocks', l); return wait(l.find((x) => String(x.id) === String(id))) },
  getOverview: async () => wait({ liveBirds: db('flocks', seedFlocks).reduce((n, f) => n + f.birds, 0), eggYield: 980, feedStock: 42, mortalityRate: '0.35%',
    eggs: { collected: 980, goal: 1200, good: 945, cracked: 25, smallDirty: 10 }, mortality: { birds: 17, limit: 35, livability: '99.65%', dailyAvg: '2.4 / day', cause: 'Heat' } }),
  listAlerts: async () => wait(db('alerts', seedAlerts).filter((a) => !a.resolved)),
  resolveAlert: async (id) => { save('alerts', db('alerts', seedAlerts).map((a) => (a.id === id ? { ...a, resolved: true } : a))); return wait({}) },
  saveLog: async (d) => { save('logs', [...db('logs', []), d]); return wait(d) },
  listActivity: async () => wait(seedActivity),
  updateRole: async (id, d) => { save('roles', db('roles', seedRoles).map((r) => (r.id === id ? { ...r, ...d } : r))); return wait({}) },
  updateSecurity: async (d) => { save('security', d); return wait(d) },
  listAttendants: async () => wait(db('att', seed)),
  addAttendant: async (d) => { const l = [...db('att', seed), { ...d, id: Date.now(), active: true }]; save('att', l); return wait(l.at(-1)) },
  updateAttendant: async (id, d) => { const l = db('att', seed).map((a) => (a.id === id ? { ...a, ...d } : a)); save('att', l); return wait(l.find((a) => a.id === id)) },
  removeAttendant: async (id) => { save('att', db('att', seed).filter((a) => a.id !== id)); return wait({}) },
  listRoles: async () => wait(db('roles', seedRoles)),
  addRole: async (d) => {
    const l = db('roles', seedRoles)
    if (l.some((r) => r.name.toLowerCase() === d.name.toLowerCase())) throw new Error('That role already exists.')
    const r = { id: Date.now(), name: d.name, description: d.description || '' }; save('roles', [...l, r]); return wait(r) },
  removeRole: async (id) => { save('roles', db('roles', seedRoles).filter((r) => r.id !== id)); return wait({}) },
  getFarm: async () => wait(db('farm', { name: '', location: '', birds: 0 })),
  updateFarm: async (d) => { save('farm', { ...db('farm', {}), ...d }); return wait(db('farm', {})) },
  updateProfile: async (d) => { const u = { ...db('user', {}), ...d }; save('user', u); return wait(u) },
  changePassword: async () => wait({ message: 'Password changed' }),
}
export const api = BASE ? real : mock
