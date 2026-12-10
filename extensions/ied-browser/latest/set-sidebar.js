import { ag as U, cN as T, d as q, ah as E, ai as A, w as z, b as m, y as D, cO as G, c as y, a as v, ak as g, h as M, I as $, am as H, u as f, au as Q, $ as X, ao as J, e as O, ad as S, av as W, B as _, r as B, F as N, i as Y, a8 as Z, aw as ee, a0 as ae, n as te, ax as ne, cP as se, cQ as le, cR as de, az as oe, bX as re, cI as ie, cG as ue, cS as ce, cT as pe, cU as ve, b0 as he, cK as fe, cL as me, cM as be } from "./app-DJXJRqYa.js";
var xe = [["path", {
  d: "m7 20 5-5 5 5",
  key: "13a0gw"
}], ["path", {
  d: "m7 4 5 5 5-5",
  key: "1kwcof"
}]], ye = U("chevrons-down-up", xe), ge = [["path", {
  d: "m7 15 5 5 5-5",
  key: "1hf1tw"
}], ["path", {
  d: "m7 9 5-5 5 5",
  key: "sgt6xg"
}]], we = U("chevrons-up-down", ge), Ie = [["path", {
  d: "m21 21-4.34-4.34",
  key: "14j7rj"
}], ["circle", {
  cx: "11",
  cy: "11",
  r: "8",
  key: "4ej97u"
}]], ke = U("search", Ie);
function $e(s) {
  let r = [], a = /* @__PURE__ */ new Map(), t = [], l = [];
  for (let n = s.length - 1; n >= 0; n--) l.push({
    node: s[n],
    parentId: void 0,
    lowerName: s[n].name.toLowerCase()
  });
  for (; l.length; ) {
    let n = l.pop(), { node: e } = n;
    if (r.push(n), a.set(e.id, n), T(e) && (t.push(e.id), e.children)) for (let o = e.children.length - 1; o >= 0; o--) {
      let i = e.children[o];
      l.push({
        node: i,
        parentId: e.id,
        lowerName: i.name.toLowerCase()
      });
    }
  }
  return {
    items: s,
    nodes: r,
    byId: a,
    expandableIds: t
  };
}
function _e(s, r) {
  let a = s.byId.get(r);
  if (!a) return;
  let t = [];
  for (; a.parentId !== void 0; ) t.push(a.parentId), a = s.byId.get(a.parentId);
  return t.reverse();
}
function F(s) {
  return s.trim().toLowerCase();
}
function Ce(s, r) {
  let a = F(r);
  if (!a) return {
    items: s.items,
    visibleIds: void 0
  };
  let t = /* @__PURE__ */ new Set();
  for (let { node: e, parentId: o, lowerName: i } of s.nodes) if (!(!i.includes(a) || t.has(e.id))) {
    t.add(e.id);
    for (let p = o; p !== void 0 && !t.has(p); p = s.byId.get(p).parentId) t.add(p);
  }
  let l = [], n = /* @__PURE__ */ new Map();
  for (let { node: e, parentId: o } of s.nodes) {
    if (!t.has(e.id)) continue;
    let i = {
      ...e,
      children: void 0,
      hasChildren: void 0
    };
    n.set(e.id, i);
    let p = o === void 0 ? void 0 : n.get(o);
    p ? (p.children ??= []).push(i) : l.push(i);
  }
  return {
    items: l,
    visibleIds: t
  };
}
function Le(s, r) {
  let a = F(r), t = s.toLowerCase(), l = [], n = 0, e = a ? t.indexOf(a) : -1;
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
var Se = { class: "explorer" }, Be = { class: "explorer__controls flex items-center gap-1 bg-base-100" }, Ne = { class: "input input-sm flex-1" }, ze = ["disabled", "aria-label"], De = {
  class: "label empty:hidden",
  role: "status"
}, Me = {
  key: 0,
  class: "explorer__viewport"
}, Oe = { class: "pl-2 truncate" }, Ue = {
  key: 0,
  class: "rounded-sm bg-warning/40 text-inherit"
}, Ve = /* @__PURE__ */ q({
  __name: "explorer",
  props: /* @__PURE__ */ E({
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
  emits: /* @__PURE__ */ E([
    "select",
    "contextmenu",
    "update:expanded"
  ], ["update:term"]),
  setup(s, { emit: r }) {
    let a = s, t = A(s, "term"), l = r, n = D(), e = m(() => $e(a.items)), o = m(() => t.value.trim().length > 0), i = m(() => Ce(e.value, t.value)), p = m(() => o.value ? a.searchLoading ? "Searching..." : i.value.items.length ? "" : "No results" : ""), C = m(() => o.value ? {
      scoped: [],
      all: !0
    } : a.expanded), w = m(() => de(a.expanded, e.value.expandableIds)), c = m(() => se(a.expanded, e.value.expandableIds));
    z(() => a.selected, (d) => {
      d === void 0 || !o.value || !e.value.byId.has(d) || i.value.visibleIds?.has(d) || (t.value = "");
    }), z(t, (d, k) => {
      if (!k.trim() || d.trim()) return;
      let u = a.selected ?? n.value;
      if (u === void 0 || a.expanded.all) return;
      let x = _e(e.value, u);
      x !== void 0 && l("update:expanded", G(a.expanded, x));
    });
    function h() {
      l("update:expanded", {
        scoped: [],
        all: !c.value
      });
    }
    function b(d) {
      l("update:expanded", le(w.value, d));
    }
    function I(d) {
      d.selectable === !1 && T(d) && b(d.id);
    }
    function P(d) {
      n.value = d.id, l("select", d);
    }
    function R(d) {
      o.value || l("update:expanded", d);
    }
    function V() {
      t.value = "";
    }
    return (d, k) => (v(), y("div", Se, [
      g("div", Be, [g("label", Ne, [
        $(f(ke), {
          "aria-hidden": "true",
          size: 14,
          class: "opacity-50"
        }),
        H(g("input", {
          "onUpdate:modelValue": k[0] ||= (u) => t.value = u,
          type: "text",
          class: "grow",
          placeholder: "Search by name",
          "aria-label": "Search by name",
          "data-testid": "explorer-search",
          onKeydown: X(V, ["esc"])
        }, null, 544), [[Q, t.value]]),
        t.value ? (v(), y("button", {
          key: 0,
          type: "button",
          class: "btn btn-ghost btn-circle btn-xs",
          "aria-label": "Clear search",
          onClick: V
        }, [$(f(J), {
          "aria-hidden": "true",
          size: 14
        })])) : M("", !0)
      ]), g("button", {
        type: "button",
        class: "btn btn-ghost btn-square btn-sm",
        disabled: o.value || !e.value.expandableIds.length,
        "aria-label": c.value ? "Collapse all" : "Expand all",
        onClick: h
      }, [c.value ? (v(), O(f(we), {
        key: 0,
        "aria-hidden": "true",
        size: 16
      })) : (v(), O(f(ye), {
        key: 1,
        "aria-hidden": "true",
        size: 16
      }))], 8, ze)]),
      g("p", De, S(p.value), 1),
      !o.value || i.value.items.length ? (v(), y("div", Me, [$(f(ne), {
        items: i.value.items,
        expanded: C.value,
        selected: a.selected ?? n.value,
        "aria-label": a.ariaLabel,
        "row-label": a.rowLabel,
        onSelect: P,
        onRowClick: I,
        onContextmenu: k[1] ||= (u) => l("contextmenu", u),
        "onUpdate:expanded": R
      }, W({
        "node-toggle": _(({ node: u, hasChildren: x, expanded: L }) => [$(f(ee), {
          "aria-hidden": "true",
          size: 16,
          class: te(["explorer__chevron shrink-0", {
            invisible: !x || o.value,
            "explorer__chevron--open": L
          }]),
          onClick: ae((Fe) => b(u.id), ["stop"])
        }, null, 8, ["class", "onClick"])]),
        "node-label": _(({ node: u }) => [B(d.$slots, "node-label", {
          node: u,
          term: t.value
        }, () => [g("span", Oe, [(v(!0), y(N, null, Y(f(Le)(u.name, t.value), (x, L) => (v(), y(N, { key: L }, [x.match ? (v(), y("mark", Ue, S(x.text), 1)) : (v(), y(N, { key: 1 }, [Z(S(x.text), 1)], 64))], 64))), 128))])], !0)]),
        _: 2
      }, [d.$slots["node-prefix"] ? {
        name: "node-prefix",
        fn: _(({ node: u }) => [B(d.$slots, "node-prefix", { node: u }, void 0, !0)]),
        key: "0"
      } : void 0, d.$slots["node-suffix"] ? {
        name: "node-suffix",
        fn: _(({ node: u }) => [B(d.$slots, "node-suffix", { node: u }, void 0, !0)]),
        key: "1"
      } : void 0]), 1032, [
        "items",
        "expanded",
        "selected",
        "aria-label",
        "row-label"
      ])])) : M("", !0)
    ]));
  }
}), Ee = /* @__PURE__ */ oe(Ve, [["__scopeId", "data-v-3296f33f"]]);
const { document: j, isHydrated: je, hydrate: Ke, clear: K } = re(), Te = { class: "h-full overflow-hidden p-2" }, qe = /* @__PURE__ */ q({
  __name: "ied-explorer",
  setup(s) {
    const r = m(() => je.value ? j.value : void 0), { state: a, isLoading: t } = ie({
      document: r,
      fetcher: () => ce(j.value.query),
      initial: [],
      dependsOn: p
    }), l = m(() => ve(a.value)), n = D(), e = D({ scoped: [], all: !1 }), { post: o, subscribe: i } = ue();
    i("ied-browser->selected", ({ payload: c }) => {
      const h = w(a.value, c.id);
      h && (n.value = c.id, e.value = {
        ...e.value,
        scoped: [.../* @__PURE__ */ new Set([...e.value.scoped, ...h])]
      });
    }), z(r, () => {
      n.value = void 0, e.value = { scoped: [], all: !1 };
    });
    function p(c) {
      return t.value || pe({ changes: c.changes, outlineIds: l.value });
    }
    function C(c) {
      n.value = c.id, o({ type: "ied-browser<-select", payload: { id: c.id } });
    }
    function w(c, h) {
      for (const b of c) {
        if (b.id === h)
          return [];
        const I = w(b.children ?? [], h);
        if (I)
          return [b.id, ...I];
      }
    }
    return (c, h) => (v(), y("article", Te, [
      f(a).length ? (v(), O(f(Ee), {
        key: 0,
        items: f(a),
        expanded: e.value,
        selected: n.value,
        "aria-label": "IED outline",
        onSelect: C,
        "onUpdate:expanded": h[0] || (h[0] = (b) => e.value = b)
      }, null, 8, ["items", "expanded", "selected"])) : M("", !0)
    ]));
  }
});
function Re(s, r) {
  const a = document.getElementById(s);
  he(a, { detail: `could not find root element: ${s}` });
  const t = (o) => {
    o ? Ke(r.project.openDocument(o)) : K();
  };
  t(r.activeDocumentId.value);
  const l = r.activeDocumentId.subscribe(t), n = fe(), e = me(qe);
  return e.use(n), e.mount(`#${s}`), () => {
    l(), e.unmount(), be(n), K();
  };
}
export {
  Re as default
};
