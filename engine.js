// Eligibility engine. Pure functions: no DOM, so it can be tested in Node.
(function (root) {
  function evaluate(rules, a) {
    const matches = [];
    const excluded = [];
    for (const p of rules.programmes) {
      if (p.requires.hurricane && a.hurricane !== "yes") {
        excluded.push({ programme: p, reason: "Only for businesses affected by Hurricane Melissa." });
        continue;
      }
      if (p.maxAmount && a.amount > p.maxAmount) {
        excluded.push({ programme: p, reason: "Your amount is above this programme's limit." });
        continue;
      }
      const gaps = [];
      if (p.requires.registered) {
        const regOk = a.registered === "yes";
        const radaOk = a.sector === "Agriculture" && a.rada === "yes";
        if (radaOk && !regOk) gaps.push("rada");
        else if (!regOk) gaps.push("registration");
      }
      if (p.requires.tax && a.tax !== "yes") gaps.push(a.tax === "unsure" ? "tax-check" : "tax");
      if (p.requires.trn && a.trn !== "yes") gaps.push("trn");
      matches.push({ programme: p, gaps, status: gaps.length ? "steps" : "ready" });
    }
    matches.sort((x, y) => (x.status === y.status ? 0 : x.status === "ready" ? -1 : 1));
    return { matches, excluded };
  }
  function registrationOptions(rules, a) {
    if (a.registered === "yes") return [];
    const all = rules.structures;
    if (a.owners === "1") return all.filter((s) => s.id === "sole" || s.id === "company");
    return all.filter((s) => s.id === "partnership" || s.id === "company");
  }
  const api = { evaluate, registrationOptions };
  if (typeof module !== "undefined") module.exports = api;
  else root.Engine = api;
})(typeof window !== "undefined" ? window : globalThis);
