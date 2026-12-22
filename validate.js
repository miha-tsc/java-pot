// Preverjanje: naloži tasks.js + zanke.js in validiraj podatke
const fs = require("fs");
const vm = require("vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("js/tasks.js", "utf8") + "\n" + fs.readFileSync("js/zanke.js", "utf8") + `
;globalThis.__out = { TASKS, SECTIONS, SECTORS, QUIZ: typeof QUIZ !== "undefined" ? QUIZ : null };
`, ctx, { filename: "combined.js" });

const { TASKS, SECTIONS, SECTORS } = ctx.__out;
console.log("TASKS:", TASKS.length, "SECTIONS:", SECTIONS.length, "SECTORS:", SECTORS.length);

// unique ids
const ids = new Set(); const dup = [];
TASKS.forEach(t => { if (ids.has(t.id)) dup.push(t.id); ids.add(t.id); });
console.log("duplicate ids:", dup.length ? dup : "none");

// sections referenced exist
const secIds = new Set(SECTIONS.map(s => s.id));
const badSec = TASKS.filter(t => !secIds.has(t.section));
console.log("tasks with unknown section:", badSec.length ? badSec.map(t => t.id + ":" + t.section) : "none");

// sections without tasks
const usedSec = new Set(TASKS.map(t => t.section));
const emptySec = SECTIONS.filter(s => !usedSec.has(s.id));
console.log("sections without tasks:", emptySec.length ? emptySec.map(s => s.id) : "none");

// sections have sector field
const noSector = SECTIONS.filter(s => !s.sector);
console.log("sections without sector field:", noSector.length ? noSector.map(s => s.id) : "none");

// sectors cover sections
const sectorIds = new Set(SECTORS.map(s => s.id));
const orphanSec = SECTIONS.filter(s => !sectorIds.has(s.sector));
console.log("sections with unknown sector:", orphanSec.length ? orphanSec.map(s => s.id) : "none");

// check regexes vs own solution
let fails = [];
TASKS.forEach(t => {
  if (!t.checks || !t.checks.length) { fails.push("task " + t.id + " NO CHECKS"); return; }
  t.checks.forEach((c, i) => {
    try {
      const re = new RegExp(c.re, c.flags || "");
      if (!re.test(t.solution)) fails.push("task " + t.id + " (" + (t.num !== undefined ? t.num : t.id) + ") check[" + i + "] \"" + c.l + "\" FAILS on own solution; re=" + c.re);
    } catch (e) { fails.push("task " + t.id + " check[" + i + "] BAD REGEX: " + c.re + " -> " + e.message); }
  });
});
console.log("--- check failures:", fails.length);
fails.forEach(f => console.log(f));

// per-section task counts
SECTIONS.forEach(s => {
  const n = TASKS.filter(t => t.section === s.id).length;
  console.log("section", s.id, "(" + s.name + ") sector=" + s.sector, "->", n, "tasks");
});