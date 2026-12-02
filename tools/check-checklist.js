#!/usr/bin/env node
/* Checks the checklist: every item is well formed, and the right items show for the right results.
   Usage: node tools/check-checklist.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.join(__dirname, '..');
const C = JSON.parse(fs.readFileSync(path.join(root, 'data/jamaica.json'), 'utf8'));
const UI = JSON.parse(fs.readFileSync(path.join(root, 'data/ui.json'), 'utf8'));
const el = () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => el()), set: (o, k, v) => ((o[k] = v), true) });
const window = { OD_DATA: { ui: UI, country: C } };
const sandbox = {
  window, document: { querySelector: el, querySelectorAll: () => [], addEventListener() {}, documentElement: {} },
  location: { search: '' }, navigator: { language: 'en' }, localStorage: { getItem: () => null, setItem() {} },
  URLSearchParams, Promise, console, getSelection: () => ({})
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), sandbox);
setTimeout(() => {
  const { match, applyOverrides, checklistFor } = window.OpenDoorEngine;
  const cfg = applyOverrides(C), K = cfg.checklist;
  for (const l of ['en', 'es', 'fr', 'ht']) for (const k of ['checklist', 'checklistHelp', 'checklistCount', 'checklistNote', 'checklistEn']) assert(k in UI[l], `ui ${l}.${k}`);
  for (const i of K.items) {
    assert(i.req.en && i.evidence.en, i.id);
    assert(K.cats[i.cat], `${i.id} category`); assert(K.conf[i.conf], `${i.id} confidence`);
  }
  const ids = (a) => checklistFor(match(a, cfg), cfg).map((i) => i.id);
  const baker = { need: 'rebuild', storm: 'yes', sector: 'agro', size: 'micro', age: 'established', registered: 'yes', collateral: 'none', amount: '2to5' };
  const b = ids(baker);
  assert(b.includes('ck06') && b.includes('ck23') && b.includes('ck01'), 'baker sees M5, CEF and general items');
  assert(b.includes('ck09'), 'agro baker sees ORBIT items');
  const vendor = { need: 'grow', storm: 'no', sector: 'retail', size: 'micro', age: 'established', registered: 'no', collateral: 'none', amount: 'lt1' };
  const v = ids(vendor);
  assert(v.length > 0 && v.every((id) => K.items.find((i) => i.id === id).group.includes('All')), 'unregistered vendor sees only general items');
  const noStorm = ids({ ...baker, storm: 'no', sector: 'retail', need: 'grow', collateral: 'yes' });
  assert(!noStorm.includes('ck06'), 'no M5 items without a storm programme');
  console.log(`Checklist test passed: ${K.items.length} items, baker ${b.length}, vendor ${v.length}`);
}, 50);
