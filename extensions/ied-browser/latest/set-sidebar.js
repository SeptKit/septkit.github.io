import { ag as E, cN as q, d as F, ah as V, ai as R, w as M, b as h, y as N, cO as A, c as y, a as m, ak as I, h as z, I as $, am as Q, u as f, au as X, $ as G, ao as J, e as O, ad as S, av as W, B as C, r as B, F as D, i as Y, a8 as Z, aw as ee, a0 as ae, n as te, ax as ne, cP as se, cQ as le, cR as de, az as oe, bX as re, cI as ie, cx as ce, cS as ue, cT as pe, cU as ve, b0 as me, cK as fe, cL as he, cM as be } from "./app-BoLqUyqW.js";
var xe = [["path", {
  d: "m7 20 5-5 5 5",
  key: "13a0gw"
}], ["path", {
  d: "m7 4 5 5 5-5",
  key: "1kwcof"
}]], ye = E("chevrons-down-up", xe), ge = [["path", {
  d: "m7 15 5 5 5-5",
  key: "1hf1tw"
}], ["path", {
  d: "m7 9 5-5 5 5",
  key: "sgt6xg"
}]], we = E("chevrons-up-down", ge), Ie = [["path", {
  d: "m21 21-4.34-4.34",
  key: "14j7rj"
}], ["circle", {
  cx: "11",
  cy: "11",
  r: "8",
  key: "4ej97u"
}]], ke = E("search", Ie);
function $e(s) {
  let i = [], a = /* @__PURE__ */ new Map(), t = [], l = [];
  for (let n = s.length - 1; n >= 0; n--) l.push({
    node: s[n],
    parentId: void 0,
    lowerName: s[n].name.toLowerCase()
  });
  for (; l.length; ) {
    let n = l.pop(), { node: e } = n;
    if (i.push(n), a.set(e.id, n), q(e) && (t.push(e.id), e.children)) for (let d = e.children.length - 1; d >= 0; d--) {
      let c = e.children[d];
      l.push({
        node: c,
        parentId: e.id,
        lowerName: c.name.toLowerCase()
      });
    }
  }
  return {
    items: s,
    nodes: i,
    byId: a,
    expandableIds: t
  };
}
function Ce(s, i) {
  let a = s.byId.get(i);
  if (!a) return;
  let t = [];
  for (; a.parentId !== void 0; ) t.push(a.parentId), a = s.byId.get(a.parentId);
  return t.reverse();
}
function H(s) {
  return s.trim().toLowerCase();
}
function _e(s, i) {
  let a = H(i);
  if (!a) return {
    items: s.items,
    visibleIds: void 0
  };
  let t = /* @__PURE__ */ new Set();
  for (let { node: e, parentId: d, lowerName: c } of s.nodes) if (!(!c.includes(a) || t.has(e.id))) {
    t.add(e.id);
    for (let p = d; p !== void 0 && !t.has(p); p = s.byId.get(p).parentId) t.add(p);
  }
  let l = [], n = /* @__PURE__ */ new Map();
  for (let { node: e, parentId: d } of s.nodes) {
    if (!t.has(e.id)) continue;
    let c = {
      ...e,
      children: void 0,
      hasChildren: void 0
    };
    n.set(e.id, c);
    let p = d === void 0 ? void 0 : n.get(d);
    p ? (p.children ??= []).push(c) : l.push(c);
  }
  return {
    items: l,
    visibleIds: t
  };
}
function Le(s, i) {
  let a = H(i), t = s.toLowerCase(), l = [], n = 0, e = a ? t.indexOf(a) : -1;
  for (; e !== -1; ) e > n && l.push({
    text: s.slice(n, e),
    match: !1
  }), n = e + a.length, l.push({
    text: s.slice(e, n),
    match: !0
  }), e = t.indexOf(a, n);
  return n < s.length && l.push({
    text: s.slice(n),
    match: !1
  }), l;
}
var Ke = { class: "explorer" }, Se = { class: "explorer__controls flex items-center gap-1 bg-base-100" }, Be = { class: "input input-sm flex-1" }, De = ["disabled", "aria-label"], Me = {
  class: "label empty:hidden",
  role: "status"
}, Ne = {
  key: 0,
  class: "explorer__viewport"
}, ze = { class: "pl-2 truncate" }, Oe = {
  key: 0,
  class: "rounded-sm bg-warning/40 text-inherit"
}, Ee = /* @__PURE__ */ F({
  __name: "explorer",
  props: /* @__PURE__ */ V({
    items: {},
    expanded: { default: () => ({
      scoped: [],
      all: !1
    }) },
    ariaLabel: { default: "SCL Tree" },
    selected: {},
    rowLabel: {},
    searchLoading: {
      type: Boolean,
      default: !1
    }
  }, {
    term: { default: "" },
    termModifiers: {}
  }),
  emits: /* @__PURE__ */ V([
    "select",
    "contextmenu",
    "update:expanded"
  ], ["update:term"]),
  setup(s, { emit: i }) {
    let a = s, t = R(s, "term"), l = i, n = N(), e = h(() => $e(a.items)), d = h(() => t.value.trim().length > 0), c = h(() => _e(e.value, t.value)), p = h(() => d.value ? a.searchLoading ? "Searching..." : c.value.items.length ? "" : "No results" : ""), _ = h(() => d.value ? {
      scoped: [],
      all: !0
    } : a.expanded), L = h(() => de(a.expanded, e.value.expandableIds)), w = h(() => se(a.expanded, e.value.expandableIds));
    M(() => a.selected, (r) => {
      r === void 0 || !d.value || !e.value.byId.has(r) || c.value.visibleIds?.has(r) || (t.value = "");
    }), M(t, (r, k) => {
      if (!k.trim() || r.trim()) return;
      let u = a.selected ?? n.value;
      if (u === void 0 || a.expanded.all) return;
      let x = Ce(e.value, u);
      x !== void 0 && l("update:expanded", A(a.expanded, x));
    });
    function o() {
      l("update:expanded", {
        scoped: [],
        all: !w.value
      });
    }
    function v(r) {
      l("update:expanded", le(L.value, r));
    }
    function b(r) {
      r.selectable === !1 && q(r) && v(r.id);
    }
    function g(r) {
      n.value = r.id, l("select", r);
    }
    function P(r) {
      d.value || l("update:expanded", r);
    }
    function U() {
      t.value = "";
    }
    return (r, k) => (m(), y("div", Ke, [
      I("div", Se, [I("label", Be, [
        $(f(ke), {
          "aria-hidden": "true",
          size: 14,
          class: "opacity-50"
        }),
        Q(I("input", {
          "onUpdate:modelValue": k[0] ||= (u) => t.value = u,
          type: "text",
          class: "grow",
          placeholder: "Search by name",
          "aria-label": "Search by name",
          "data-testid": "explorer-search",
          onKeydown: G(U, ["esc"])
        }, null, 544), [[X, t.value]]),
        t.value ? (m(), y("button", {
          key: 0,
          type: "button",
          class: "btn btn-ghost btn-circle btn-xs",
          "aria-label": "Clear search",
          onClick: U
        }, [$(f(J), {
          "aria-hidden": "true",
          size: 14
        })])) : z("", !0)
      ]), I("button", {
        type: "button",
        class: "btn btn-ghost btn-square btn-sm",
        disabled: d.value || !e.value.expandableIds.length,
        "aria-label": w.value ? "Collapse all" : "Expand all",
        onClick: o
      }, [w.value ? (m(), O(f(we), {
        key: 0,
        "aria-hidden": "true",
        size: 16
      })) : (m(), O(f(ye), {
        key: 1,
        "aria-hidden": "true",
        size: 16
      }))], 8, De)]),
      I("p", Me, S(p.value), 1),
      !d.value || c.value.items.length ? (m(), y("div", Ne, [$(f(ne), {
        items: c.value.items,
        expanded: _.value,
        selected: a.selected ?? n.value,
        "aria-label": a.ariaLabel,
        "row-label": a.rowLabel,
        onSelect: g,
        onRowClick: b,
        onContextmenu: k[1] ||= (u) => l("contextmenu", u),
        "onUpdate:expanded": P
      }, W({
        "node-toggle": C(({ node: u, hasChildren: x, expanded: K }) => [$(f(ee), {
          "aria-hidden": "true",
          size: 16,
          class: te(["explorer__chevron shrink-0", {
            invisible: !x || d.value,
            "explorer__chevron--open": K
          }]),
          onClick: ae((qe) => v(u.id), ["stop"])
        }, null, 8, ["class", "onClick"])]),
        "node-label": C(({ node: u }) => [B(r.$slots, "node-label", {
          node: u,
          term: t.value
        }, () => [I("span", ze, [(m(!0), y(D, null, Y(f(Le)(u.name, t.value), (x, K) => (m(), y(D, { key: K }, [x.match ? (m(), y("mark", Oe, S(x.text), 1)) : (m(), y(D, { key: 1 }, [Z(S(x.text), 1)], 64))], 64))), 128))])], !0)]),
        _: 2
      }, [r.$slots["node-prefix"] ? {
        name: "node-prefix",
        fn: C(({ node: u }) => [B(r.$slots, "node-prefix", { node: u }, void 0, !0)]),
        key: "0"
      } : void 0, r.$slots["node-suffix"] ? {
        name: "node-suffix",
        fn: C(({ node: u }) => [B(r.$slots, "node-suffix", { node: u }, void 0, !0)]),
        key: "1"
      } : void 0]), 1032, [
        "items",
        "expanded",
        "selected",
        "aria-label",
        "row-label"
      ])])) : z("", !0)
    ]));
  }
}), Ue = /* @__PURE__ */ oe(Ee, [["__scopeId", "data-v-3296f33f"]]);
const { document: T, isHydrated: Ve, hydrate: Te, clear: j } = re(), je = /* @__PURE__ */ F({
  __name: "ied-explorer",
  setup(s) {
    const i = h(() => Ve.value ? T.value : void 0), { state: a, isLoading: t } = ie({
      document: i,
      fetcher: () => ue(T.value.query),
      initial: [],
      dependsOn: p
    }), l = h(() => ve(a.value)), n = N(), e = N({ scoped: [], all: !1 }), { post: d, subscribe: c } = ce();
    c("ied-browser->selected", ({ payload: o }) => {
      const v = w(a.value, o.id);
      v && (n.value = o.id, e.value = {
        ...e.value,
        scoped: [.../* @__PURE__ */ new Set([...e.value.scoped, ...v])]
      });
    }), M(i, () => {
      n.value = void 0, e.value = { scoped: [], all: !1 };
    });
    function p(o) {
      return t.value || pe({ changes: o.changes, outlineIds: l.value });
    }
    function _(o) {
      if (!(/mac/i.test(navigator.platform) ? o.metaKey && !o.ctrlKey : o.ctrlKey && !o.metaKey) || o.altKey || o.shiftKey || o.key.toLowerCase() !== "v") return;
      const g = o.target;
      g instanceof HTMLElement && g.closest("input, textarea, select, [contenteditable]") || (o.preventDefault(), d({ type: "ied-browser<-paste", payload: {} }));
    }
    function L(o) {
      n.value = o.id, d({ type: "ied-browser<-select", payload: { id: o.id } });
    }
    function w(o, v) {
      for (const b of o) {
        if (b.id === v)
          return [];
        const g = w(b.children ?? [], v);
        if (g)
          return [b.id, ...g];
      }
    }
    return (o, v) => (m(), y("article", {
      class: "h-full overflow-hidden p-2",
      onKeydown: _
    }, [
      f(a).length ? (m(), O(f(Ue), {
        key: 0,
        items: f(a),
        expanded: e.value,
        selected: n.value,
        "aria-label": "IED outline",
        onSelect: L,
        "onUpdate:expanded": v[0] || (v[0] = (b) => e.value = b)
      }, null, 8, ["items", "expanded", "selected"])) : z("", !0)
    ], 32));
  }
});
function He(s, i) {
  const a = document.getElementById(s);
  me(a, { detail: `could not find root element: ${s}` });
  const t = (d) => {
    d ? Te(i.project.openDocument(d)) : j();
  };
  t(i.activeDocumentId.value);
  const l = i.activeDocumentId.subscribe(t), n = fe(), e = he(je);
  return e.use(n), e.mount(`#${s}`), () => {
    l(), e.unmount(), be(n), j();
  };
}
export {
  He as default
};
