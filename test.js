const assert = require("assert");
const RULES = require("./rules.js");
const { evaluate, registrationOptions } = require("./engine.js");
const base = { registered: "yes", tax: "yes", trn: "yes", hurricane: "no", amount: 2000000, sector: "Services", owners: "1" };
const ids = (r) => r.matches.map((m) => m.programme.id);

// Registered and compliant: ready, M5 hidden, micro tier excluded by amount
let r = evaluate(RULES, base);
assert.deepStrictEqual(ids(r), ["dbj-expanded", "dbj-small"]);
assert(r.matches.every((m) => m.status === "ready"));
assert(r.excluded.some((e) => e.programme.id === "dbj-m5"));

// Hurricane-affected business sees M5
r = evaluate(RULES, { ...base, hurricane: "yes" });
assert(ids(r).includes("dbj-m5"));

// Unregistered and unsure about tax: potential match with steps, never a dead end
r = evaluate(RULES, { ...base, registered: "no", tax: "unsure" });
const small = r.matches.find((m) => m.programme.id === "dbj-small");
assert.deepStrictEqual(small.gaps, ["registration", "tax-check"]);
assert.strictEqual(small.status, "steps");
assert(r.matches.length > 0);

// Farmer with RADA registration
r = evaluate(RULES, { ...base, registered: "no", sector: "Agriculture", rada: "yes" });
assert.deepStrictEqual(r.matches.find((m) => m.programme.id === "dbj-small").gaps, ["rada"]);

// Amount above every limit
r = evaluate(RULES, { ...base, amount: 50000000 });
assert.strictEqual(r.matches.length, 0);

// Registration options: cheapest first, partnership only for 2+ owners
assert.deepStrictEqual(registrationOptions(RULES, { ...base, registered: "no", owners: "1" }).map((s) => s.id), ["sole", "company"]);
assert.deepStrictEqual(registrationOptions(RULES, { ...base, registered: "no", owners: "2+" }).map((s) => s.id), ["partnership", "company"]);
assert.deepStrictEqual(registrationOptions(RULES, base), []);
console.log("All tests passed");
