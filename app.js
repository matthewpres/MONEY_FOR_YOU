(function () {
  const a = {};
  const stage = document.getElementById("stage");
  const bar = document.getElementById("bar");
  document.getElementById("asof").textContent = RULES.asOf;

  const steps = [
    { id: "registered", title: "Is your business registered?", help: "Registered with the Companies Office as a sole trader, partnership or company.",
      type: "choice", options: [["yes", "Yes, it is registered"], ["no", "No, not yet"], ["unsure", "I am not sure"]] },
    { id: "owners", title: "How many people own the business?", help: "This tells us the cheapest suitable way to register.",
      type: "choice", showIf: () => a.registered !== "yes", options: [["1", "Just me"], ["2+", "Two or more of us"]] },
    { id: "sector", title: "Which sector are you in?", type: "select", options: RULES.sectors },
    { id: "rada", title: "Are you registered with RADA?", help: "RADA-registered farmers can qualify without incorporating.",
      type: "choice", showIf: () => a.sector === "Agriculture" && a.registered !== "yes", options: [["yes", "Yes"], ["no", "No"]] },
    { id: "tax", title: "Is your business tax compliant?", help: "That means you hold a valid Tax Compliance Certificate (TCC) or Tax Compliance Letter.",
      type: "choice", options: [["yes", "Yes, I have a valid TCC"], ["no", "No"], ["unsure", "I don't know"]] },
    { id: "trn", title: "Do you have a Taxpayer Registration Number (TRN)?", type: "choice", options: [["yes", "Yes"], ["no", "No"]] },
    { id: "hurricane", title: "Was your business affected by Hurricane Melissa?", type: "choice", options: [["yes", "Yes"], ["no", "No"]] },
    { id: "amount", title: "How much funding do you need?", help: "In Jamaican dollars (J$).", type: "number" }
  ];
  const visible = () => steps.filter((s) => !s.showIf || s.showIf());
  let index = 0;

  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    Object.assign(n, props || {});
    kids.flat().forEach((k) => n.append(k));
    return n;
  }
  const money = (n) => RULES.currency + Number(n).toLocaleString("en-US");

  function render() {
    const list = visible();
    if (index >= list.length) return results();
    const s = list[index];
    bar.style.width = (index / list.length) * 100 + "%";
    stage.replaceChildren(el("h2", { textContent: s.title }));
    if (s.help) stage.append(el("p", { className: "help", textContent: s.help }));
    const next = (val) => { a[s.id] = val; index++; render(); };
    if (s.type === "choice") {
      const box = el("div", { className: "choices" });
      s.options.forEach(([v, label]) => {
        const b = el("button", { className: "choice", textContent: label });
        b.onclick = () => next(v);
        box.append(b);
      });
      stage.append(box);
    } else if (s.type === "select") {
      const sel = el("select", {}, s.options.map((o) => el("option", { value: o, textContent: o })));
      sel.value = a[s.id] || s.options[0];
      stage.append(sel, el("div", { className: "row" }, el("button", { className: "primary", textContent: "Continue", onclick: () => next(sel.value) })));
    } else {
      const inp = el("input", { type: "number", min: "1", step: "1000", inputMode: "numeric", placeholder: "For example 2000000" });
      if (a[s.id]) inp.value = a[s.id];
      const err = el("p", { className: "error" });
      const go = () => { const v = Number(inp.value); if (!(v > 0)) { err.textContent = "Enter an amount above zero."; return; } next(v); };
      inp.onkeydown = (e) => { if (e.key === "Enter") go(); };
      stage.append(inp, err, el("div", { className: "row" }, el("button", { className: "primary", textContent: "See my matches", onclick: go })));
      inp.focus();
    }
    if (index > 0) stage.append(el("div", { className: "row" }, el("button", { className: "ghost", textContent: "Back", onclick: () => { index--; render(); } })));
  }

  function fixBlock(id) {
    const f = RULES.fixes[id];
    const box = el("div", { className: "fix" }, el("h4", { textContent: f.title }), el("p", { textContent: f.text }));
    if (id === "registration") {
      const ul = el("ul");
      Engine.registrationOptions(RULES, a).forEach((s) =>
        ul.append(el("li", { textContent: `${s.label}: ${s.cost}. Liability: ${s.liability}. Renewal: ${s.renewal}.` })));
      box.append(ul);
    }
    f.links.forEach((l) => box.append(el("a", { href: l.url, target: "_blank", rel: "noopener", textContent: l.label + " ↗" }), " "));
    return box;
  }

  function results() {
    bar.style.width = "100%";
    const { matches, excluded } = Engine.evaluate(RULES, a);
    stage.replaceChildren(el("h2", { textContent: matches.length ? "Your financing matches" : "No matches for this amount" }),
      el("p", { className: "help", textContent: `For ${money(a.amount)}. A match with steps is a potential match, not a rejection.` }));
    if (!matches.length) stage.append(el("p", { textContent: "Your amount is above the limits of the programmes in this MVP. Ask a participating lender about larger commercial facilities." }));
    matches.forEach((m) => {
      const p = m.programme;
      const card = el("div", { className: "card" },
        el("span", { className: "badge " + m.status, textContent: m.status === "ready" ? "Ready to apply" : "Potential match: steps needed" }),
        el("h3", { textContent: p.name }),
        el("p", { className: "meta", textContent: p.provider + (p.maxAmount ? ` · up to ${money(p.maxAmount)}` : "") }),
        el("p", { textContent: p.how }));
      m.gaps.forEach((g) => card.append(fixBlock(g)));
      card.append(el("a", { href: p.url, target: "_blank", rel: "noopener", textContent: "Programme details ↗" }));
      stage.append(card);
    });
    if (excluded.length) {
      const d = el("details", {}, el("summary", { textContent: "Why other programmes do not appear" }),
        el("ul", {}, excluded.map((e) => el("li", { textContent: `${e.programme.name}: ${e.reason}` }))));
      stage.append(d);
    }
    stage.append(el("div", { className: "row" }, el("button", { className: "ghost", textContent: "Start over", onclick: () => { Object.keys(a).forEach((k) => delete a[k]); index = 0; render(); } })));
  }
  render();
})();
