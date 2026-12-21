import { $ as e, $t as t, A as n, At as r, B as i, C as a, D as o, Dt as s, E as c, F as l, G as u, H as d, I as f, K as p, M as m, N as h, O as g, P as _, Q as v, R as y, Rt as b, S as x, T as S, U as C, W as ee, X as w, Z as te, _ as ne, a as re, at as ie, b as ae, c as T, ct as E, d as D, et as O, g as k, gt as oe, h as A, it as se, j as ce, k as le, l as ue, lt as de, m as fe, n as pe, nt as j, o as me, ot as M, p as he, q as ge, rt as _e, s as ve, st as N, tt as ye, u as be, v as xe, w as Se, x as Ce, y as we } from "./main-Mc7j6D_Y.js";
//#region src/nsd/icons/close-icon.vue
var Te = {}, Ee = {
	viewBox: "0 0 64 64",
	"aria-hidden": "true",
	focusable: "false"
};
function De(e, t) {
	return b(), r("svg", Ee, [...t[0] ||= [s("path", {
		fill: "currentColor",
		d: "M 16 14 C 15.488 14 14.976938 14.194937 14.585938 14.585938 C 13.804937 15.366937 13.804937 16.633063 14.585938 17.414062 L 29.171875 32 L 14.585938 46.585938 C 13.804938 47.366938 13.804937 48.633063 14.585938 49.414062 C 14.976937 49.805062 15.488 50 16 50 C 16.512 50 17.023062 49.805062 17.414062 49.414062 L 32 34.828125 L 46.585938 49.414062 C 47.366938 50.195063 48.633063 50.195062 49.414062 49.414062 C 50.195063 48.633062 50.195062 47.366937 49.414062 46.585938 L 34.828125 32 L 49.414062 17.414062 C 50.195063 16.633063 50.195062 15.366938 49.414062 14.585938 C 48.633062 13.804938 47.366937 13.804938 46.585938 14.585938 L 32 29.171875 L 17.414062 14.585938 C 17.023062 14.194938 16.512 14 16 14 z"
	}, null, -1)]]);
}
var Oe = /* @__PURE__ */ oe(Te, [["render", De]]), ke = {}, Ae = {
	viewBox: "0 -960 960 960",
	"aria-hidden": "true",
	focusable: "false"
};
function je(e, t) {
	return b(), r("svg", Ae, [...t[0] ||= [s("path", {
		fill: "currentColor",
		d: "M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
	}, null, -1)]]);
}
var Me = /* @__PURE__ */ oe(ke, [["render", je]]);
//#endregion
//#region node_modules/.pnpm/@dialecte+core@0.24.0/node_modules/@dialecte/core/dist/qname-definition-WRcS7AVQ.js
function Ne(e) {
	let { dialecteConfig: t, record: n } = e, r = O({
		dialecteConfig: t,
		record: n
	});
	if (r !== void 0 && r.namespace.uri === n.namespace?.uri) return r;
}
function Pe(e) {
	let { definition: t, attribute: n } = e, r = t.attributes.details[n.name];
	if (r !== void 0 && r.namespace?.uri === n.namespace?.uri) return r.type;
}
function Fe(e) {
	let { dialecteConfig: t, record: n, lexicalOnly: r } = e;
	if (!p({
		dialecteConfig: t,
		tagName: n.tagName
	})) return n;
	let i = Ne({
		dialecteConfig: t,
		record: n
	});
	if (i === void 0) return n;
	let a = e.namespaceOf(), o = i.textContent?.type, s = o !== void 0 && n.value !== "" ? ae({
		dialecteConfig: t,
		type: o,
		value: n.value,
		namespaceOf: a,
		lexicalOnly: r
	}) : n.value, c = n.attributes.map((e) => {
		let n = Pe({
			definition: i,
			attribute: e
		});
		if (n === void 0 || typeof e.value != "string") return e;
		let o = ae({
			dialecteConfig: t,
			type: n,
			value: e.value,
			namespaceOf: a,
			lexicalOnly: r
		});
		return o === e.value ? e : {
			...e,
			value: o
		};
	});
	return {
		...n,
		attributes: c,
		value: s
	};
}
function Ie(e) {
	let { dialecteConfig: t, record: n, authored: r } = e;
	if (!p({
		dialecteConfig: t,
		tagName: n.tagName
	})) return;
	let i = Ne({
		dialecteConfig: t,
		record: n
	});
	if (i === void 0) return;
	let a = i.textContent?.type;
	a !== void 0 && (r?.text ?? !0) && he({
		dialecteConfig: t,
		type: a,
		value: n.value,
		what: "text",
		tagName: n.tagName
	});
	for (let e of n.attributes) {
		if (r !== void 0 && !r.attributes.has(e.name)) continue;
		let a = Pe({
			definition: i,
			attribute: e
		});
		a !== void 0 && typeof e.value == "string" && he({
			dialecteConfig: t,
			type: a,
			value: e.value,
			what: `value of '${e.name}'`,
			tagName: n.tagName
		});
	}
}
function P(e, t) {
	return e.tagName === t;
}
function Le(e, t) {
	return e.tagName === t;
}
function Re(e, t) {
	return t.elements.includes(e);
}
function ze(e) {
	let { left: t, right: n } = e;
	return t.tagName === n.tagName && t.namespace.uri === n.namespace.uri;
}
function F(e) {
	let { attribute: t, tagName: n } = e, { name: r, namespace: i } = t;
	(r === "xmlns" || r.startsWith("xmlns:") || typeof i == "object" && (i?.uri === "http://www.w3.org/2000/xmlns/" || i?.prefix === "xmlns")) && d("NAMESPACE_DECLARATION_NOT_ALLOWED", {
		detail: `Attribute '${r}' on '${n}' is a namespace declaration - remove it; give a name its namespace in full: { name, namespace: { prefix, uri } }.`,
		ref: { tagName: n }
	});
}
function Be(e) {
	let { dialecteConfig: t, attribute: n, tagName: r, authored: i } = e;
	F({
		attribute: n,
		tagName: r
	}), i && Ve({
		attribute: n,
		tagName: r
	});
	let a = He({
		dialecteConfig: t,
		attribute: n,
		tagName: r
	});
	return a && a.prefix ? {
		name: `${a.prefix}:${u(n.name)}`,
		namespace: a
	} : {
		name: n.name,
		namespace: a
	};
}
function Ve(e) {
	let { attribute: t, tagName: n } = e, { name: r, namespace: i } = t;
	r.includes(":") && (typeof i != "object" || i?.prefix !== r.slice(0, r.indexOf(":"))) && d("PREFIXED_ATTRIBUTE_NAME", {
		detail: `Attribute '${r}' on '${n}' is prefixed — pass a local name plus its namespace instead: { name: '${u(r)}', namespace }.`,
		ref: { tagName: n }
	});
}
function He(e) {
	let { dialecteConfig: t, attribute: n, tagName: r } = e, i;
	typeof n.namespace == "string" ? (i = ue(t, n.namespace), i || d("UNKNOWN_NAMESPACE_PREFIX", {
		detail: `Unknown namespace '${n.namespace}' on attribute '${n.name}' — use a registered namespace key or pass a full { name, namespace: { prefix, uri } }.`,
		ref: { tagName: r }
	})) : i = n.namespace;
	let a = n.name.indexOf(":");
	if (!i && a !== -1) {
		let e = n.name.slice(0, a);
		i = me(e) ?? Se(t, e), i || d("UNKNOWN_NAMESPACE_PREFIX", {
			detail: `Unknown namespace prefix '${e}' on attribute '${n.name}' — pass it explicitly as { name, namespace: { prefix, uri } }.`,
			ref: { tagName: r }
		});
	}
	return i && i.prefix ? Ue({
		dialecteConfig: t,
		uri: i.uri
	}) ?? i : i;
}
function Ue(e) {
	let { dialecteConfig: t, uri: n } = e;
	return Object.values(t.namespaces).find((e) => e.uri === n && e.prefix !== "");
}
function We(e) {
	return {
		id: e.id,
		tagName: e.tagName,
		namespace: e.namespace,
		attributes: e.attributes,
		value: e.value,
		parent: e.parent,
		children: e.children
	};
}
function Ge(e) {
	return e;
}
function Ke(e) {
	let { record: t, status: n } = e, r = n ?? ("status" in t ? t.status : "unchanged");
	return {
		...We(t),
		status: r
	};
}
function qe(e) {
	let { record: t, status: n, tree: r } = e, i = r ?? ("tree" in t ? t.tree : []);
	return {
		...Ke({
			record: t,
			status: n
		}),
		tree: i
	};
}
function Je(e) {
	let { dialecteConfig: t, tagName: n, attributes: r, stored: i = [] } = e;
	return (Array.isArray(r) ? r : Object.entries(r).map(([e, r]) => ({
		name: e,
		value: r,
		namespace: Ye({
			dialecteConfig: t,
			tagName: n,
			name: e
		}) ?? i.find((t) => t.name === e)?.namespace
	}))).map((e) => Xe({
		attribute: e,
		dialecteConfig: t,
		tagName: n
	}));
}
function Ye(e) {
	let { dialecteConfig: t, tagName: n, name: r } = e, i = t.definition[n];
	if (i === void 0) return;
	let a = Object.values(i.declarations ?? {}), o = [i, ...a].flatMap((e) => e.variants ?? []), s = [
		i,
		...a,
		...o.flatMap((e) => t.types[e] ?? [])
	];
	for (let e of s) {
		let t = e.attributes.details[r]?.namespace;
		if (t) return t;
	}
}
function Xe(e) {
	let { attribute: t, dialecteConfig: n, tagName: r } = e, { name: i, namespace: a } = Be({
		dialecteConfig: n,
		attribute: t,
		tagName: r,
		authored: !1
	});
	return {
		...t,
		name: i,
		namespace: a
	};
}
function I(e) {
	return N(e, { detail: "The record or ref is undefined" }), {
		id: e.id,
		tagName: e.tagName
	};
}
function L(e) {
	let { dialecteConfig: t, hooks: n, parentRecord: r, record: i } = e, { id: a, tagName: s, attributes: c, namespace: l, value: u } = i, d = a ?? crypto.randomUUID(), f = Ze({
		dialecteConfig: t,
		attributes: c ? Je({
			tagName: s,
			attributes: c,
			dialecteConfig: t
		}) : []
	}), p = {
		id: d,
		tagName: s,
		attributes: f,
		namespace: l ?? {
			prefix: "prefixNeededForNotSupportedNamespace",
			uri: "uriNeededForNotSupportedNamespace"
		},
		value: u ?? "",
		parent: i.parent ?? null,
		children: i.children ?? []
	};
	if (!t.elements.includes(s) || l !== void 0 && !k({
		dialecteConfig: t,
		tagName: s,
		namespaceUri: l.uri
	})) return p;
	let m = O({
		dialecteConfig: t,
		record: {
			...p,
			namespace: l
		},
		parentRecord: r
	}), h = m?.attributes.sequence ?? [], g = re({
		wildcard: m?.attributes.any,
		namespaceUri: ""
	}), _ = f.filter((e) => {
		let t = h.includes(e.name), n = "namespace" in e && e.namespace != null;
		if (!t && !n && !g) return !1;
		if (!t) return !0;
		if (e.value === void 0 || e.value === null) return !1;
		if (e.value !== "") return !0;
		let r = m?.attributes.details[e.name];
		return r?.default !== void 0 || r?.fixed !== void 0;
	}), v = t.namespaces.default.uri, y = _.map((e) => {
		if ("namespace" in e && e.namespace?.uri === v && !e.namespace.prefix) {
			let { namespace: t, ...n } = e;
			return n;
		}
		return e;
	}), b = {
		...p,
		namespace: w({
			dialecteConfig: t,
			tagName: s,
			namespace: l,
			definition: m
		}) ?? p.namespace,
		attributes: D(y, h)
	};
	if (b = Fe({
		dialecteConfig: t,
		record: b,
		namespaceOf: function() {
			return e.namespaceOf ?? o({ dialecteConfig: t });
		},
		lexicalOnly: e.namespaceOf !== void 0
	}), n?.afterStandardizedRecord) {
		b = n.afterStandardizedRecord({ record: b });
		for (let e of b.attributes) F({
			attribute: e,
			tagName: s
		});
		b = Fe({
			dialecteConfig: t,
			record: {
				...b,
				attributes: D(Ze({
					dialecteConfig: t,
					attributes: b.attributes
				}), h)
			},
			namespaceOf: function() {
				return o({ dialecteConfig: t });
			},
			lexicalOnly: !1
		});
	}
	return b;
}
function Ze(e) {
	let { dialecteConfig: t, attributes: n } = e;
	return fe({
		dialecteConfig: t,
		attributes: n,
		namespaceOf: o({ dialecteConfig: t })
	});
}
function Qe(e) {
	let { dialecteConfig: t, record: r, attributes: i } = e;
	for (let e of i) {
		let i = n({
			dialecteConfig: t,
			record: r,
			attributeName: e.name
		});
		i.fixed !== void 0 && e.value !== i.fixed && d("FIXED_VALUE_VIOLATION", {
			detail: `Attribute '${e.name}' on '${r.tagName}' is fixed to '${i.fixed}' but was set to '${String(e.value)}'.`,
			ref: { tagName: r.tagName }
		});
	}
}
function $e(t) {
	let { dialecteConfig: n, record: r } = t, i = r.attributes.find(e);
	if (i === void 0) {
		O({
			dialecteConfig: n,
			record: r
		})?.abstractType && d("XSI_TYPE_REQUIRED", {
			detail: `'${r.tagName}' is declared with an abstract type: name one of its variants with xsi:type (${ce({
				dialecteConfig: n,
				record: r
			}).join(", ")}).`,
			ref: { tagName: r.tagName }
		});
		return;
	}
	if (O({
		dialecteConfig: n,
		record: r
	}) === void 0) return;
	let a = c({
		dialecteConfig: n,
		record: r
	});
	if (a !== void 0 && _({
		dialecteConfig: n,
		record: r,
		typeName: a.clark
	})) return;
	let o = ce({
		dialecteConfig: n,
		record: r
	});
	d("XSI_TYPE_NOT_ADMITTED", {
		detail: `'${r.tagName}' may not name the type '${String(i.value)}' with xsi:type; it admits ${o.join(", ") || "none"}.`,
		ref: { tagName: r.tagName },
		meta: {
			value: i.value,
			admitted: o
		}
	});
}
function et(e) {
	let { dialecteConfig: t, merged: n, record: r } = e, i = new Set(r.attributes.map((e) => e.name)), a = n.filter((e) => e.value !== "" && !i.has(e.name)).map((e) => e.name), o = O({
		dialecteConfig: t,
		record: r
	});
	if (o === void 0) return;
	let s = new Set(o.children.sequence), c = o.children.any ? [] : [...new Set(r.children.map((e) => e.tagName))].filter((e) => !s.has(e));
	(a.length !== 0 || c.length !== 0) && d("XSI_TYPE_CHANGE_LEAVES_CONTENT", {
		detail: `'${r.tagName}' now names a type that does not admit ` + [a.length > 0 ? `the attributes ${a.join(", ")} (clear them in the same update)` : "", c.length > 0 ? `the children ${c.join(", ")} (delete them first)` : ""].filter(Boolean).join(" nor ") + ".",
		ref: { tagName: r.tagName },
		meta: {
			attributes: a,
			children: c
		}
	});
}
function tt(e, t, n, r) {
	if (!e || !t) return;
	let i = Object.keys(t).filter((t) => t in e);
	N(i.length === 0, {
		key: "EXTENSION_METHOD_COLLISION",
		detail: `Module "${n}" has conflicting ${r} method(s): ${i.map((e) => `"${e}"`).join(", ")}`
	});
}
function nt(e) {
	let t = {}, n = {}, r = [...Object.entries(e.base ?? {}), ...Object.entries(e.custom ?? {})];
	for (let [e, i] of r) i.query && (tt(t[e], i.query, e, "query"), t[e] = {
		...t[e],
		...i.query
	}), i.transaction && (tt(n[e], i.transaction, e, "transaction"), n[e] = {
		...n[e],
		...i.transaction
	});
	return {
		query: t,
		transaction: n
	};
}
function rt(e, t) {
	let n = new Set(t), r = {
		...e,
		attributes: e.attributes.filter((e) => !n.has(e.name))
	};
	return "tree" in e ? {
		...r,
		tree: e.tree.map((e) => rt(e, t))
	} : r;
}
function it(e) {
	let { record: t, dialecteConfig: r, name: i, namespace: a, fullObject: o, defaults: s = "optional" } = e, c = at({
		dialecteConfig: r,
		name: i,
		namespace: a
	}), l = t.attributes.find((e) => e.name === c);
	if (l) return o ? l : l.value;
	let u = j({
		dialecteConfig: r,
		record: t,
		attributeName: c,
		defaults: s
	});
	if (!o) return u ?? "";
	if (u === void 0) return;
	let { namespace: d } = n({
		dialecteConfig: r,
		record: t,
		attributeName: c
	});
	return {
		name: c,
		value: u,
		namespace: d
	};
}
function at(e) {
	let { dialecteConfig: t, name: n, namespace: r } = e;
	if (r === void 0) return n;
	let i = se(t, r);
	return i ? `${i}:${n}` : n;
}
function ot(e) {
	return e.fullObject ? ct(e) : st(e);
}
function st(e) {
	let { record: t, dialecteConfig: n, namespace: r, defaults: i = "optional" } = e, a = r === void 0 ? void 0 : se(n, r), o = {};
	for (let e of t.attributes) {
		let t = ut({
			name: e.name,
			namespace: e.namespace,
			targetPrefix: a
		});
		t !== void 0 && (o[t] = e.value ?? "");
	}
	if (i === "none") return o;
	for (let e of lt({
		dialecteConfig: n,
		record: t
	})) {
		let r = ut({
			name: e,
			targetPrefix: a
		});
		if (r === void 0 || r in o) continue;
		let s = j({
			dialecteConfig: n,
			record: t,
			attributeName: e,
			defaults: i
		});
		s !== void 0 && (o[r] = s);
	}
	return o;
}
function ct(e) {
	let { record: t, dialecteConfig: r, defaults: i = "optional" } = e, a = [...t.attributes];
	if (i === "none") return a;
	let o = new Set(a.map((e) => e.name));
	for (let e of lt({
		dialecteConfig: r,
		record: t
	})) {
		if (o.has(e)) continue;
		let s = j({
			dialecteConfig: r,
			record: t,
			attributeName: e,
			defaults: i
		});
		if (s === void 0) continue;
		let { namespace: c } = n({
			dialecteConfig: r,
			record: t,
			attributeName: e
		});
		a.push({
			name: e,
			value: s,
			namespace: c
		});
	}
	return a;
}
function lt(e) {
	let { dialecteConfig: t, record: n } = e;
	return O({
		dialecteConfig: t,
		record: n
	})?.attributes.sequence ?? [];
}
function ut(e) {
	let { name: t, namespace: n, targetPrefix: r } = e, { prefix: i, local: a, isXmlns: o } = dt(t);
	if (!(o || n?.uri === "http://www.w3.org/2000/xmlns/")) return r === void 0 ? t : i === r ? a : void 0;
}
function dt(e) {
	if (e === "xmlns" || e.startsWith("xmlns:")) return {
		prefix: "",
		local: e,
		isXmlns: !0
	};
	let t = e.indexOf(":");
	return t === -1 ? {
		prefix: "",
		local: e,
		isXmlns: !1
	} : {
		prefix: e.slice(0, t),
		local: e.slice(t + 1),
		isXmlns: !1
	};
}
function R(e) {
	return { name: e.name };
}
var ft = /* @__PURE__ */ new WeakMap();
function pt(e) {
	return ht(e.dialecteConfig).family;
}
function mt(e) {
	let { dialecteConfig: t, tagName: n, parentTagName: r } = e;
	if (!Object.hasOwn(t.children, r)) return;
	let i = t.children[r];
	if (i.includes(n)) return n;
	let { family: a, outersByNested: o } = ht(t), s = [...Object.hasOwn(a, n) ? a[n] : [], ...Object.hasOwn(o, n) ? o[n] : []], c = [...new Set(s)].filter((e) => i.includes(e));
	return c.length === 1 ? c[0] : void 0;
}
function ht(e) {
	let t = ft.get(e.definition);
	if (t) return t;
	let n = gt(e);
	return ft.set(e.definition, n), n;
}
function gt(e) {
	let { children: t, parents: n } = e, r = /* @__PURE__ */ new Map();
	for (let n of Object.keys(t)) {
		let t = _t({
			dialecteConfig: e,
			tag: n
		}), i = r.get(t);
		i ? i.push(n) : r.set(t, [n]);
	}
	let i = {}, a = {};
	for (let t of r.values()) for (let r of t) {
		let o = t.filter((t) => t !== r && (n[t] ?? []).includes(r) && (n[t] ?? []).includes(t) && yt({
			subset: vt({
				dialecteConfig: e,
				tag: r
			}),
			of: vt({
				dialecteConfig: e,
				tag: t
			})
		}));
		if (o.length !== 0) {
			i[r] = o;
			for (let e of o) Object.hasOwn(a, e) ? a[e].push(r) : a[e] = [r];
		}
	}
	return {
		family: i,
		outersByNested: a
	};
}
function _t(e) {
	let { dialecteConfig: t, tag: n } = e, r = [...t.children[n]].sort(), i = t.definition[n]?.children?.any !== void 0;
	return JSON.stringify([r, i]);
}
function vt(e) {
	let t = e.dialecteConfig.definition[e.tag]?.attributes;
	return /* @__PURE__ */ new Set([...t?.sequence ?? [], ...Object.keys(t?.details ?? {})]);
}
function yt(e) {
	let { subset: t, of: n } = e;
	return [...t].every((e) => n.has(e));
}
//#endregion
//#region node_modules/.pnpm/@dialecte+core@0.24.0/node_modules/@dialecte/core/dist/rolldown-runtime-CYdcPHCu.js
var bt = Object.create, xt = Object.defineProperty, z = Object.getOwnPropertyDescriptor, St = Object.getOwnPropertyNames, Ct = Object.getPrototypeOf, wt = Object.prototype.hasOwnProperty, Tt = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Et = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = St(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !wt.call(e, s) && s !== n && xt(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = z(t, s)) || r.enumerable
	});
	return e;
}, Dt = (e, t, n) => (n = e == null ? {} : bt(Ct(e)), Et(t || !e || !e.__esModule || !wt.call(e, "default") ? xt(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Ot = Symbol.for("@dialecte/core/storage-kinds/v25");
function B(e) {
	let { project: t, type: n } = e, r = globalThis[Ot]?.get(n);
	return r || d("PROJECT_STORAGE_NOT_REGISTERED", {
		detail: `Project "${t}" asks for storage of type "${n}", but no kind is registered for it in this realm: import the entry that registers it once in the app's entry (a test runner's setup file for a test on it). Imported already? Then a copy of @dialecte/core of another storage version registered it (a package bringing its own core): align the core versions`,
		meta: {
			project: t,
			type: n
		}
	}), r;
}
function kt() {}
function At() {
	let e = 0, t = [];
	return {
		get count() {
			return e;
		},
		start: function() {
			e += 1;
		},
		end: function() {
			if (--e, e > 0) return;
			let n = t;
			t = [];
			for (let e of n) e();
		},
		whenIdle: function() {
			return e === 0 ? Promise.resolve() : new Promise((e) => {
				t.push(e);
			});
		}
	};
}
function jt() {
	let e = /* @__PURE__ */ new Map();
	return {
		markClosing: function({ name: t, until: n }) {
			let r = e.get(t) ?? /* @__PURE__ */ new Set();
			e.set(t, r);
			let i = n.then(Mt, Mt);
			r.add(i), i.then(function() {
				r.delete(i), r.size === 0 && e.get(t) === r && e.delete(t);
			});
		},
		settled: async function({ name: t }) {
			for (let n = e.get(t); n; n = e.get(t)) await Promise.all(n);
		}
	};
}
function Mt() {}
function Nt() {
	let e = /* @__PURE__ */ new Map();
	return {
		markOpen: function({ name: t, connection: n }) {
			let r = e.get(t) ?? /* @__PURE__ */ new Set();
			r.add(n), e.set(t, r);
		},
		markClosed: function({ name: t, connection: n }) {
			let r = e.get(t);
			!r?.delete(n) || r.size > 0 || e.delete(t);
		},
		others: function({ name: t, connection: n }) {
			let r = e.get(t);
			return r ? r.size - (n !== void 0 && r.has(n) ? 1 : 0) : 0;
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@dialecte+core@0.24.0/node_modules/@dialecte/core/dist/project-key-1KfcS_wi.js
var Pt = {
	bigint: "a BigInt",
	function: "a function",
	symbol: "a symbol"
}, Ft = "not well-formed UTF-16 (a lone surrogate)", It = `text that is ${Ft}`, Lt = `a key that is ${Ft}`;
function Rt(e) {
	let { documentId: t } = e;
	d("STORE_DUPLICATE_ID", {
		detail: `Document "${t}" is already registered`,
		meta: { documentId: t }
	});
}
function V(e) {
	let { path: t, reason: n } = e;
	d("DOCUMENT_PATH_INVALID", {
		detail: `The document path ${JSON.stringify(t)} is refused: ${n}`,
		meta: { path: t }
	});
}
function zt(e) {
	let { documentId: t, path: n, takenBy: r } = e;
	d("DOCUMENT_PATH_TAKEN", {
		detail: `Document "${t}" cannot take the path "${n}": document "${r}" holds that place`,
		meta: {
			documentId: t,
			path: n,
			takenBy: r
		}
	});
}
function Bt(e) {
	let { documentId: t, what: n } = e;
	d("DOCUMENT_NOT_REGISTERED", {
		detail: `Cannot write ${n} to document "${t}": it is not registered`,
		meta: { documentId: t }
	});
}
function Vt(e) {
	let { documentId: t, recordId: n } = e;
	d("STORE_RECORD_NOT_FOUND", {
		detail: `Record "${n}" is not in document "${t}": nothing to update`,
		meta: {
			documentId: t,
			recordId: n
		}
	});
}
function H(e) {
	let { documentId: t, held: n, repeated: r, cause: i } = e;
	d("STORE_DUPLICATE_ID", {
		detail: `Document "${t}" refuses ids to create - ${[n.length > 0 ? `already holds: ${Ht(n).join(", ")}` : void 0, r.length > 0 ? `given twice: ${Ht(r).join(", ")}` : void 0].filter((e) => e !== void 0).join("; ")}`,
		meta: {
			documentId: t,
			recordIds: Ht([...n, ...r])
		},
		cause: i
	});
}
function Ht(e) {
	return [...new Set(e)];
}
function Ut(e) {
	let { storeName: t, connections: n } = e;
	d("PROJECT_OPEN_ELSEWHERE", {
		detail: `Project "${t}" cannot be destroyed while another connection has it open: close that one first`,
		meta: {
			project: t,
			...n !== void 0 && { connections: n }
		}
	});
}
function Wt(e) {
	let { storeName: t } = e;
	d("STORE_CLOSED", {
		detail: `Store "${t}" is closed: open it again before using it`,
		meta: { storeName: t }
	});
}
function Gt(e) {
	qt({ walk: function() {
		Jt({
			value: e.value,
			field: "",
			inArray: !1,
			ancestors: []
		});
	} });
}
var Kt = crypto.randomUUID.bind(crypto);
function U() {
	return Kt();
}
function W(e) {
	let { field: t, value: n } = e;
	n ?? d("STORE_VALUE_NOT_JSON", { detail: `The ${t} is missing` }), typeof n != "string" && d("STORE_VALUE_NOT_JSON", { detail: `The ${t} is not text` }), Gt({ value: { [t]: n } });
}
function G(e) {
	return qt({ walk: function() {
		return Yt({
			value: e.value,
			field: "",
			inArray: !1,
			ancestors: []
		});
	} });
}
function qt(e) {
	try {
		return e.walk();
	} catch (e) {
		let t = e instanceof Error ? e : void 0;
		d("STORE_VALUE_NOT_JSON", {
			detail: t?.message ?? String(e),
			cause: t
		});
	}
}
function Jt(e) {
	let t = en(e);
	if (t === "leaf") return;
	let { ancestors: n } = e;
	if (n.push(e.value), t === "array") {
		let t = e.value, { length: r } = t;
		for (let e = 0; e < r; e++) {
			let r = t[e];
			$t({ value: r }) || Jt({
				value: r,
				field: e,
				inArray: !0,
				ancestors: n
			});
		}
	} else {
		let t = e.value;
		for (let r of Object.keys(t)) {
			r.isWellFormed() || rn({
				step: e,
				kind: Lt
			});
			let i = t[r];
			$t({ value: i }) || Jt({
				value: i,
				field: r,
				inArray: !1,
				ancestors: n
			});
		}
	}
	n.pop();
}
function Yt(e) {
	let t = en(e);
	if (t === "leaf") return Qt({ value: e.value });
	let { ancestors: n } = e;
	n.push(e.value);
	let r = t === "array" ? Xt(e) : Zt(e);
	return n.pop(), r;
}
function Xt(e) {
	let { ancestors: t } = e, n = e.value, r = [], { length: i } = n;
	for (let e = 0; e < i; e++) {
		let i = n[e];
		r.push($t({ value: i }) ? Qt({ value: i }) : Yt({
			value: i,
			field: e,
			inArray: !0,
			ancestors: t
		}));
	}
	return r;
}
function Zt(e) {
	let { ancestors: t } = e, n = e.value, r = {};
	for (let i of Object.keys(n)) {
		i.isWellFormed() || rn({
			step: e,
			kind: Lt
		});
		let a = n[i], o = $t({ value: a }) ? Qt({ value: a }) : Yt({
			value: a,
			field: i,
			inArray: !1,
			ancestors: t
		});
		o !== void 0 && (i === "__proto__" ? Object.defineProperty(r, i, {
			value: o,
			writable: !0,
			enumerable: !0,
			configurable: !0
		}) : r[i] = o);
	}
	return r;
}
function Qt(e) {
	return e.value === 0 ? 0 : e.value;
}
function $t(e) {
	let { value: t } = e;
	switch (typeof t) {
		case "string": return t.isWellFormed();
		case "boolean": return !0;
		case "number": return Number.isFinite(t);
		case "object": return t === null;
		default: return !1;
	}
}
function en(e) {
	let { value: t } = e, n = typeof t;
	switch (n) {
		case "string": return t.isWellFormed() ? "leaf" : rn({
			step: e,
			kind: It
		});
		case "boolean": return "leaf";
		case "number": return Number.isFinite(t) ? "leaf" : rn({
			step: e,
			kind: String(t)
		});
		case "undefined": return t === void 0 ? e.inArray ? rn({
			step: e,
			kind: "undefined in an array"
		}) : "leaf" : tn({
			step: e,
			held: t
		});
		case "object": return t === null ? "leaf" : tn({
			step: e,
			held: t
		});
		default: return rn({
			step: e,
			kind: Pt[n]
		});
	}
}
function tn(e) {
	let { step: t, held: n } = e, r = Array.isArray(n), i = Object.getPrototypeOf(n);
	return nn({
		prototype: i,
		name: r ? "Array" : "Object"
	}) || rn({
		step: t,
		kind: `an instance of ${n.constructor?.name || "a class"}`
	}), i === null && JSON.isRawJSON?.(n) && rn({
		step: t,
		kind: "a raw JSON value"
	}), typeof n.toJSON == "function" && rn({
		step: t,
		kind: "a value with toJSON"
	}), t.ancestors.includes(n) && rn({
		step: t,
		kind: "a cycle"
	}), t.ancestors.length >= 512 && rn({
		step: t,
		kind: "a value nested more than 512 levels deep"
	}), r ? "array" : "object";
}
function nn(e) {
	let { prototype: t, name: n } = e;
	if (t === (n === "Array" ? Array.prototype : Object.prototype)) return !0;
	if (t === null) return n === "Object";
	let r = Object.getOwnPropertyDescriptor(t, "constructor")?.value;
	return typeof r == "function" && r.name === n;
}
function rn(e) {
	let t = String(e.step.field);
	throw TypeError(`${e.kind} is not a JSON value${t ? ` (field "${t}")` : ""}`);
}
var an = /* @__PURE__ */ new WeakSet();
function on(e) {
	let { listener: t, value: n, of: r, call: i } = e;
	if (t) try {
		let e = t(n);
		ln(e) && Promise.resolve(e).catch(function(e) {
			cn({
				call: i,
				of: r,
				thrown: e
			});
		});
	} catch (e) {
		cn({
			call: i,
			of: r,
			thrown: e
		});
	}
}
function sn(e) {
	return `the changes of project "${e.name}"`;
}
function cn(e) {
	let { call: t } = e;
	if (t !== void 0) {
		if (an.has(t)) return;
		an.add(t);
	}
	console.error(`[dialecte] a listener of ${e.of} threw; what told it goes on:`, e.thrown);
}
function ln(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
var un = {
	importProgress: "an import's progress",
	importedFile: "an imported file's entry",
	exportProgress: "an export's progress",
	commitProgress: "a commit's progress",
	callProgress: "a call's progress",
	engineChanges: "a project engine's changes"
}, dn = [
	"",
	".",
	".."
], K = "_documents", fn = "_changeLog", q = "_meta", pn = "xel_";
function mn(e) {
	return `${pn}${e}`;
}
var J = "_blobs", hn = "blob_";
function gn(e) {
	return `${hn}${e}`;
}
var _n = {
	primaryKey: "id",
	indexes: ["name", "configKey"],
	compoundIndexes: [],
	arrayIndexes: []
}, vn = {
	primaryKey: "id",
	autoIncrement: !0,
	indexes: ["documentId"],
	compoundIndexes: [["documentId", "sequenceNumber"]],
	arrayIndexes: []
}, yn = {
	primaryKey: "key",
	indexes: [],
	compoundIndexes: [],
	arrayIndexes: []
}, bn = {
	primaryKey: "id",
	indexes: ["documentId"],
	compoundIndexes: [],
	arrayIndexes: []
}, xn = {
	primaryKey: "id",
	indexes: [],
	compoundIndexes: [],
	arrayIndexes: []
};
function Sn(e) {
	let { project: t, dialecteId: n } = e;
	(dn.includes(t) || n !== void 0 && dn.includes(n)) && d("PROJECT_NAME_INVALID", {
		detail: `A project cannot be named ${JSON.stringify(t)}${n === void 0 ? "" : ` in dialecte ${JSON.stringify(n)}`}: neither its name nor its dialecte's id may be empty, \`.\` or \`..\``,
		meta: {
			project: t,
			...n !== void 0 && { dialecteId: n }
		}
	});
}
var Cn = Object.freeze({
	start() {},
	stop() {},
	count() {},
	time(e, t) {
		return t();
	},
	profile(e, t) {
		return t();
	},
	report() {
		return {};
	},
	log() {},
	reset() {},
	snapshot() {
		return {
			timeOrigin: performance.timeOrigin,
			spans: [],
			totals: {}
		};
	},
	merge() {}
}), wn = "dialecte::";
function Tn({ enabled: e, timeline: t = !0 }) {
	if (!e) return Cn;
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = [], o = 0;
	function s(e) {
		t ? performance.measure(wn + e.name, {
			start: e.startTime,
			duration: e.duration
		}) : a.push(e);
	}
	function c() {
		return t ? performance.getEntriesByType("measure").filter((e) => e.name.startsWith(wn)).map((e) => ({
			name: e.name.slice(10),
			startTime: e.startTime,
			duration: e.duration
		})) : a;
	}
	function l(e, t, n) {
		let r = i.get(e) ?? i.set(e, {
			calls: 0,
			totalMs: 0
		}).get(e);
		r.calls += t, r.totalMs += n;
	}
	let u = {
		start(e) {
			let r = wn + e, i = `${r}:${++o}`;
			t && performance.mark(i), (n.get(r) ?? n.set(r, []).get(r)).push({
				mark: i,
				startTime: performance.now()
			});
		},
		stop(e) {
			let r = wn + e, i = n.get(r)?.pop();
			i && (t ? (performance.measure(r, i.mark), performance.clearMarks(i.mark)) : a.push({
				name: e,
				startTime: i.startTime,
				duration: performance.now() - i.startTime
			}));
		},
		count(e) {
			let t = wn + e;
			r.set(t, (r.get(t) ?? 0) + 1);
		},
		time(e, t) {
			let n = wn + e, r = performance.now();
			try {
				return t();
			} finally {
				l(n, 1, performance.now() - r);
			}
		},
		profile(e, t) {
			return typeof console.profile == "function" ? (console.profile(wn + e), Promise.resolve(t()).finally(() => console.profileEnd(wn + e))) : t();
		},
		report() {
			let e = {};
			for (let { name: t, duration: n } of c()) {
				let r = e[t] ??= {
					calls: 0,
					totalMs: 0,
					avgMs: 0
				};
				r.calls++, r.totalMs += n, r.avgMs = r.totalMs / r.calls;
			}
			return d(e);
		},
		log() {
			console.table(u.report());
		},
		reset() {
			t && (performance.clearMarks(), performance.clearMeasures()), n.clear(), a.length = 0, r.clear(), i.clear();
		},
		snapshot() {
			return {
				timeOrigin: performance.timeOrigin,
				spans: [...c()],
				totals: d({})
			};
		},
		merge({ report: e, prefix: t }) {
			let n = e.timeOrigin - performance.timeOrigin;
			for (let r of e.spans) s({
				name: `${t}::${r.name}`,
				startTime: Math.max(0, r.startTime + n),
				duration: r.duration
			});
			for (let [n, i] of Object.entries(e.totals)) {
				let e = `${wn}${t}::${n}`;
				i.calls > 0 && l(e, i.calls, i.totalMs), i.count !== void 0 && r.set(e, (r.get(e) ?? 0) + i.count);
			}
		}
	};
	function d(e) {
		for (let [t, n] of i) {
			let r = t.slice(10), i = e[r] ??= {
				calls: 0,
				totalMs: 0,
				avgMs: 0
			};
			i.calls += n.calls, i.totalMs += n.totalMs, i.avgMs = i.calls ? i.totalMs / i.calls : 0;
		}
		for (let [t, n] of r) {
			let r = t.slice(10), i = e[r] ??= {
				calls: 0,
				totalMs: 0,
				avgMs: 0
			};
			i.count = n;
		}
		return e;
	}
	return u;
}
function Y() {
	return new Promise(function(e) {
		let t = new MessageChannel();
		t.port1.onmessage = function() {
			t.port1.close(), e();
		}, t.port2.postMessage(null);
	});
}
async function En(e) {
	let { source: t, documentId: n, record: r, config: i, batchSize: a } = e, o = r.children, s = {
		parentTagName: r.tagName,
		parentNamespaceUri: r.namespace.uri,
		childrenConfig: i.children,
		definition: i.definition
	};
	if (o.length === 0 || !Dn({
		record: r,
		config: i
	})) return {
		childRefs: Ce({
			...s,
			children: o
		}),
		chunk: []
	};
	if (o.length <= a) {
		let e = await t.getMany(o.map(On), n), r = o.find((t, n) => e[n] === void 0);
		if (r) return { missing: r };
		let i = Ce({
			...s,
			children: e
		});
		return {
			childRefs: i.map(kn),
			chunk: i
		};
	}
	let c = [];
	for (let e = 0; e < o.length; e += a) {
		e > 0 && await Y();
		let r = o.slice(e, e + a), i = await t.getMany(r.map(On), n);
		for (let [e, t] of r.entries()) {
			let n = i[e];
			if (!n) return { missing: t };
			c.push({
				tagName: t.tagName,
				id: t.id,
				namespace: { uri: n.namespace.uri }
			});
		}
	}
	return {
		childRefs: Ce({
			...s,
			children: c
		}).map(kn),
		chunk: []
	};
}
function Dn(e) {
	let { record: t, config: n } = e;
	return m({
		dialecteConfig: n,
		record: t
	})?.children.any === !0;
}
function On(e) {
	return e.id;
}
function kn(e) {
	return {
		tagName: e.tagName,
		id: e.id
	};
}
function An(e) {
	let { configs: t, defaultConfigKey: n, configKey: r = n } = e, i = t[r];
	return N(i, {
		key: "UNKNOWN_CONFIG_KEY",
		detail: `Unknown configKey: "${r}". Available: ${Object.keys(t).join(", ")}`
	}), {
		configKey: r,
		config: i
	};
}
function jn(e) {
	let { record: t, config: n } = e;
	return t.tagName === n.rootElementName && t.parent === null;
}
var Mn = {
	namespaceURI: M,
	prefix: null,
	localName: "xmlns",
	value: ""
}, Nn = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>", Pn = "    ", Fn = /[&<>"\t\n\r]/, In = /[&<>"\t\n\r]/g, Ln = /[&<>]/, Rn = /[&<>]/g, zn = /[&<>\r]/, Bn = /[&<>\r]/g, Vn = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"	": "&#9;",
	"\n": "&#10;",
	"\r": "&#13;"
}, Hn = {
	bindings: /* @__PURE__ */ new Map(),
	parent: void 0
}, Un = /* @__PURE__ */ new Set();
function Wn(e) {
	let { namespaceURI: t, qualifiedName: n, parent: r } = e;
	if (t === null) return {
		namespaceURI: t,
		prefix: null,
		localName: n,
		attributes: [],
		parent: r
	};
	let { prefix: i, localName: a } = ar(n);
	return {
		namespaceURI: t,
		prefix: i,
		localName: a,
		attributes: [],
		parent: r
	};
}
function Gn(e) {
	let { element: t, qualifiedName: n, value: r } = e, i = t.attributes.find((e) => or(e) === n);
	i ? i.value = r : t.attributes.push({
		namespaceURI: null,
		prefix: null,
		localName: n,
		value: r
	});
}
function Kn(e) {
	let { element: t, namespaceURI: n, qualifiedName: r, value: i } = e, { prefix: a, localName: o } = ar(r), s = X({
		element: t,
		namespaceURI: n,
		localName: o
	});
	s ? s.value = i : t.attributes.push({
		namespaceURI: n,
		prefix: a,
		localName: o,
		value: i
	});
}
function qn(e) {
	let { element: t, qualifiedName: n } = e;
	return t.attributes.some((e) => or(e) === n);
}
function Jn(e) {
	return X(e)?.value ?? null;
}
function Yn(e) {
	return X(e) !== void 0;
}
function Xn(e) {
	let { prefix: t } = e;
	for (let n = e.element; n; n = n.parent) {
		if (n.namespaceURI !== null && n.prefix === t) return n.namespaceURI;
		let e = n.attributes.find((e) => sr({
			attribute: e,
			prefix: t
		}));
		if (e) return e.value || null;
	}
	return null;
}
function Zn(e) {
	let { element: t, prefixes: n } = e, r, i = e.scope, a;
	for (let e of t.attributes) {
		let t = cr(e);
		t !== void 0 && ur({
			parent: i,
			own: a,
			prefix: t
		}) !== e.value && (a ??= /* @__PURE__ */ new Map(), a.set(t, e.value));
	}
	let o = `<${or(t)}`, s = t.prefix ?? "", c = t.namespaceURI ?? "", l = ur({
		parent: i,
		own: a,
		prefix: ""
	});
	(t.namespaceURI !== null || l) && (ur({
		parent: i,
		own: a,
		prefix: s
	}) ?? "") !== c && (o += s ? ` xmlns:${s}="${tr(c)}"` : ` xmlns="${tr(c)}"`, a ??= /* @__PURE__ */ new Map(), a.set(s, c));
	for (let e of t.attributes) {
		let { namespaceURI: t } = e;
		if (t === null || t === "http://www.w3.org/2000/xmlns/" || t === "http://www.w3.org/XML/1998/namespace" || e.prefix === null) {
			o += ` ${or(e)}="${tr(e.value)}"`;
			continue;
		}
		let { prefix: s, declare: c } = Qn({
			attribute: e,
			parent: i,
			own: a,
			prefixes: n
		});
		c && (o += ` xmlns:${s}="${tr(t)}"`, a ??= /* @__PURE__ */ new Map(), a.set(s, t), r ??= /* @__PURE__ */ new Set(), r.add(s)), o += ` ${s}:${e.localName}="${tr(e.value)}"`;
	}
	return {
		text: o,
		scope: a ? {
			bindings: a,
			parent: i
		} : i,
		generated: r ?? Un
	};
}
function Qn(e) {
	let { attribute: t, parent: n, own: r, prefixes: i } = e, a = t.namespaceURI, o = t.prefix, s = ur({
		parent: n,
		own: r,
		prefix: o
	});
	if (s === a) return {
		prefix: o,
		declare: !1
	};
	let c = $n({
		parent: n,
		own: r,
		namespaceURI: a
	});
	if (c !== void 0) return {
		prefix: c,
		declare: !1
	};
	if (s === void 0) return {
		prefix: o,
		declare: !0
	};
	for (;;) {
		let e = `ns${i.next}`;
		if (i.next++, ur({
			parent: n,
			own: r,
			prefix: e
		}) === void 0) return {
			prefix: e,
			declare: !0
		};
	}
}
function $n(e) {
	let { parent: t, own: n, namespaceURI: r } = e, i = /* @__PURE__ */ new Set(), a = [n, ...er(t)];
	for (let e of a) if (e) {
		for (let [t, n] of [...e].reverse()) if (!i.has(t) && (i.add(t), t && n === r)) return t;
	}
}
function er(e) {
	let t = [];
	for (let n = e; n; n = n.parent) t.push(n.bindings);
	return t;
}
function tr(e) {
	return Fn.test(e) ? e.replace(In, ir) : e;
}
function nr(e) {
	return zn.test(e) ? e.replace(Bn, ir) : e;
}
function rr(e) {
	return Ln.test(e) ? e.replace(Rn, ir) : e;
}
function ir(e) {
	return Vn[e];
}
function ar(e) {
	let t = e.indexOf(":");
	return t === -1 ? {
		prefix: null,
		localName: e
	} : {
		prefix: e.slice(0, t),
		localName: e.slice(t + 1)
	};
}
function or(e) {
	return e.prefix ? `${e.prefix}:${e.localName}` : e.localName;
}
function X(e) {
	let { element: t, namespaceURI: n, localName: r } = e;
	return t.attributes.find((e) => e.namespaceURI === n && e.localName === r);
}
function sr(e) {
	let { attribute: t, prefix: n } = e;
	return t.namespaceURI === "http://www.w3.org/2000/xmlns/" ? n === null ? t.prefix === null && t.localName === "xmlns" : t.prefix === "xmlns" && t.localName === n : !1;
}
function cr(e) {
	if (e.namespaceURI === "http://www.w3.org/2000/xmlns/") return e.prefix === "xmlns" ? e.localName : "";
	if (e.namespaceURI === null && e.localName === "xmlns") return "";
}
function lr(e) {
	let { prefix: t } = e;
	for (let n = e.scope; n; n = n.parent) {
		let e = n.bindings.get(t);
		if (e !== void 0) return e;
	}
}
function ur(e) {
	let { parent: t, own: n, prefix: r } = e;
	return n?.get(r) ?? lr({
		scope: t,
		prefix: r
	});
}
function dr(e) {
	let { config: t, rootUri: n } = e, r = Object.values(t.namespaces).map((e) => e.prefix).filter((e) => e !== ""), i = !r.includes("xs"), a = /* @__PURE__ */ new Set([
		...r,
		T.prefix,
		"xml",
		"xmlns"
	]);
	return i && a.add("xs"), {
		bindings: /* @__PURE__ */ new Map(),
		prefixByUri: /* @__PURE__ */ new Map(),
		reserved: a,
		xsdTakesXs: i,
		nextGenerated: 1,
		defaultOnRoot: n !== "",
		alias: void 0
	};
}
function fr(e) {
	let { table: t, config: n, uri: r, storedPrefix: i } = e, a = t.prefixByUri.get(r);
	if (a !== void 0) return {
		table: t,
		prefix: a
	};
	if (r === "") return {
		table: t,
		prefix: ""
	};
	if (r === "http://www.w3.org/XML/1998/namespace") return {
		table: t,
		prefix: "xml"
	};
	let { prefix: o, nextGenerated: s } = gr({
		table: t,
		config: n,
		uri: r,
		storedPrefix: i
	}), c = new Map(t.prefixByUri).set(r, o), l = o !== "" || t.defaultOnRoot ? new Map(t.bindings).set(o, r) : t.bindings;
	return {
		table: {
			...t,
			prefixByUri: c,
			bindings: l,
			nextGenerated: s
		},
		prefix: o
	};
}
function pr(e) {
	let { table: t, config: n, storedPrefix: r } = e;
	if (t.alias !== void 0) return {
		table: t,
		prefix: t.alias
	};
	let { prefix: i, nextGenerated: a } = r && yr({
		table: t,
		prefix: r
	}) ? {
		prefix: r,
		nextGenerated: t.nextGenerated
	} : vr({ table: t }), o = new Map(t.bindings).set(i, n.namespaces.default.uri);
	return {
		table: {
			...t,
			alias: i,
			bindings: o,
			nextGenerated: a
		},
		prefix: i
	};
}
function mr(e) {
	let { table: t, config: n } = e, { prefixByUri: r } = t, i = t.bindings.get(""), a = [];
	i && a.push(br({
		uri: i,
		prefix: ""
	})), t.alias !== void 0 && a.push(br({
		uri: n.namespaces.default.uri,
		prefix: t.alias
	}));
	let o = [];
	r.has(T.uri) && o.push(T.uri);
	let s = /* @__PURE__ */ new Set();
	for (let e of Object.values(n.namespaces)) s.add(e.uri), e.uri !== n.namespaces.default.uri && e.uri !== T.uri && r.has(e.uri) && !o.includes(e.uri) && o.push(e.uri);
	let c = [...r.keys()].filter((e) => e !== i && e !== T.uri && !s.has(e)).sort(xr);
	for (let e of [...o, ...c]) a.push(br({
		uri: e,
		prefix: r.get(e) ?? ""
	}));
	return a;
}
function hr(e) {
	let { table: t, config: n, documentRoot: r, element: i } = e;
	if (!r || t.prefixByUri.size === 0) return [];
	let a = {
		...i,
		attributes: [...i.attributes]
	};
	for (let [e, i] of t.prefixByUri) Sr({
		config: n,
		element: a,
		namespace: {
			prefix: i,
			uri: e
		},
		rootRecord: r
	});
	return a.attributes.slice(i.attributes.length);
}
function gr(e) {
	let { table: t, config: n, uri: r, storedPrefix: i } = e, a = t.nextGenerated;
	if (r === n.namespaces.default.uri) return {
		prefix: "",
		nextGenerated: a
	};
	let o = Object.values(n.namespaces).find((e) => e.uri === r && e.prefix !== "");
	return o ? {
		prefix: o.prefix,
		nextGenerated: a
	} : r === T.uri ? {
		prefix: T.prefix,
		nextGenerated: a
	} : r === "http://www.w3.org/2001/XMLSchema" && t.xsdTakesXs ? {
		prefix: "xs",
		nextGenerated: a
	} : i ? {
		prefix: _r({
			table: t,
			storedPrefix: i
		}),
		nextGenerated: a
	} : vr({ table: t });
}
function _r(e) {
	let { table: t, storedPrefix: n } = e;
	if (yr({
		table: t,
		prefix: n
	})) return n;
	for (let e = 2;; e++) {
		let r = `${n}${e}`;
		if (yr({
			table: t,
			prefix: r
		})) return r;
	}
}
function vr(e) {
	let { table: t } = e;
	for (let e = t.nextGenerated;; e++) {
		let n = `ns${e}`;
		if (yr({
			table: t,
			prefix: n
		})) return {
			prefix: n,
			nextGenerated: e + 1
		};
	}
}
function yr(e) {
	let { table: t, prefix: n } = e;
	return !t.reserved.has(n) && !t.bindings.has(n);
}
function br(e) {
	let { uri: t, prefix: n } = e;
	return n ? {
		namespaceURI: M,
		prefix: "xmlns",
		localName: n,
		value: t
	} : {
		namespaceURI: M,
		prefix: null,
		localName: "xmlns",
		value: t
	};
}
function xr(e, t) {
	return e === t ? 0 : e < t ? -1 : 1;
}
function Sr(e) {
	let { config: t, element: n, namespace: r, rootRecord: i } = e, a = O({
		dialecteConfig: t,
		record: i
	})?.attributes.details ?? {}, o = r.uri === t.namespaces.default.uri;
	for (let [e, s] of Object.entries(a)) {
		let a = j({
			dialecteConfig: t,
			record: i,
			attributeName: e,
			defaults: "required"
		});
		if (a === void 0 || !(o ? !s.namespace : s.namespace?.prefix === r.prefix && s.namespace?.uri === r.uri)) continue;
		let c = u(e);
		(s.namespace ? Yn({
			element: n,
			namespaceURI: s.namespace.uri,
			localName: c
		}) : qn({
			element: n,
			qualifiedName: c
		})) || (s.namespace ? Kn({
			element: n,
			namespaceURI: s.namespace.uri,
			qualifiedName: `${s.namespace.prefix}:${c}`,
			value: a
		}) : Gn({
			element: n,
			qualifiedName: c,
			value: a
		}));
	}
}
function Cr(e) {
	let { settings: t, table: n, record: r, parent: i } = e, { config: a, declareNamespaces: o, withDatabaseIds: s } = t, c = o && p({
		dialecteConfig: a,
		tagName: r.tagName
	}), l = o && i !== void 0, u = l || c ? Ne({
		dialecteConfig: a,
		record: r
	}) : void 0, d = wr({
		settings: t,
		table: n,
		record: r,
		parent: i,
		holdsNoNamespaceName: o && Pr({
			config: a,
			record: r,
			definition: u
		})
	}), { element: f } = d, m = Er({
		settings: t,
		table: d.table,
		element: f,
		attributes: r.attributes
	}), h = r.value;
	if (u !== void 0 && c) {
		let e = Ar({
			settings: t,
			table: m,
			element: f,
			record: r,
			definition: u
		});
		m = e.table, h = e.text;
	}
	return u !== void 0 && l && (m = Or({
		settings: t,
		table: m,
		element: f,
		record: r,
		definition: u
	})), s && Gn({
		element: f,
		qualifiedName: "_temp-idb-id",
		value: r.id
	}), o && (m = kr({
		settings: t,
		table: m,
		element: f
	})), {
		element: f,
		table: m,
		text: h
	};
}
function wr(e) {
	let { settings: t, table: n, record: r, parent: i, holdsNoNamespaceName: a } = e, { namespace: o, tagName: s } = r;
	if (!t.declareNamespaces) return {
		element: Wn({
			namespaceURI: null,
			qualifiedName: o.uri !== t.config.namespaces.default.uri && o.prefix ? `${o.prefix}:${s}` : s,
			parent: i
		}),
		table: n
	};
	let c = fr({
		table: n,
		config: t.config,
		uri: o.uri,
		storedPrefix: o.prefix
	});
	if (a) return Tr({
		settings: t,
		registration: c,
		record: r,
		parent: i
	});
	let { prefix: l } = c;
	return {
		element: Wn({
			namespaceURI: o.uri,
			qualifiedName: l ? `${l}:${s}` : s,
			parent: i
		}),
		table: c.table
	};
}
function Tr(e) {
	let { settings: t, registration: n, record: r, parent: i } = e, { namespace: a, tagName: o } = r, s = !n.prefix && a.uri !== "", c = i && Xn({
		element: i,
		prefix: null
	}), l = s ? pr({
		table: n.table,
		config: t.config,
		storedPrefix: void 0
	}) : n, u = Wn({
		namespaceURI: a.uri,
		qualifiedName: l.prefix ? `${l.prefix}:${o}` : o,
		parent: i
	});
	return {
		element: c && a.uri !== "" ? {
			...u,
			attributes: [{ ...Mn }]
		} : u,
		table: l.table
	};
}
function Er(e) {
	let { settings: t, element: n, attributes: r } = e, { table: i } = e;
	for (let e of r) {
		if (Lr(e)) continue;
		let r = String(e.value);
		if (!Ir(e) || !e.namespace.prefix) {
			Gn({
				element: n,
				qualifiedName: e.name,
				value: r
			});
			continue;
		}
		let a = u(e.name);
		t.declareNamespaces ? i = Dr({
			settings: t,
			table: i,
			element: n,
			namespace: e.namespace,
			localName: a,
			value: r
		}) : Gn({
			element: n,
			qualifiedName: `${e.namespace.prefix}:${a}`,
			value: r
		});
	}
	return i;
}
function Dr(e) {
	let { settings: t, table: n, element: r, namespace: i, localName: a, value: o } = e;
	if (i.uri === "") return Gn({
		element: r,
		qualifiedName: a,
		value: o
	}), n;
	let { config: s } = t, c = fr({
		table: n,
		config: s,
		uri: i.uri,
		storedPrefix: i.prefix
	}), l = c.prefix ? c : pr({
		table: c.table,
		config: s,
		storedPrefix: i.prefix
	});
	return Kn({
		element: r,
		namespaceURI: i.uri,
		qualifiedName: `${l.prefix}:${a}`,
		value: o
	}), l.table;
}
function Or(e) {
	let { settings: t, element: n, record: r, definition: i } = e, { config: a } = t, { table: o } = e;
	for (let [e, s] of Object.entries(i.attributes.details)) {
		let i = j({
			dialecteConfig: a,
			record: r,
			attributeName: e,
			defaults: "required"
		});
		if (i === void 0) continue;
		let c = u(e);
		(s.namespace ? Yn({
			element: n,
			namespaceURI: s.namespace.uri,
			localName: c
		}) : qn({
			element: n,
			qualifiedName: c
		})) || (s.namespace && s.namespace.prefix ? o = Dr({
			settings: t,
			table: o,
			element: n,
			namespace: s.namespace,
			localName: c,
			value: i
		}) : Gn({
			element: n,
			qualifiedName: c,
			value: i
		}));
	}
	return o;
}
function kr(e) {
	let { settings: t, table: n, element: r } = e, { config: i } = t, a = Jn({
		element: r,
		namespaceURI: T.uri,
		localName: "type"
	});
	if (a === null) return n;
	let o = Mr({
		settings: t,
		table: n,
		element: r,
		value: a,
		notation: !1
	});
	if (o === void 0) return n;
	let s = fr({
		table: o.table,
		config: i,
		uri: T.uri,
		storedPrefix: T.prefix
	});
	return Kn({
		element: r,
		namespaceURI: T.uri,
		qualifiedName: `${s.prefix}:type`,
		value: o.value
	}), s.table;
}
function Ar(e) {
	let { settings: t, element: n, record: r, definition: i } = e, { table: a } = e;
	for (let e of r.attributes) {
		let r = Pe({
			definition: i,
			attribute: e
		});
		if (r === void 0 || !te(r)) continue;
		let o = jr({
			settings: t,
			table: a,
			element: n,
			type: r,
			value: String(e.value)
		});
		a = o.table, Ir(e) && e.namespace.prefix ? Kn({
			element: n,
			namespaceURI: e.namespace.uri,
			qualifiedName: u(e.name),
			value: o.value
		}) : Gn({
			element: n,
			qualifiedName: e.name,
			value: o.value
		});
	}
	let o = i.textContent?.type;
	if (o === void 0 || !te(o) || r.value === "") return {
		table: a,
		text: r.value
	};
	let s = jr({
		settings: t,
		table: a,
		element: n,
		type: o,
		value: r.value
	});
	return {
		table: s.table,
		text: s.value
	};
}
function jr(e) {
	let { settings: t, element: n, value: r } = e, { table: i } = e, s = a({
		type: e.type,
		value: r,
		namespaceOf: o({ dialecteConfig: t.config })
	});
	if (s === void 0) return {
		table: i,
		value: r
	};
	if ("builtin" in s) {
		let e = s.builtin === "NOTATION";
		return Mr({
			settings: t,
			table: i,
			element: n,
			value: r,
			notation: e
		}) ?? {
			table: i,
			value: r
		};
	}
	let c = [];
	for (let e of xe(r)) {
		let r = jr({
			settings: t,
			table: i,
			element: n,
			type: s.list,
			value: e
		});
		i = r.table, c.push(r.value);
	}
	return {
		table: i,
		value: c.join(" ")
	};
}
function Mr(e) {
	let { settings: t, table: n, element: r, value: i, notation: a } = e, s = ie({
		value: i,
		namespaceOf: o({ dialecteConfig: t.config })
	});
	if (s === void 0) return;
	if (s.namespace === "") return Xn({
		element: r,
		prefix: null
	}) ? void 0 : {
		table: n,
		value: s.local
	};
	let c = Fr({
		settings: t,
		table: n,
		element: r,
		uri: s.namespace
	}), l = a && c.prefix === "" && s.namespace !== "" ? pr({
		table: c.table,
		config: t.config,
		storedPrefix: void 0
	}) : c;
	return {
		table: l.table,
		value: l.prefix ? `${l.prefix}:${s.local}` : s.local
	};
}
function Nr(e) {
	let { settings: t, record: n } = e, { config: r, declareNamespaces: i } = t;
	return i ? n.namespace.uri === r.namespaces.default.uri ? Pr({
		config: r,
		record: n,
		definition: p({
			dialecteConfig: r,
			tagName: n.tagName
		}) ? Ne({
			dialecteConfig: r,
			record: n
		}) : void 0
	}) ? "" : n.namespace.uri : "" : n.namespace.uri;
}
function Pr(t) {
	let { record: n, definition: r, config: i } = t;
	function s(e, t) {
		return e === void 0 ? !1 : a({
			type: e,
			value: t,
			namespaceOf: o({ dialecteConfig: i })
		}) !== void 0;
	}
	for (let t of n.attributes) if (typeof t.value == "string" && Rr(t.value) && (e(t) || s(r && Pe({
		definition: r,
		attribute: t
	}), t.value))) return !0;
	return Rr(n.value) && s(r?.textContent?.type, n.value);
}
function Fr(e) {
	let { settings: t, table: n, element: r, uri: i } = e, { config: a } = t, o = fr({
		table: n,
		config: a,
		uri: i,
		storedPrefix: void 0
	});
	return o.prefix !== "" || i === "" || Xn({
		element: r,
		prefix: null
	}) === i ? o : pr({
		table: o.table,
		config: a,
		storedPrefix: void 0
	});
}
function Ir(e) {
	return !!e.namespace;
}
function Lr(e) {
	return e.name === "xmlns" || e.name.startsWith("xmlns:") ? !0 : e.namespace?.prefix === "xmlns";
}
function Rr(e) {
	return xe(e).some((e) => e.startsWith("{}"));
}
function zr(e) {
	let t = ge.exec(e.text);
	if (t) return `U+${t[0].charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
}
function Br(e) {
	let { record: t, withId: n = !1 } = e, r = Vr({ record: t }) ?? Hr({
		record: t,
		withId: n
	});
	if (!r) return;
	let { character: i, attribute: a, part: o } = r;
	d("XML_CHARACTER_NOT_ALLOWED", {
		detail: `${Ur({
			place: r,
			element: t.tagName ? `<${t.tagName}> '${t.id}'` : `the record '${t.id}'`
		})} holds ${i}, a character XML does not allow.`,
		...t.tagName && { ref: {
			tagName: t.tagName,
			id: t.id
		} },
		meta: {
			recordId: t.id,
			...t.tagName && { tagName: t.tagName },
			...a && { attribute: a },
			part: o,
			character: i
		}
	});
}
function Vr(e) {
	let { record: t } = e, n = t.value === void 0 ? void 0 : Wr({
		text: t.value,
		part: "value"
	});
	if (n) return n;
	let r = t.namespace && Wr({
		text: t.namespace.uri,
		part: "namespace"
	});
	if (r) return r;
	for (let e of t.attributes ?? []) {
		let t = Wr({
			text: e.value,
			part: "value",
			attribute: e.name
		}) ?? (e.namespace && Wr({
			text: e.namespace.uri,
			part: "namespace",
			attribute: e.name
		}));
		if (t) return t;
	}
}
function Hr(e) {
	let { record: t, withId: n } = e, r = t.tagName === void 0 ? void 0 : Wr({
		text: t.tagName,
		part: "name"
	});
	if (r) return r;
	let i = t.namespace && Wr({
		text: t.namespace.prefix,
		part: "prefix"
	});
	if (i) return i;
	for (let e of t.attributes ?? []) {
		let t = e.namespace && Wr({
			text: e.namespace.prefix,
			part: "prefix",
			attribute: e.name
		}) || Wr({
			text: e.name,
			part: "name",
			attribute: e.name
		});
		if (t) return t;
	}
	return n ? Wr({
		text: t.id,
		part: "id"
	}) : void 0;
}
function Ur(e) {
	let { place: t, element: n } = e, { part: r, attribute: i } = t;
	return i ? r === "value" ? `The attribute ${i} of ${n}` : r === "name" ? `The name of the attribute ${i} of ${n}` : `The ${r === "prefix" ? "namespace prefix" : "namespace URI"} of the attribute ${i} of ${n}` : r === "name" ? `The tag name of ${n}` : r === "prefix" ? `The namespace prefix of ${n}` : r === "namespace" ? `The namespace URI of ${n}` : r === "id" ? `The id of ${n}` : `The value of ${n}`;
}
function Wr(e) {
	let { text: t, part: n, attribute: r } = e, i = zr({ text: t });
	if (i) return {
		character: i,
		part: n,
		...r !== void 0 && { attribute: r }
	};
}
function Gr(e) {
	let { config: t, documentRoot: n, declareNamespaces: r = !0, withDatabaseIds: i = !1 } = e, a = e.indent ?? !0, o = e.includeXmlDeclaration ?? !0, s = {
		config: t,
		declareNamespaces: r,
		withDatabaseIds: i
	}, c = [], l = [], u, d, f = {
		get bindings() {
			return u ? u.bindings : Hn.bindings;
		},
		parent: void 0
	}, p = { next: 1 }, m = [];
	function h(e) {
		return m[e] ??= "\r\n" + Pn.repeat(e), m[e];
	}
	function g(e) {
		let { record: t } = e, n = c.at(-1), r = Kr({
			settings: s,
			table: u,
			record: t,
			parent: n
		});
		u = r.table;
		let { opened: i, startTag: o, text: m } = qr({
			element: r.element,
			record: t,
			value: r.text,
			parent: n,
			rootScope: f,
			prefixes: p,
			indent: a
		});
		o === void 0 ? d = i : (a && !i.insideInline && l.push(h(i.level)), l.push(o, i.empty ? "/>" : ">")), c.push(i), m && (a && !i.inline && l.push(h(i.level + 1)), l.push(Yr({
			text: m,
			indent: a
		})));
	}
	function _() {
		let e = c.pop();
		e && !e.empty && (a && !e.inline && l.push(h(e.level)), l.push(`</${e.qualifiedName}>`));
	}
	function v() {
		return l.splice(0).join("");
	}
	function y() {
		return !d || !u ? "" : Xr({
			root: d,
			table: u,
			settings: s,
			documentRoot: n,
			indent: a,
			includeXmlDeclaration: o
		});
	}
	return {
		openElement: g,
		closeElement: _,
		take: v,
		head: y
	};
}
function Kr(e) {
	let { settings: t, record: n, parent: r } = e;
	return Br({
		record: n,
		withId: t.withDatabaseIds
	}), Cr({
		settings: t,
		table: r && e.table ? e.table : dr({
			config: t.config,
			rootUri: Nr({
				settings: t,
				record: n
			})
		}),
		record: n,
		parent: r?.element
	});
}
function qr(e) {
	let { element: t, record: n, value: r, parent: i, rootScope: a, prefixes: o, indent: s } = e, c = r ? l({ text: r }) : "", u = i ? Zn({
		element: t,
		scope: i.scope,
		prefixes: o
	}) : void 0;
	return {
		opened: Jr({
			element: t,
			parent: i,
			scope: u ? u.scope : a,
			text: c,
			hasChildren: n.children.length > 0,
			indent: s
		}),
		startTag: u?.text,
		text: c
	};
}
function Jr(e) {
	let { element: t, parent: n, scope: r, text: i, hasChildren: a, indent: o } = e, s = n ? n.inline || n.insideInline : !1;
	return {
		element: t,
		qualifiedName: or(t),
		level: n ? n.level + 1 : 0,
		scope: r,
		empty: !i && !a,
		inline: !o || s || Zr({
			element: t,
			text: i,
			hasChildren: a
		}),
		insideInline: s
	};
}
function Yr(e) {
	let { text: t, indent: n } = e;
	return n ? $r(rr(t)) : nr(t);
}
function Xr(e) {
	let { root: t, table: n, settings: r, documentRoot: i, indent: a, includeXmlDeclaration: o } = e, { config: s } = r, { element: c } = t, l = r.declareNamespaces ? mr({
		table: n,
		config: s
	}) : [], u = hr({
		table: n,
		config: s,
		documentRoot: i,
		element: c
	}), { text: d } = Zn({
		element: {
			...c,
			attributes: [
				...l,
				...c.attributes,
				...u
			]
		},
		scope: Hn,
		prefixes: { next: 1 }
	});
	return (o ? Nn + (a ? "\r\n" : "") : "") + d + (t.empty ? "/>" : ">");
}
function Zr(e) {
	let { element: t, text: n, hasChildren: r } = e;
	return Qr(t) ? !0 : n ? !r || !n.includes("\n") : !1;
}
function Qr(e) {
	return e.attributes.some((e) => e.value === "preserve" && (e.namespaceURI === "http://www.w3.org/XML/1998/namespace" && e.localName === "space" || e.namespaceURI === null && e.localName === "xml:space"));
}
function $r(e) {
	return e.includes("\n") ? e.replace(/\r\n/g, "\n").replace(/\n/g, "\r\n") : e;
}
async function ei(e, t = {}) {
	let { source: n, runtime: r, documentId: i } = e, a = Tn({
		enabled: r.perf ?? !1,
		timeline: !1
	});
	di({
		signal: t.signal,
		documentId: i
	});
	let o = await ni({
		source: n,
		documentId: i
	}), { config: s } = An({
		configs: r.configs,
		defaultConfigKey: r.defaultConfigKey,
		configKey: o.configKey
	}), c = ti({ options: e.options });
	a.start("export");
	let l;
	try {
		let n = await ri({
			...e,
			config: s,
			control: t,
			perf: a,
			batchSize: c
		});
		l = n.status === "moved" ? await ri({
			...e,
			config: s,
			control: t,
			perf: a,
			batchSize: c
		}) : n;
	} finally {
		a.stop("export");
	}
	return l.status === "moved" && d("EXPORT_CONFLICT", {
		detail: `Document "${o.name}" changed twice while it was exported: export it again`,
		meta: { documentId: i }
	}), {
		file: l.file,
		filename: `${o.name}${o.extension}`,
		...r.perf && { perf: a.snapshot() }
	};
}
function ti(e) {
	let t = e.options?.batchSize ?? 2e3;
	return (!Number.isInteger(t) || t < 1) && d("ASSERTION_FAILED", { detail: `An export batch size is a whole number from 1, not ${t}` }), t;
}
async function ni(e) {
	let { source: t, documentId: n } = e, r = await t.getDocument(n);
	return r && r.status === "ready" || ui({ documentId: n }), r;
}
async function ri(e) {
	let { source: t, documentId: n, options: r, config: i, control: a, perf: o, batchSize: s } = e, c = await t.getExportVersion({ documentId: n });
	c === void 0 && ui({ documentId: n });
	let l = await t.count(n), u = await ai({
		source: t,
		documentId: n,
		config: i
	});
	if (!u) {
		if (await ci({
			source: t,
			documentId: n,
			version: c
		})) return { status: "moved" };
		d("EXPORT_ROOT_NOT_FOUND", { detail: `No ${i.rootElementName} root element found in document "${n}"` });
	}
	let f = {
		source: t,
		documentId: n,
		version: c,
		totalRecords: l,
		control: a,
		perf: o,
		writer: Gr({
			config: i,
			documentRoot: u,
			indent: r?.indent,
			withDatabaseIds: r?.withDatabaseIds
		}),
		parts: [],
		recordsWritten: 0
	}, p = await ii({
		pass: f,
		record: u,
		config: i,
		batchSize: s
	});
	if (!p) return { status: "moved" };
	let m = [p];
	if (f.recordsWritten % s === 0 && await oi(f)) return { status: "moved" };
	for (; m.length > 0;) {
		let e = m.at(-1);
		if (e.next >= e.childRefs.length) {
			o.time("export::write", () => f.writer.closeElement()), m.pop();
			continue;
		}
		if (e.next >= e.chunkStart + e.chunk.length) {
			let r = e.childRefs.slice(e.next, e.next + s).map(li);
			o.start("export::read");
			try {
				e.chunk = await t.getMany(r, n);
			} finally {
				o.stop("export::read");
			}
			e.chunkStart = e.next;
		}
		let r = e.childRefs[e.next], a = e.chunk[e.next - e.chunkStart];
		if (e.next++, !a) {
			if (await ci(f)) return { status: "moved" };
			d("EXPORT_ORPHAN_CHILD_REF", {
				detail: `Parent '${e.record.tagName}' references non-existent child '${r.tagName}' (id: ${r.id})`,
				ref: {
					tagName: e.record.tagName,
					id: e.record.id
				}
			});
		}
		let c = await ii({
			pass: f,
			record: a,
			config: i,
			batchSize: s
		});
		if (!c || (m.push(c), f.recordsWritten % s === 0 && await oi(f))) return { status: "moved" };
	}
	if (si(f), f.recordsWritten % s !== 0 && await oi(f)) return { status: "moved" };
	o.start("export::assemble");
	try {
		return {
			status: "written",
			file: new Blob([f.writer.head(), ...f.parts], { type: "application/xml" })
		};
	} finally {
		o.stop("export::assemble");
	}
}
async function ii(e) {
	let { pass: t, record: n, config: r, batchSize: i } = e;
	t.perf.time("export::write", () => t.writer.openElement({ record: n })), t.recordsWritten++, t.perf.start("export::read");
	let a;
	try {
		a = await En({
			source: t.source,
			documentId: t.documentId,
			record: n,
			config: r,
			batchSize: i
		});
	} finally {
		t.perf.stop("export::read");
	}
	if (a.missing) {
		if (await ci(t)) return;
		d("EXPORT_ORPHAN_CHILD_REF", {
			detail: `Parent '${n.tagName}' references non-existent child '${a.missing.tagName}' (id: ${a.missing.id})`,
			ref: {
				tagName: n.tagName,
				id: n.id
			}
		});
	}
	return {
		record: n,
		childRefs: a.childRefs,
		next: 0,
		chunk: a.chunk,
		chunkStart: 0
	};
}
async function ai(e) {
	let { source: t, documentId: n, config: r } = e;
	return (await t.getByTagNameInDocument(r.rootElementName, n)).find((e) => jn({
		record: e,
		config: r
	}));
}
async function oi(e) {
	let { control: t, documentId: n, recordsWritten: r, totalRecords: i } = e;
	return si(e), on({
		listener: t.onProgress,
		value: {
			recordsWritten: r,
			totalRecords: i
		},
		of: un.exportProgress,
		call: t
	}), di({
		signal: t.signal,
		documentId: n
	}), await Y(), ci(e);
}
function si(e) {
	let t = e.writer.take();
	t && e.parts.push(new Blob([t]));
}
async function ci(e) {
	let { source: t, documentId: n, version: r } = e, i = await t.getExportVersion({ documentId: n });
	return i === void 0 && ui({ documentId: n }), i !== r;
}
function li(e) {
	return e.id;
}
function ui(e) {
	let { documentId: t } = e;
	d("DOCUMENT_NOT_REGISTERED", {
		detail: `Document "${t}" is not registered, or not ready, in this store`,
		meta: { documentId: t }
	});
}
function di(e) {
	let { signal: t, documentId: n } = e;
	t?.aborted && d("EXPORT_ABORTED", {
		detail: `The export of document "${n}" was aborted`,
		meta: { documentId: n }
	});
}
function fi(e) {
	let { dialecteId: t, project: n } = e;
	return `${encodeURIComponent(t)}/${encodeURIComponent(n)}`;
}
//#endregion
//#region node_modules/.pnpm/@dialecte+core@0.24.0/node_modules/@dialecte/core/dist/same-json-value-CWqvS8lu.js
var pi = [
	"get",
	"getMany",
	"getByTagNameInDocument",
	"getByAttributes",
	"getByDocumentId"
];
async function mi(e) {
	let { reads: t, read: n, versionOf: r } = e;
	N(pi.includes(n.member), {
		detail: `"${n.member}" is not a read a version is answered with`,
		meta: { member: n.member }
	});
	let i = t[n.member].apply(t, n.args), a = r();
	return {
		value: await i,
		version: a
	};
}
var hi = 1e3, gi = "start";
function _i(e) {
	let { documents: t, writeId: n, isRunning: r } = e, i = t.find((e) => e.writeId === n);
	return i ? i.status === "importing" ? r?.({ writeId: n }) === !1 ? "not-applied" : "running" : "applied" : "not-applied";
}
function vi(e) {
	let { documents: t, writeId: n, committed: r, isRunning: i } = e, a = _i({
		documents: t,
		writeId: n,
		isRunning: i
	});
	return a === "not-applied" ? r ? "applied" : "not-applied" : a;
}
var yi = 1e4;
function bi(e) {
	let { creates: t, updates: n, deletes: r } = e;
	return t.length + n.length + r.length > 5e3 ? { unknown: !0 } : {
		created: t.map(Si),
		updated: n.map(Si),
		deleted: r.map(xi)
	};
}
function xi(e) {
	return {
		id: e.id,
		tagName: e.tagName,
		parentId: e.parentId
	};
}
function Si(e) {
	return {
		id: e.id,
		tagName: e.tagName,
		parentId: e.parent?.id ?? null
	};
}
function Ci(e) {
	let { images: t, direction: n } = e, { creates: r, befores: i, afters: a, deletes: o } = t;
	return bi(n === "forward" ? {
		creates: r,
		updates: a,
		deletes: o.map(Si)
	} : {
		creates: o,
		updates: i,
		deletes: r.map(Si)
	});
}
function wi(e) {
	let { operations: t, direction: n } = e;
	return Ci({
		images: {
			creates: t.creates,
			befores: t.updates.map((e) => e.before),
			afters: t.updates.map((e) => e.after),
			deletes: t.deletes
		},
		direction: n
	});
}
var Ti = 1024, Ei = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u, Di = [
	"name",
	"path",
	"metadata"
], Oi = ".xml";
function ki(e) {
	let { path: t } = e, n = Li({ path: t });
	n !== void 0 && V({
		path: t,
		reason: n
	});
	let r = t.split("/");
	return {
		folders: r,
		fileName: r.pop()
	};
}
function Ai(e) {
	let { extensions: t } = e;
	return t.includes(".xml") ? t : [...t, Oi];
}
function ji(e) {
	let { path: t, extensions: n } = e, { fileName: r } = ki({ path: t }), i = r.lastIndexOf(".");
	return (i < 1 || i === r.length - 1) && V({
		path: t,
		reason: "its file name has no extension after a name"
	}), n && !n.some((e) => r.toLowerCase().endsWith(e)) && V({
		path: t,
		reason: `its extension is not one the document's config reads (${n.join(", ")})`
	}), {
		name: r.slice(0, i),
		extension: r.slice(i)
	};
}
function Mi(e) {
	let { name: t, extension: n, path: r } = e.document;
	if (r === void 0) return;
	let { fileName: i } = ki({ path: r });
	(typeof t != "string" || typeof n != "string") && V({
		path: r,
		reason: "a path names a file of a name and an extension that are strings"
	}), (t === "" || i !== `${t}${n}`) && V({
		path: r,
		reason: `it does not end with the document's file name ${JSON.stringify(`${t}${n}`)}`
	});
}
function Ni(e) {
	let { document: t } = e, n = Object.fromEntries(Di.filter((t) => e.updates[t] !== void 0).map((t) => [t, e.updates[t]])), r = {
		...t,
		...n
	};
	if (n.path !== void 0) {
		let { fileName: e } = ki({ path: n.path }), { extension: i } = t;
		e.endsWith(i) && e.length !== i.length || V({
			path: n.path,
			reason: `it does not end with the document's extension ${JSON.stringify(i)}`
		}), r.name = n.name ?? e.slice(0, e.length - i.length);
	} else if (n.name !== void 0 && t.path !== void 0) {
		let { folders: e } = ki({ path: t.path });
		r.path = [...e, `${n.name}${t.extension}`].join("/");
	}
	return (n.path !== void 0 || n.name !== void 0) && Mi({ document: r }), r;
}
function Pi(e) {
	let { document: t, documents: n } = e;
	Mi({ document: t });
	let { id: r, path: i } = t;
	if (i === void 0) return;
	let a = Fi({
		path: i,
		documents: n,
		documentId: r
	});
	a !== void 0 && zt({
		documentId: r,
		path: i,
		takenBy: a
	});
}
function Fi(e) {
	let { path: t, documents: n, documentId: r } = e;
	return n.find((e) => e.id !== r && e.path !== void 0 && Ii({
		path: t,
		other: e.path
	}))?.id;
}
function Ii(e) {
	let { path: t, other: n } = e;
	return t === n || t.startsWith(`${n}/`) || n.startsWith(`${t}/`);
}
function Li(e) {
	let { path: t } = e;
	if (typeof t != "string") return "it is not a string";
	if (t.includes("\\")) return "it holds a backslash, a folder separator on Windows";
	if (Ei.test(t)) return "it holds an invisible format, separator or control character (Unicode Cc, Cf, Zl or Zp)";
	if (!t.isWellFormed()) return `it is ${Ft}`;
	if (t.normalize("NFC") !== t) return "it is not in Unicode NFC";
	let n = t.split("/");
	if (n.some((e) => e === "")) return "it holds an empty folder or file name";
	if (n.some((e) => e === "." || e === "..")) return "it holds a folder or file name \".\" or \"..\"";
	let r = new TextEncoder();
	if (n.some((e) => r.encode(e).length > 255)) return "it holds a folder or file name of more than 255 bytes (UTF-8)";
	if (r.encode(t).length > 1024) return `it is more than ${Ti} bytes long (UTF-8)`;
}
function Ri(e) {
	let { record: t } = e, { id: n, tagName: r, namespace: i, attributes: a, value: o, parent: s, children: c } = t;
	return {
		id: n,
		tagName: r,
		namespace: {
			prefix: i.prefix,
			uri: i.uri
		},
		attributes: a,
		value: o,
		parent: s === null ? null : {
			id: s.id,
			tagName: s.tagName
		},
		children: c
	};
}
function zi(e) {
	return G({ value: e.records }).map((e) => Ri({ record: e }));
}
function Bi(e) {
	let { record: t, patch: n } = e, { recordId: r, attributes: i, children: a, removeAttributes: o, ...s } = n, c = { ...t };
	for (let [e, t] of Object.entries(s)) t !== void 0 && Object.assign(c, { [e]: t });
	return i && (c.attributes = Vi({
		held: t.attributes,
		given: i,
		key: "name"
	})), o?.length && (c.attributes = c.attributes.filter((e) => !o.includes(e.name))), a && (c.children = Vi({
		held: t.children,
		given: a,
		key: "id"
	})), Ri({ record: c });
}
function Vi(e) {
	let { held: t, given: n, key: r } = e, i = [...t];
	for (let e of n) {
		let t = i.findIndex((t) => t[r] === e[r]);
		t >= 0 ? i[t] = e : i.push(e);
	}
	return i;
}
function Hi(e) {
	let { onProgress: t, parts: n } = e, r = n.reduce((e, t) => e + t, 0), i = 0, a = {};
	for (let e of n) i += e, on({
		listener: function(e) {
			return t?.(e, r);
		},
		value: i,
		of: un.commitProgress,
		call: a
	});
}
function Ui(e) {
	let { totalBytes: t, listener: n, perf: r = Cn, intervalMs: i = 50, now: a = () => performance.now(), schedule: o = Wi } = e, s = {}, c = 0, l, u = -Infinity, d, f, p, m = !1, h;
	function g(e) {
		d = void 0, h?.(), h = void 0, l && Yi({
			left: l,
			right: e
		}) || (l = e, u = a(), on({
			listener: n,
			value: e,
			of: un.importProgress,
			call: s
		}));
	}
	function _(e) {
		e.phase !== f && (v(), f !== void 0 && r.stop(`import::phase.${f}`), f = e.phase, r.start(`import::phase.${f}`)), e.phase === "processing" && e.step !== p && (v(), p = e.step, p !== "start" && r.start(`import::hook.${p}`));
	}
	function v() {
		p !== void 0 && p !== "start" && r.stop(`import::hook.${p}`), p = void 0;
	}
	return {
		tell: function(e) {
			if (m) return;
			e.phase === "storing" && (c = e.bytesRead);
			let n = Gi({
				report: e,
				bytesRead: c,
				totalBytes: t
			});
			n.phase !== "indexing" && _(n);
			let r = !l || !Ki({
				left: l,
				right: n
			});
			if (r && d && g(d), r || !qi(n) || Ji(n)) {
				g(n);
				return;
			}
			let s = a() - u;
			s >= i ? g(n) : (d = n, h ??= o({
				work: function() {
					h = void 0, d && g(d);
				},
				afterMs: i - s
			}));
		},
		close: function() {
			m || (m = !0, d = void 0, h?.(), h = void 0, v(), f !== void 0 && r.stop(`import::phase.${f}`), f = void 0);
		}
	};
}
function Wi(e) {
	let t = setTimeout(e.work, e.afterMs);
	return t.unref?.(), function() {
		clearTimeout(t);
	};
}
function Gi(e) {
	let { report: t, bytesRead: n, totalBytes: r } = e;
	return {
		...t,
		bytesRead: n,
		totalBytes: r
	};
}
function Ki(e) {
	let { left: t, right: n } = e;
	return t.phase === n.phase ? t.phase === "processing" && n.phase === "processing" ? t.step === n.step : t.phase === "indexing" && n.phase === "indexing" ? t.index === n.index : !0 : !1;
}
function qi(e) {
	return "done" in e && e.done !== void 0;
}
function Ji(e) {
	return "done" in e && "total" in e && e.done === e.total;
}
function Yi(e) {
	let { left: t, right: n } = e, r = Object.entries(t);
	return r.length === Object.keys(n).length && r.every(([e, t]) => n[e] === t);
}
function Xi(e) {
	let { ops: t, control: n } = e, r = (t.creates?.length ?? 0) + (t.updates?.length ?? 0) + (t.deletes?.length ?? 0);
	n?.onProgress?.({
		done: r,
		total: r
	});
}
async function Zi(e) {
	let { file: t } = e, n = await t.text(), r = new DOMParser().parseFromString(n, "application/xml"), i = r.getElementsByTagName("parsererror")[0];
	return i && d("PARSE_ERROR", { detail: i.textContent?.trim() || "The file is not well-formed XML" }), r;
}
var Qi = /* @__PURE__ */ Tt(((e, t) => {
	t.exports = {};
})), $i = /* @__PURE__ */ Dt((/* @__PURE__ */ Tt(((e, t, n) => {
	(function(e) {
		e.parser = function(e, t) {
			return new n(e, t);
		}, e.SAXParser = n, e.SAXStream = u, e.createStream = c, e.MAX_BUFFER_LENGTH = 65536;
		var t = [
			"comment",
			"sgmlDecl",
			"textNode",
			"tagName",
			"doctype",
			"procInstName",
			"procInstBody",
			"entity",
			"attribName",
			"attribValue",
			"cdata",
			"script"
		];
		e.EVENTS = [
			"text",
			"processinginstruction",
			"sgmldeclaration",
			"doctype",
			"comment",
			"opentagstart",
			"attribute",
			"opentag",
			"closetag",
			"opencdata",
			"cdata",
			"closecdata",
			"error",
			"end",
			"ready",
			"script",
			"opennamespace",
			"closenamespace"
		];
		function n(t, r) {
			if (!(this instanceof n)) return new n(t, r);
			var a = this;
			i(a), a.q = a.c = "", a.bufferCheckPosition = e.MAX_BUFFER_LENGTH, a.encoding = null, a.opt = r || {}, a.opt.lowercase = a.opt.lowercase || a.opt.lowercasetags, a.looseCase = a.opt.lowercase ? "toLowerCase" : "toUpperCase", a.opt.maxEntityCount = a.opt.maxEntityCount || 512, a.opt.maxEntityDepth = a.opt.maxEntityDepth || 4, a.entityCount = a.entityDepth = 0, a.tags = [], a.closed = a.closedRoot = a.sawRoot = !1, a.tag = a.error = null, a.strict = !!t, a.noscript = !!(t || a.opt.noscript), a.state = w.BEGIN, a.strictEntities = a.opt.strictEntities, a.ENTITIES = a.strictEntities ? Object.create(e.XML_ENTITIES) : Object.create(e.ENTITIES), a.attribList = [], a.opt.xmlns && (a.ns = Object.create(h)), a.opt.unquotedAttributeValues === void 0 && (a.opt.unquotedAttributeValues = !t), a.trackPosition = a.opt.position !== !1, a.trackPosition && (a.position = a.line = a.column = 0), ne(a, "onready");
		}
		Object.create || (Object.create = function(e) {
			function t() {}
			return t.prototype = e, new t();
		}), Object.keys || (Object.keys = function(e) {
			var t = [];
			for (var n in e) e.hasOwnProperty(n) && t.push(n);
			return t;
		});
		function r(n) {
			for (var r = Math.max(e.MAX_BUFFER_LENGTH, 10), i = 0, a = 0, o = t.length; a < o; a++) {
				var s = n[t[a]].length;
				if (s > r) switch (t[a]) {
					case "textNode":
						D(n);
						break;
					case "cdata":
						E(n, "oncdata", n.cdata), n.cdata = "";
						break;
					case "script":
						E(n, "onscript", n.script), n.script = "";
						break;
					default: k(n, "Max buffer length exceeded: " + t[a]);
				}
				i = Math.max(i, s);
			}
			n.bufferCheckPosition = e.MAX_BUFFER_LENGTH - i + n.position;
		}
		function i(e) {
			for (var n = 0, r = t.length; n < r; n++) e[t[n]] = "";
		}
		function a(e) {
			D(e), e.cdata !== "" && (E(e, "oncdata", e.cdata), e.cdata = ""), e.script !== "" && (E(e, "onscript", e.script), e.script = "");
		}
		n.prototype = {
			end: function() {
				oe(this);
			},
			write: me,
			resume: function() {
				return this.error = null, this;
			},
			close: function() {
				return this.write(null);
			},
			flush: function() {
				a(this);
			}
		};
		var o;
		try {
			o = Qi().Stream;
		} catch {
			o = function() {};
		}
		o ||= function() {};
		var s = e.EVENTS.filter(function(e) {
			return e !== "error" && e !== "end";
		});
		function c(e, t) {
			return new u(e, t);
		}
		function l(e, t) {
			if (e.length >= 2) {
				if (e[0] === 255 && e[1] === 254) return "utf-16le";
				if (e[0] === 254 && e[1] === 255) return "utf-16be";
			}
			return e.length >= 3 && e[0] === 239 && e[1] === 187 && e[2] === 191 ? "utf8" : e.length >= 4 ? e[0] === 60 && e[1] === 0 && e[2] === 63 && e[3] === 0 ? "utf-16le" : e[0] === 0 && e[1] === 60 && e[2] === 0 && e[3] === 63 ? "utf-16be" : "utf8" : t ? "utf8" : null;
		}
		function u(e, t) {
			if (!(this instanceof u)) return new u(e, t);
			o.apply(this), this._parser = new n(e, t), this.writable = !0, this.readable = !0;
			var r = this;
			this._parser.onend = function() {
				r.emit("end");
			}, this._parser.onerror = function(e) {
				r.emit("error", e), r._parser.error = null;
			}, this._decoder = null, this._decoderBuffer = null, s.forEach(function(e) {
				Object.defineProperty(r, "on" + e, {
					get: function() {
						return r._parser["on" + e];
					},
					set: function(t) {
						if (!t) return r.removeAllListeners(e), r._parser["on" + e] = t, t;
						r.on(e, t);
					},
					enumerable: !0,
					configurable: !1
				});
			});
		}
		u.prototype = Object.create(o.prototype, { constructor: { value: u } }), u.prototype._decodeBuffer = function(e, t) {
			if (this._decoderBuffer &&= (e = Buffer.concat([this._decoderBuffer, e]), null), !this._decoder) {
				var n = l(e, t);
				if (!n) return this._decoderBuffer = e, "";
				this._parser.encoding = n, this._decoder = new TextDecoder(n);
			}
			return this._decoder.decode(e, { stream: !t });
		}, u.prototype.write = function(e) {
			if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(e)) e = this._decodeBuffer(e, !1);
			else if (this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			}
			return this._parser.write(e.toString()), this.emit("data", e), !0;
		}, u.prototype.end = function(e) {
			if (e && e.length && this.write(e), this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			} else if (this._decoder) {
				var n = this._decoder.decode();
				n && (this._parser.write(n), this.emit("data", n));
			}
			return this._parser.end(), !0;
		}, u.prototype.on = function(e, t) {
			var n = this;
			return !n._parser["on" + e] && s.indexOf(e) !== -1 && (n._parser["on" + e] = function() {
				var t = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
				t.splice(0, 0, e), n.emit.apply(n, t);
			}), o.prototype.on.call(n, e, t);
		};
		var d = "[CDATA[", f = "DOCTYPE", p = "http://www.w3.org/XML/1998/namespace", m = "http://www.w3.org/2000/xmlns/", h = {
			xml: p,
			xmlns: m
		}, g = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, _ = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, v = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, y = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
		function b(e) {
			return e === " " || e === "\n" || e === "\r" || e === "	";
		}
		function x(e) {
			return e === "\"" || e === "'";
		}
		function S(e) {
			return e === ">" || b(e);
		}
		function C(e, t) {
			return e.test(t);
		}
		function ee(e, t) {
			return !C(e, t);
		}
		var w = 0;
		for (var te in e.STATE = {
			BEGIN: w++,
			BEGIN_WHITESPACE: w++,
			TEXT: w++,
			TEXT_ENTITY: w++,
			OPEN_WAKA: w++,
			SGML_DECL: w++,
			SGML_DECL_QUOTED: w++,
			DOCTYPE: w++,
			DOCTYPE_QUOTED: w++,
			DOCTYPE_DTD: w++,
			DOCTYPE_DTD_QUOTED: w++,
			COMMENT_STARTING: w++,
			COMMENT: w++,
			COMMENT_ENDING: w++,
			COMMENT_ENDED: w++,
			CDATA: w++,
			CDATA_ENDING: w++,
			CDATA_ENDING_2: w++,
			PROC_INST: w++,
			PROC_INST_BODY: w++,
			PROC_INST_ENDING: w++,
			OPEN_TAG: w++,
			OPEN_TAG_SLASH: w++,
			ATTRIB: w++,
			ATTRIB_NAME: w++,
			ATTRIB_NAME_SAW_WHITE: w++,
			ATTRIB_VALUE: w++,
			ATTRIB_VALUE_QUOTED: w++,
			ATTRIB_VALUE_CLOSED: w++,
			ATTRIB_VALUE_UNQUOTED: w++,
			ATTRIB_VALUE_ENTITY_Q: w++,
			ATTRIB_VALUE_ENTITY_U: w++,
			CLOSE_TAG: w++,
			CLOSE_TAG_SAW_WHITE: w++,
			SCRIPT: w++,
			SCRIPT_ENDING: w++
		}, e.XML_ENTITIES = {
			amp: "&",
			gt: ">",
			lt: "<",
			quot: "\"",
			apos: "'"
		}, e.ENTITIES = {
			amp: "&",
			gt: ">",
			lt: "<",
			quot: "\"",
			apos: "'",
			AElig: 198,
			Aacute: 193,
			Acirc: 194,
			Agrave: 192,
			Aring: 197,
			Atilde: 195,
			Auml: 196,
			Ccedil: 199,
			ETH: 208,
			Eacute: 201,
			Ecirc: 202,
			Egrave: 200,
			Euml: 203,
			Iacute: 205,
			Icirc: 206,
			Igrave: 204,
			Iuml: 207,
			Ntilde: 209,
			Oacute: 211,
			Ocirc: 212,
			Ograve: 210,
			Oslash: 216,
			Otilde: 213,
			Ouml: 214,
			THORN: 222,
			Uacute: 218,
			Ucirc: 219,
			Ugrave: 217,
			Uuml: 220,
			Yacute: 221,
			aacute: 225,
			acirc: 226,
			aelig: 230,
			agrave: 224,
			aring: 229,
			atilde: 227,
			auml: 228,
			ccedil: 231,
			eacute: 233,
			ecirc: 234,
			egrave: 232,
			eth: 240,
			euml: 235,
			iacute: 237,
			icirc: 238,
			igrave: 236,
			iuml: 239,
			ntilde: 241,
			oacute: 243,
			ocirc: 244,
			ograve: 242,
			oslash: 248,
			otilde: 245,
			ouml: 246,
			szlig: 223,
			thorn: 254,
			uacute: 250,
			ucirc: 251,
			ugrave: 249,
			uuml: 252,
			yacute: 253,
			yuml: 255,
			copy: 169,
			reg: 174,
			nbsp: 160,
			iexcl: 161,
			cent: 162,
			pound: 163,
			curren: 164,
			yen: 165,
			brvbar: 166,
			sect: 167,
			uml: 168,
			ordf: 170,
			laquo: 171,
			not: 172,
			shy: 173,
			macr: 175,
			deg: 176,
			plusmn: 177,
			sup1: 185,
			sup2: 178,
			sup3: 179,
			acute: 180,
			micro: 181,
			para: 182,
			middot: 183,
			cedil: 184,
			ordm: 186,
			raquo: 187,
			frac14: 188,
			frac12: 189,
			frac34: 190,
			iquest: 191,
			times: 215,
			divide: 247,
			OElig: 338,
			oelig: 339,
			Scaron: 352,
			scaron: 353,
			Yuml: 376,
			fnof: 402,
			circ: 710,
			tilde: 732,
			Alpha: 913,
			Beta: 914,
			Gamma: 915,
			Delta: 916,
			Epsilon: 917,
			Zeta: 918,
			Eta: 919,
			Theta: 920,
			Iota: 921,
			Kappa: 922,
			Lambda: 923,
			Mu: 924,
			Nu: 925,
			Xi: 926,
			Omicron: 927,
			Pi: 928,
			Rho: 929,
			Sigma: 931,
			Tau: 932,
			Upsilon: 933,
			Phi: 934,
			Chi: 935,
			Psi: 936,
			Omega: 937,
			alpha: 945,
			beta: 946,
			gamma: 947,
			delta: 948,
			epsilon: 949,
			zeta: 950,
			eta: 951,
			theta: 952,
			iota: 953,
			kappa: 954,
			lambda: 955,
			mu: 956,
			nu: 957,
			xi: 958,
			omicron: 959,
			pi: 960,
			rho: 961,
			sigmaf: 962,
			sigma: 963,
			tau: 964,
			upsilon: 965,
			phi: 966,
			chi: 967,
			psi: 968,
			omega: 969,
			thetasym: 977,
			upsih: 978,
			piv: 982,
			ensp: 8194,
			emsp: 8195,
			thinsp: 8201,
			zwnj: 8204,
			zwj: 8205,
			lrm: 8206,
			rlm: 8207,
			ndash: 8211,
			mdash: 8212,
			lsquo: 8216,
			rsquo: 8217,
			sbquo: 8218,
			ldquo: 8220,
			rdquo: 8221,
			bdquo: 8222,
			dagger: 8224,
			Dagger: 8225,
			bull: 8226,
			hellip: 8230,
			permil: 8240,
			prime: 8242,
			Prime: 8243,
			lsaquo: 8249,
			rsaquo: 8250,
			oline: 8254,
			frasl: 8260,
			euro: 8364,
			image: 8465,
			weierp: 8472,
			real: 8476,
			trade: 8482,
			alefsym: 8501,
			larr: 8592,
			uarr: 8593,
			rarr: 8594,
			darr: 8595,
			harr: 8596,
			crarr: 8629,
			lArr: 8656,
			uArr: 8657,
			rArr: 8658,
			dArr: 8659,
			hArr: 8660,
			forall: 8704,
			part: 8706,
			exist: 8707,
			empty: 8709,
			nabla: 8711,
			isin: 8712,
			notin: 8713,
			ni: 8715,
			prod: 8719,
			sum: 8721,
			minus: 8722,
			lowast: 8727,
			radic: 8730,
			prop: 8733,
			infin: 8734,
			ang: 8736,
			and: 8743,
			or: 8744,
			cap: 8745,
			cup: 8746,
			int: 8747,
			there4: 8756,
			sim: 8764,
			cong: 8773,
			asymp: 8776,
			ne: 8800,
			equiv: 8801,
			le: 8804,
			ge: 8805,
			sub: 8834,
			sup: 8835,
			nsub: 8836,
			sube: 8838,
			supe: 8839,
			oplus: 8853,
			otimes: 8855,
			perp: 8869,
			sdot: 8901,
			lceil: 8968,
			rceil: 8969,
			lfloor: 8970,
			rfloor: 8971,
			lang: 9001,
			rang: 9002,
			loz: 9674,
			spades: 9824,
			clubs: 9827,
			hearts: 9829,
			diams: 9830
		}, Object.keys(e.ENTITIES).forEach(function(t) {
			var n = e.ENTITIES[t], r = typeof n == "number" ? String.fromCharCode(n) : n;
			e.ENTITIES[t] = r;
		}), e.STATE) e.STATE[e.STATE[te]] = te;
		w = e.STATE;
		function ne(e, t, n) {
			e[t] && e[t](n);
		}
		function re(e) {
			var t = e && e.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
			return t ? t[2] : null;
		}
		function ie(e) {
			return e ? e.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
		}
		function ae(e, t) {
			let n = ie(e), r = ie(t);
			return !n || !r ? !0 : r === "utf16" ? n === "utf16le" || n === "utf16be" : n === r;
		}
		function T(e, t) {
			if (e.strict && e.encoding && t && t.name === "xml") {
				var n = re(t.body);
				n && !ae(e.encoding, n) && A(e, "XML declaration encoding " + n + " does not match detected stream encoding " + e.encoding.toUpperCase());
			}
		}
		function E(e, t, n) {
			e.textNode && D(e), ne(e, t, n);
		}
		function D(e) {
			e.textNode = O(e.opt, e.textNode), e.textNode && ne(e, "ontext", e.textNode), e.textNode = "";
		}
		function O(e, t) {
			return e.trim && (t = t.trim()), e.normalize && (t = t.replace(/\s+/g, " ")), t;
		}
		function k(e, t) {
			return D(e), e.trackPosition && (t += "\nLine: " + e.line + "\nColumn: " + e.column + "\nChar: " + e.c), t = Error(t), e.error = t, ne(e, "onerror", t), e;
		}
		function oe(e) {
			return e.sawRoot && !e.closedRoot && A(e, "Unclosed root tag"), e.state !== w.BEGIN && e.state !== w.BEGIN_WHITESPACE && e.state !== w.TEXT && k(e, "Unexpected end"), D(e), e.c = "", e.closed = !0, ne(e, "onend"), n.call(e, e.strict, e.opt), e;
		}
		function A(e, t) {
			if (typeof e != "object" || !(e instanceof n)) throw Error("bad call to strictFail");
			e.strict && k(e, t);
		}
		function se(e) {
			e.strict || (e.tagName = e.tagName[e.looseCase]());
			var t = e.tags[e.tags.length - 1] || e, n = e.tag = {
				name: e.tagName,
				attributes: {}
			};
			e.opt.xmlns && (n.ns = t.ns), e.attribList.length = 0, E(e, "onopentagstart", n);
		}
		function ce(e, t) {
			var n = e.indexOf(":") < 0 ? ["", e] : e.split(":"), r = n[0], i = n[1];
			return t && e === "xmlns" && (r = "xmlns", i = ""), {
				prefix: r,
				local: i
			};
		}
		function le(e) {
			if (e.strict || (e.attribName = e.attribName[e.looseCase]()), e.attribList.indexOf(e.attribName) !== -1 || e.tag.attributes.hasOwnProperty(e.attribName)) e.attribName = e.attribValue = "";
			else {
				if (e.opt.xmlns) {
					var t = ce(e.attribName, !0), n = t.prefix, r = t.local;
					if (n === "xmlns") if (r === "xml" && e.attribValue !== p) A(e, "xml: prefix must be bound to " + p + "\nActual: " + e.attribValue);
					else if (r === "xmlns" && e.attribValue !== m) A(e, "xmlns: prefix must be bound to " + m + "\nActual: " + e.attribValue);
					else {
						var i = e.tag, a = e.tags[e.tags.length - 1] || e;
						i.ns === a.ns && (i.ns = Object.create(a.ns)), i.ns[r] = e.attribValue;
					}
					e.attribList.push([e.attribName, e.attribValue]);
				} else e.tag.attributes[e.attribName] = e.attribValue, E(e, "onattribute", {
					name: e.attribName,
					value: e.attribValue
				});
				e.attribName = e.attribValue = "";
			}
		}
		function ue(e, t) {
			if (e.opt.xmlns) {
				var n = e.tag, r = ce(e.tagName);
				n.prefix = r.prefix, n.local = r.local, n.uri = n.ns[r.prefix] || "", n.prefix && !n.uri && (A(e, "Unbound namespace prefix: " + JSON.stringify(e.tagName)), n.uri = r.prefix);
				var i = e.tags[e.tags.length - 1] || e;
				n.ns && i.ns !== n.ns && Object.keys(n.ns).forEach(function(t) {
					E(e, "onopennamespace", {
						prefix: t,
						uri: n.ns[t]
					});
				});
				for (var a = 0, o = e.attribList.length; a < o; a++) {
					var s = e.attribList[a], c = s[0], l = s[1], u = ce(c, !0), d = u.prefix, f = u.local, p = d === "" ? "" : n.ns[d] || "", m = {
						name: c,
						value: l,
						prefix: d,
						local: f,
						uri: p
					};
					d && d !== "xmlns" && !p && (A(e, "Unbound namespace prefix: " + JSON.stringify(d)), m.uri = d), e.tag.attributes[c] = m, E(e, "onattribute", m);
				}
				e.attribList.length = 0;
			}
			e.tag.isSelfClosing = !!t, e.sawRoot = !0, e.tags.push(e.tag), E(e, "onopentag", e.tag), t || (e.state = !e.noscript && e.tagName.toLowerCase() === "script" ? w.SCRIPT : w.TEXT, e.tag = null, e.tagName = ""), e.attribName = e.attribValue = "", e.attribList.length = 0;
		}
		function de(e) {
			if (!e.tagName) A(e, "Weird empty close tag."), e.textNode += "</>", e.state = w.TEXT;
			else {
				if (e.script) {
					if (e.tagName !== "script") {
						e.script += "</" + e.tagName + ">", e.tagName = "", e.state = w.SCRIPT;
						return;
					}
					E(e, "onscript", e.script), e.script = "";
				}
				var t = e.tags.length, n = e.tagName;
				e.strict || (n = n[e.looseCase]());
				for (var r = n; t-- && e.tags[t].name !== r;) A(e, "Unexpected close tag");
				if (t < 0) A(e, "Unmatched closing tag: " + e.tagName), e.textNode += "</" + e.tagName + ">", e.state = w.TEXT;
				else {
					e.tagName = n;
					for (var i = e.tags.length; i-- > t;) {
						var a = e.tag = e.tags.pop();
						e.tagName = e.tag.name, E(e, "onclosetag", e.tagName);
						var o = {};
						for (var s in a.ns) o[s] = a.ns[s];
						var c = e.tags[e.tags.length - 1] || e;
						e.opt.xmlns && a.ns !== c.ns && Object.keys(a.ns).forEach(function(t) {
							var n = a.ns[t];
							E(e, "onclosenamespace", {
								prefix: t,
								uri: n
							});
						});
					}
					t === 0 && (e.closedRoot = !0), e.tagName = e.attribValue = e.attribName = "", e.attribList.length = 0, e.state = w.TEXT;
				}
			}
		}
		function fe(e) {
			var t = e.entity, n = t.toLowerCase(), r, i = "";
			return e.ENTITIES[t] ? e.ENTITIES[t] : e.ENTITIES[n] ? e.ENTITIES[n] : (t = n, t.charAt(0) === "#" && (t.charAt(1) === "x" ? (t = t.slice(2), r = parseInt(t, 16), i = r.toString(16)) : (t = t.slice(1), r = parseInt(t, 10), i = r.toString(10))), t = t.replace(/^0+/, ""), isNaN(r) || i.toLowerCase() !== t || r < 0 || r > 1114111 ? (A(e, "Invalid character entity"), "&" + e.entity + ";") : String.fromCodePoint(r));
		}
		function pe(e, t) {
			t === "<" ? (e.state = w.OPEN_WAKA, e.startTagPosition = e.position) : b(t) || (A(e, "Non-whitespace before first tag."), e.textNode = t, e.state = w.TEXT);
		}
		function j(e, t) {
			var n = "";
			return t < e.length && (n = e.charAt(t)), n;
		}
		function me(t) {
			var n = this;
			if (this.error) throw this.error;
			if (n.closed) return k(n, "Cannot write after close. Assign an onready handler.");
			if (t === null) return oe(n);
			typeof t == "object" && (t = t.toString());
			for (var i = 0, a = ""; a = j(t, i++), n.c = a, a;) switch (n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++), n.state) {
				case w.BEGIN:
					if (n.state = w.BEGIN_WHITESPACE, a === "﻿") continue;
					pe(n, a);
					continue;
				case w.BEGIN_WHITESPACE:
					pe(n, a);
					continue;
				case w.TEXT:
					if (n.sawRoot && !n.closedRoot) {
						for (var o = i - 1; a && a !== "<" && a !== "&";) a = j(t, i++), a && n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++);
						n.textNode += t.substring(o, i - 1);
					}
					a === "<" && !(n.sawRoot && n.closedRoot && !n.strict) ? (n.state = w.OPEN_WAKA, n.startTagPosition = n.position) : (b(a) || n.sawRoot && !n.closedRoot || A(n, "Text data outside of root node."), a === "&" ? n.state = w.TEXT_ENTITY : n.textNode += a);
					continue;
				case w.SCRIPT:
					a === "<" ? n.state = w.SCRIPT_ENDING : n.script += a;
					continue;
				case w.SCRIPT_ENDING:
					a === "/" ? n.state = w.CLOSE_TAG : (n.script += "<" + a, n.state = w.SCRIPT);
					continue;
				case w.OPEN_WAKA:
					if (a === "!") n.state = w.SGML_DECL, n.sgmlDecl = "";
					else if (!b(a)) if (C(g, a)) n.state = w.OPEN_TAG, n.tagName = a;
					else if (a === "/") n.state = w.CLOSE_TAG, n.tagName = "";
					else if (a === "?") n.state = w.PROC_INST, n.procInstName = n.procInstBody = "";
					else {
						if (A(n, "Unencoded <"), n.startTagPosition + 1 < n.position) {
							var s = n.position - n.startTagPosition;
							a = Array(s).join(" ") + a;
						}
						n.textNode += "<" + a, n.state = w.TEXT;
					}
					continue;
				case w.SGML_DECL:
					if (n.sgmlDecl + a === "--") {
						n.state = w.COMMENT, n.comment = "", n.sgmlDecl = "";
						continue;
					}
					n.doctype && n.doctype !== !0 && n.sgmlDecl ? (n.state = w.DOCTYPE_DTD, n.doctype += "<!" + n.sgmlDecl + a, n.sgmlDecl = "") : (n.sgmlDecl + a).toUpperCase() === d ? (E(n, "onopencdata"), n.state = w.CDATA, n.sgmlDecl = "", n.cdata = "") : (n.sgmlDecl + a).toUpperCase() === f ? (n.state = w.DOCTYPE, (n.doctype || n.sawRoot) && A(n, "Inappropriately located doctype declaration"), n.doctype = "", n.sgmlDecl = "") : a === ">" ? (E(n, "onsgmldeclaration", n.sgmlDecl), n.sgmlDecl = "", n.state = w.TEXT) : (x(a) && (n.state = w.SGML_DECL_QUOTED), n.sgmlDecl += a);
					continue;
				case w.SGML_DECL_QUOTED:
					a === n.q && (n.state = w.SGML_DECL, n.q = ""), n.sgmlDecl += a;
					continue;
				case w.DOCTYPE:
					a === ">" ? (n.state = w.TEXT, E(n, "ondoctype", n.doctype), n.doctype = !0) : (n.doctype += a, a === "[" ? n.state = w.DOCTYPE_DTD : x(a) && (n.state = w.DOCTYPE_QUOTED, n.q = a));
					continue;
				case w.DOCTYPE_QUOTED:
					n.doctype += a, a === n.q && (n.q = "", n.state = w.DOCTYPE);
					continue;
				case w.DOCTYPE_DTD:
					a === "]" ? (n.doctype += a, n.state = w.DOCTYPE) : a === "<" ? (n.state = w.OPEN_WAKA, n.startTagPosition = n.position) : x(a) ? (n.doctype += a, n.state = w.DOCTYPE_DTD_QUOTED, n.q = a) : n.doctype += a;
					continue;
				case w.DOCTYPE_DTD_QUOTED:
					n.doctype += a, a === n.q && (n.state = w.DOCTYPE_DTD, n.q = "");
					continue;
				case w.COMMENT:
					a === "-" ? n.state = w.COMMENT_ENDING : n.comment += a;
					continue;
				case w.COMMENT_ENDING:
					a === "-" ? (n.state = w.COMMENT_ENDED, n.comment = O(n.opt, n.comment), n.comment && E(n, "oncomment", n.comment), n.comment = "") : (n.comment += "-" + a, n.state = w.COMMENT);
					continue;
				case w.COMMENT_ENDED:
					a === ">" ? n.state = n.doctype && n.doctype !== !0 ? w.DOCTYPE_DTD : w.TEXT : (A(n, "Malformed comment"), n.comment += "--" + a, n.state = w.COMMENT);
					continue;
				case w.CDATA:
					for (var o = i - 1; a && a !== "]";) a = j(t, i++), a && n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++);
					n.cdata += t.substring(o, i - 1), a === "]" && (n.state = w.CDATA_ENDING);
					continue;
				case w.CDATA_ENDING:
					a === "]" ? n.state = w.CDATA_ENDING_2 : (n.cdata += "]" + a, n.state = w.CDATA);
					continue;
				case w.CDATA_ENDING_2:
					a === ">" ? (n.cdata && E(n, "oncdata", n.cdata), E(n, "onclosecdata"), n.cdata = "", n.state = w.TEXT) : a === "]" ? n.cdata += "]" : (n.cdata += "]]" + a, n.state = w.CDATA);
					continue;
				case w.PROC_INST:
					a === "?" ? n.state = w.PROC_INST_ENDING : b(a) ? n.state = w.PROC_INST_BODY : n.procInstName += a;
					continue;
				case w.PROC_INST_BODY:
					if (!n.procInstBody && b(a)) continue;
					a === "?" ? n.state = w.PROC_INST_ENDING : n.procInstBody += a;
					continue;
				case w.PROC_INST_ENDING:
					if (a === ">") {
						let e = {
							name: n.procInstName,
							body: n.procInstBody
						};
						T(n, e), E(n, "onprocessinginstruction", e), n.procInstName = n.procInstBody = "", n.state = w.TEXT;
					} else n.procInstBody += "?" + a, n.state = w.PROC_INST_BODY;
					continue;
				case w.OPEN_TAG:
					C(_, a) ? n.tagName += a : (se(n), a === ">" ? ue(n) : a === "/" ? n.state = w.OPEN_TAG_SLASH : (b(a) || A(n, "Invalid character in tag name"), n.state = w.ATTRIB));
					continue;
				case w.OPEN_TAG_SLASH:
					a === ">" ? (ue(n, !0), de(n)) : (A(n, "Forward-slash in opening tag not followed by >"), n.state = w.ATTRIB);
					continue;
				case w.ATTRIB:
					if (b(a)) continue;
					a === ">" ? ue(n) : a === "/" ? n.state = w.OPEN_TAG_SLASH : C(g, a) ? (n.attribName = a, n.attribValue = "", n.state = w.ATTRIB_NAME) : A(n, "Invalid attribute name");
					continue;
				case w.ATTRIB_NAME:
					a === "=" ? n.state = w.ATTRIB_VALUE : a === ">" ? (A(n, "Attribute without value"), n.attribValue = n.attribName, le(n), ue(n)) : b(a) ? n.state = w.ATTRIB_NAME_SAW_WHITE : C(_, a) ? n.attribName += a : A(n, "Invalid attribute name");
					continue;
				case w.ATTRIB_NAME_SAW_WHITE:
					if (a === "=") n.state = w.ATTRIB_VALUE;
					else if (b(a)) continue;
					else A(n, "Attribute without value"), n.tag.attributes[n.attribName] = "", n.attribValue = "", E(n, "onattribute", {
						name: n.attribName,
						value: ""
					}), n.attribName = "", a === ">" ? ue(n) : C(g, a) ? (n.attribName = a, n.state = w.ATTRIB_NAME) : (A(n, "Invalid attribute name"), n.state = w.ATTRIB);
					continue;
				case w.ATTRIB_VALUE:
					if (b(a)) continue;
					x(a) ? (n.q = a, n.state = w.ATTRIB_VALUE_QUOTED) : (n.opt.unquotedAttributeValues || k(n, "Unquoted attribute value"), n.state = w.ATTRIB_VALUE_UNQUOTED, n.attribValue = a);
					continue;
				case w.ATTRIB_VALUE_QUOTED:
					if (a !== n.q) {
						a === "&" ? n.state = w.ATTRIB_VALUE_ENTITY_Q : n.attribValue += a;
						continue;
					}
					le(n), n.q = "", n.state = w.ATTRIB_VALUE_CLOSED;
					continue;
				case w.ATTRIB_VALUE_CLOSED:
					b(a) ? n.state = w.ATTRIB : a === ">" ? ue(n) : a === "/" ? n.state = w.OPEN_TAG_SLASH : C(g, a) ? (A(n, "No whitespace between attributes"), n.attribName = a, n.attribValue = "", n.state = w.ATTRIB_NAME) : A(n, "Invalid attribute name");
					continue;
				case w.ATTRIB_VALUE_UNQUOTED:
					if (!S(a)) {
						a === "&" ? n.state = w.ATTRIB_VALUE_ENTITY_U : n.attribValue += a;
						continue;
					}
					le(n), a === ">" ? ue(n) : n.state = w.ATTRIB;
					continue;
				case w.CLOSE_TAG:
					if (n.tagName) a === ">" ? de(n) : C(_, a) ? n.tagName += a : n.script ? (n.script += "</" + n.tagName + a, n.tagName = "", n.state = w.SCRIPT) : (b(a) || A(n, "Invalid tagname in closing tag"), n.state = w.CLOSE_TAG_SAW_WHITE);
					else {
						if (b(a)) continue;
						ee(g, a) ? n.script ? (n.script += "</" + a, n.state = w.SCRIPT) : A(n, "Invalid tagname in closing tag.") : n.tagName = a;
					}
					continue;
				case w.CLOSE_TAG_SAW_WHITE:
					if (b(a)) continue;
					a === ">" ? de(n) : A(n, "Invalid characters in closing tag");
					continue;
				case w.TEXT_ENTITY:
				case w.ATTRIB_VALUE_ENTITY_Q:
				case w.ATTRIB_VALUE_ENTITY_U:
					var c, l;
					switch (n.state) {
						case w.TEXT_ENTITY:
							c = w.TEXT, l = "textNode";
							break;
						case w.ATTRIB_VALUE_ENTITY_Q:
							c = w.ATTRIB_VALUE_QUOTED, l = "attribValue";
							break;
						case w.ATTRIB_VALUE_ENTITY_U: c = w.ATTRIB_VALUE_UNQUOTED, l = "attribValue";
					}
					if (a === ";") {
						var u = fe(n);
						n.opt.unparsedEntities && !Object.values(e.XML_ENTITIES).includes(u) ? ((n.entityCount += 1) > n.opt.maxEntityCount && k(n, "Parsed entity count exceeds max entity count"), (n.entityDepth += 1) > n.opt.maxEntityDepth && k(n, "Parsed entity depth exceeds max entity depth"), n.entity = "", n.state = c, n.write(u), --n.entityDepth) : (n[l] += u, n.entity = "", n.state = c);
					} else C(n.entity.length ? y : v, a) ? n.entity += a : (A(n, "Invalid character in entity name"), n[l] += "&" + n.entity + a, n.entity = "", n.state = c);
					continue;
				default: throw Error(n, "Unknown state: " + n.state);
			}
			return n.position >= n.bufferCheckPosition && r(n), n;
		}
		/* istanbul ignore next */
		String.fromCodePoint || (function() {
			var e = String.fromCharCode, t = Math.floor, n = function() {
				var n = 16384, r = [], i, a, o = -1, s = arguments.length;
				if (!s) return "";
				for (var c = ""; ++o < s;) {
					var l = Number(arguments[o]);
					if (!isFinite(l) || l < 0 || l > 1114111 || t(l) !== l) throw RangeError("Invalid code point: " + l);
					l <= 65535 ? r.push(l) : (l -= 65536, i = (l >> 10) + 55296, a = l % 1024 + 56320, r.push(i, a)), (o + 1 === s || r.length > n) && (c += e.apply(null, r), r.length = 0);
				}
				return c;
			};
			/* istanbul ignore next */
			Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
				value: n,
				configurable: !0,
				writable: !0
			}) : String.fromCodePoint = n;
		})();
	})(e === void 0 ? n.sax = {} : e);
})))(), 1), ea = [
	1779033703,
	3144134277,
	1013904242,
	2773480762,
	1359893119,
	2600822924,
	528734635,
	1541459225
], ta = Int32Array.from([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
async function na(e) {
	let { stream: t, signal: n } = e, r = ia(), i = /* @__PURE__ */ new Uint8Array(64), a = 0, o = 0, s = t.getReader();
	try {
		for (;;) {
			if (n?.aborted) throw n.reason;
			let { done: e, value: t } = await s.read();
			if (e) break;
			o += t.length;
			let c = 0;
			if (a > 0) {
				let e = Math.min(64 - a, t.length);
				if (i.set(t.subarray(0, e), a), a += e, c = e, a < 64) continue;
				r.compress({
					block: i,
					at: 0
				}), a = 0;
			}
			for (; c + 64 <= t.length; c += 64) r.compress({
				block: t,
				at: c
			});
			i.set(t.subarray(c), 0), a = t.length - c;
		}
	} catch (e) {
		throw await s.cancel(e).catch(() => void 0), e;
	} finally {
		s.releaseLock();
	}
	for (let e of ra({
		pending: i.subarray(0, a),
		totalBytes: o
	})) r.compress({
		block: e,
		at: 0
	});
	return Array.from(r.state, (e) => (e >>> 0).toString(16).padStart(8, "0")).join("");
}
function ra(e) {
	let { pending: t, totalBytes: n } = e, r = t.length < 56 ? 1 : 2, i = new Uint8Array(r * 64);
	i.set(t, 0), i[t.length] = 128;
	let a = new DataView(i.buffer), o = Math.floor(n / 536870912), s = n * 8 >>> 0;
	return a.setUint32(i.length - 8, o, !1), a.setUint32(i.length - 4, s, !1), r === 1 ? [i] : [i.subarray(0, 64), i.subarray(64)];
}
function ia() {
	let e = Int32Array.from(ea), t = /* @__PURE__ */ new Int32Array(64);
	return {
		state: e,
		compress: function({ block: n, at: r }) {
			for (let e = 0; e < 16; e++) {
				let i = r + e * 4;
				t[e] = n[i] << 24 | n[i + 1] << 16 | n[i + 2] << 8 | n[i + 3];
			}
			for (let e = 16; e < 64; e++) {
				let n = t[e - 15], r = t[e - 2], i = aa(n, 7) ^ aa(n, 18) ^ n >>> 3, a = aa(r, 17) ^ aa(r, 19) ^ r >>> 10;
				t[e] = t[e - 16] + i + t[e - 7] + a | 0;
			}
			let i = e[0], a = e[1], o = e[2], s = e[3], c = e[4], l = e[5], u = e[6], d = e[7];
			for (let e = 0; e < 64; e++) {
				let n = aa(c, 6) ^ aa(c, 11) ^ aa(c, 25), r = c & l ^ ~c & u, f = d + n + r + ta[e] + t[e] | 0, p = aa(i, 2) ^ aa(i, 13) ^ aa(i, 22), m = i & a ^ i & o ^ a & o;
				d = u, u = l, l = c, c = s + f | 0, s = o, o = a, a = i, i = f + p + m | 0;
			}
			e[0] = e[0] + i | 0, e[1] = e[1] + a | 0, e[2] = e[2] + o | 0, e[3] = e[3] + s | 0, e[4] = e[4] + c | 0, e[5] = e[5] + l | 0, e[6] = e[6] + u | 0, e[7] = e[7] + d | 0;
		}
	};
}
function aa(e, t) {
	return e >>> t | e << 32 - t;
}
var oa = {
	lowercase: !1,
	trim: !1,
	normalize: !1,
	position: !1,
	xmlns: !0
};
function sa() {
	let e = /* @__PURE__ */ new Map();
	function t(t) {
		e = ca({
			pending: e,
			...t
		});
	}
	function n(t) {
		let n = la({
			pending: e,
			batch: t.batch
		});
		return e = n.pending, n.batch;
	}
	return {
		register: t,
		resolve: n
	};
}
function ca(e) {
	let { pending: t, parentId: n, child: r } = e;
	return new Map(t).set(n, [...t.get(n) ?? [], r]);
}
function la(e) {
	let { pending: t, batch: n } = e;
	if (t.size === 0) return {
		pending: t,
		batch: n
	};
	let r = new Map(t);
	for (let e of n) {
		let t = r.get(e.id);
		t && t.length !== 0 && (e.children.push(...t), r.delete(e.id));
	}
	return {
		pending: r,
		batch: n
	};
}
function ua(e) {
	let { dialecteConfig: t, useCustomRecordsIds: n, hooks: r, importSession: i, perf: a = Cn } = e, o = sa(), s = {
		defaultNamespace: null,
		stack: [],
		recordsBatch: [],
		sawRoot: !1
	}, c = [], l = $i.parser(!0, oa), u = i?.recordTagNames && new Set(i.recordTagNames);
	l.onopentag = (e) => {
		c.push(da({
			node: e,
			state: s,
			dialecteConfig: t,
			useCustomRecordsIds: n
		}));
	}, l.ontext = (e) => {
		fa({
			text: e,
			state: s
		});
	}, l.oncdata = (e) => {
		pa({
			text: e,
			state: s
		});
	}, l.onclosetag = () => {
		ga({
			state: s,
			namespaceOf: c.pop(),
			hooks: r,
			importSession: i,
			sessionTags: u,
			pendingChildren: o,
			dialecteConfig: t,
			perf: a
		});
	}, l.onerror = xa;
	function d() {
		let e = s.recordsBatch;
		return s.recordsBatch = [], o.resolve({ batch: e });
	}
	function f() {
		return s.recordsBatch.length;
	}
	return {
		parser: l,
		drainBatch: d,
		getSize: f
	};
}
function da(e) {
	let { node: t, state: n, dialecteConfig: r, useCustomRecordsIds: i } = e, a = Sa(t);
	n.stack.length === 0 && (n.sawRoot && d("PARSE_ERROR", {
		detail: `XML parsing error: a second root element <${t.name}> after the root was closed`,
		meta: {
			reason: "second-root",
			tagName: t.name
		}
	}), n.sawRoot = !0), n.defaultNamespace ||= Ca({
		element: t,
		defaultNamespace: r.namespaces.default,
		rootElementName: r.rootElementName
	});
	let o = n.defaultNamespace, s = wa({
		element: t,
		defaultNamespace: o
	}), c = ka({
		attributes: t.attributes,
		useCustomRecordsIds: i,
		tagName: a
	}), l = Aa({
		attributes: t.attributes,
		useCustomRecordsIds: i
	});
	Ea({
		attributes: t.attributes,
		tagName: a
	});
	function u(e) {
		return Da({
			node: t,
			prefix: e,
			documentDefault: o
		});
	}
	let f = {
		id: c,
		tagName: a,
		namespace: s,
		attributes: fe({
			dialecteConfig: r,
			attributes: Ta(l),
			namespaceOf: u
		}),
		value: "",
		parent: Oa(n.stack),
		children: []
	};
	return n.stack.push(f), u;
}
function fa(e) {
	let { state: t } = e;
	pa({
		text: C({ text: e.text }),
		state: t
	});
}
function pa(e) {
	let { text: t, state: n } = e;
	t && n.stack.length > 0 && (n.stack[n.stack.length - 1].value += t);
}
function ma(e) {
	let { record: t } = e, n = Vr({ record: t });
	if (!n) return;
	let r = Ur({
		place: n,
		element: `<${t.tagName}>`
	});
	ha({
		character: n.character,
		where: r
	});
}
function ha(e) {
	let { character: t, where: n } = e;
	d("PARSE_ERROR", {
		detail: `XML parsing error: ${n} holds ${t}, a character XML does not allow (as written or as a character reference)`,
		meta: {
			reason: "not-xml-character",
			character: t
		}
	});
}
function ga(e) {
	let { state: t, namespaceOf: n, hooks: r, importSession: i, sessionTags: a, pendingChildren: o, dialecteConfig: s, perf: c = Cn } = e, l = t.stack.pop();
	if (!l) return;
	let u = c.time("import::standardize", () => L({
		dialecteConfig: s,
		hooks: r,
		namespaceOf: n,
		parentRecord: t.stack.at(-1),
		record: l
	})), d = i?.beforeImportRecord, f = d && (!a || a.has(u.tagName)) ? _a({ record: u }) : void 0, p = d && f ? c.time("import::hooks.record", () => d({
		record: u,
		ancestry: t.stack,
		parsedAttributes: l.attributes
	})) : void 0, m = typeof p == "object" && p ? p : u;
	ma({ record: m }), f && va({
		kept: f,
		record: m
	});
	let h = t.stack[t.stack.length - 1];
	h ? h.children.push({
		id: m.id,
		tagName: m.tagName
	}) : m.parent && o.register({
		parentId: m.parent.id,
		child: {
			id: m.id,
			tagName: m.tagName
		}
	}), t.recordsBatch.push(m);
}
function _a(e) {
	let { record: t } = e;
	return {
		id: t.id,
		tagName: t.tagName,
		namespace: {
			uri: t.namespace.uri,
			prefix: t.namespace.prefix
		},
		parent: t.parent && {
			id: t.parent.id,
			tagName: t.parent.tagName
		},
		children: t.children.map((e) => ({
			id: e.id,
			tagName: e.tagName
		}))
	};
}
function va(e) {
	let { kept: t, record: n } = e, r = ya({
		handed: t,
		replacement: n
	});
	r && d("IMPORT_FAILED", {
		detail: `The import session changed <${t.tagName}> ${t.id}: another ${r}. A record handed back, or changed in place, keeps the id, tag name, namespace, parent and children of the one handed`,
		meta: {
			reason: "session-replacement-changes-record",
			field: r
		}
	});
}
function ya(e) {
	let { handed: t, replacement: n } = e;
	if (n.id !== t.id) return "id";
	if (n.tagName !== t.tagName) return "tagName";
	if (n.namespace?.uri !== t.namespace?.uri || n.namespace?.prefix !== t.namespace?.prefix) return "namespace";
	if (n.parent?.id !== t.parent?.id || n.parent?.tagName !== t.parent?.tagName) return "parent";
	if (!ba({
		handed: t.children,
		replacement: n.children
	})) return "children";
}
function ba(e) {
	let { handed: t, replacement: n } = e;
	return !n || n.length !== t.length ? !1 : t.every((e, t) => e.id === n[t]?.id && e.tagName === n[t]?.tagName);
}
function xa(e) {
	d("PARSE_ERROR", {
		detail: `XML parsing error: ${e.message}`,
		meta: {
			reason: "malformed-xml",
			parser: e.message
		}
	});
}
function Sa(e) {
	return e.local;
}
function Ca(e) {
	let { element: t, defaultNamespace: n, rootElementName: r } = e;
	return N(t.name === r, { detail: `Expected root element <${r}>, got <${t.name}>` }), t.attributes?.xmlns?.value ? {
		prefix: "",
		uri: t.attributes.xmlns.value
	} : n;
}
function wa(e) {
	let { element: t, defaultNamespace: n } = e;
	if (t.prefix) return {
		prefix: t.prefix,
		uri: t.uri
	};
	let r = t.ns[""];
	return r === void 0 ? n : {
		prefix: "",
		uri: r
	};
}
function Ta(e) {
	return e.filter((e) => e.prefix !== "xmlns").map((e) => {
		let t = e.prefix && e.uri ? {
			prefix: e.prefix,
			uri: e.uri
		} : void 0;
		return {
			name: t ? e.local : e.name,
			value: e.value,
			...t && { namespace: t }
		};
	});
}
function Ea(e) {
	let { attributes: t, tagName: n } = e;
	for (let e of Object.values(t)) {
		if (e.prefix !== "xmlns") continue;
		let t = zr({ text: e.value });
		t && ha({
			character: t,
			where: `The attribute ${e.name} of <${n}>`
		});
	}
}
function Da(e) {
	let { node: t, prefix: n, documentDefault: r } = e, i = t.ns[n];
	return i !== void 0 || n !== "" ? i : r.uri;
}
function Oa(e) {
	if (e.length === 0) return null;
	let t = e[e.length - 1];
	return t ? {
		id: t.id,
		tagName: t.tagName
	} : null;
}
function ka(e) {
	let { attributes: t, useCustomRecordsIds: n, tagName: r } = e, i = t[E];
	if (!n || !i || !i.value) return crypto.randomUUID();
	let a = zr({ text: i.value });
	return a && ha({
		character: a,
		where: `The attribute ${E} of <${r}>`
	}), i.value;
}
function Aa(e) {
	let { attributes: t, useCustomRecordsIds: n } = e;
	return n ? Object.values(t).filter((e) => e.name !== E) : Object.values(t);
}
async function ja(e, t = {}) {
	let { file: n, perf: r = Cn } = e, i = e.reporter ? void 0 : Ui({
		totalBytes: n.size,
		listener: t.onProgress,
		perf: r
	}), a = e.reporter ?? i;
	try {
		return await Ma({
			...e,
			reporter: a
		}, t);
	} finally {
		i?.close();
	}
}
async function Ma(e, t) {
	let { documentId: n, configKey: r, store: i, config: a, useCustomRecordsIds: o = !1, chunkOptions: s, hooks: c, perf: l = Cn, reporter: u } = e, { file: d } = e;
	if (N(Ai({ extensions: a.io.supportedFileExtensions }).some((e) => d.name.toLowerCase().endsWith(e)), {
		key: "ASSERTION_FAILED",
		detail: `Unsupported file type: ${d.name}`
	}), d.size === 0) return {
		documentId: n,
		recordCount: 0,
		diagnostics: []
	};
	let f = await Pa({
		file: d,
		hooks: c,
		signal: t.signal,
		perf: l
	}), p = c?.beforeImport;
	if (p) {
		let e = p(await d.text());
		d = new File([e], d.name, { type: d.type });
	}
	let m = s?.chunkSize ?? 32768, h = s?.batchSize ?? 2e3, g = Na({
		hooks: c,
		documentId: n,
		configKey: r,
		contentHash: f
	}), _ = ua({
		dialecteConfig: a,
		useCustomRecordsIds: o,
		hooks: c,
		importSession: g,
		perf: l
	}), v = await Fa({
		file: d,
		sax: _,
		store: i,
		documentId: n,
		chunkSize: m,
		batchSize: h,
		perf: l,
		control: t,
		reporter: u
	}), { recordDelta: y, diagnostics: b } = await Ia({
		importSession: g,
		store: i,
		documentId: n,
		file: d,
		perf: l,
		signal: t.signal,
		reporter: u
	});
	return {
		documentId: n,
		recordCount: v + y,
		diagnostics: b
	};
}
function Na(e) {
	let { hooks: t, documentId: n, configKey: r, contentHash: i } = e;
	return t?.createImportSession?.({
		documentId: n,
		configKey: r,
		...i !== void 0 && { contentHash: i }
	});
}
async function Pa(e) {
	let { file: t, hooks: n, signal: r, perf: i } = e;
	if (n?.hashImportedFile) {
		Ha({
			signal: r,
			file: t
		}), i.start("import::hash");
		try {
			let e = await na({
				stream: t.stream(),
				signal: r
			});
			return Ha({
				signal: r,
				file: t
			}), e;
		} catch (e) {
			throw Ha({
				signal: r,
				file: t
			}), e;
		} finally {
			i.stop("import::hash");
		}
	}
}
async function Fa(e) {
	let { file: t, sax: n, store: r, documentId: i, chunkSize: a, batchSize: o, perf: s, control: c, reporter: l } = e, u = {
		sax: n,
		store: r,
		documentId: i,
		file: t,
		perf: s,
		control: c,
		reporter: l
	}, d = 0, f = 0, p = t.stream().getReader(), m = new TextDecoder(), h = /* @__PURE__ */ new Uint8Array(), g = !1;
	for (; !g;) {
		let e = await p.read();
		if (g = e.done, e.value) {
			let t = h.length === 0 ? e.value : Ua(h, e.value), r = 0;
			for (; r + a <= t.length;) {
				let e = s.time("import::decode", () => m.decode(t.subarray(r, r + a), { stream: !0 }));
				r += a, f += a, s.time("import::parse", () => n.parser.write(e)), d += await Wa({
					...u,
					threshold: o,
					bytesRead: f
				});
			}
			h = r < t.length ? t.slice(r) : /* @__PURE__ */ new Uint8Array();
		}
		if (g) {
			if (h.length > 0) {
				let e = s.time("import::decode", () => m.decode(h));
				f += h.length, s.time("import::parse", () => n.parser.write(e));
			}
			s.time("import::parse", () => n.parser.close()), d += await Wa({
				...u,
				threshold: 0,
				bytesRead: f
			});
		}
	}
	return d;
}
async function Ia(e) {
	let { importSession: t, store: n, documentId: r, file: i, perf: a, reporter: o } = e, s = e.signal ?? new AbortController().signal;
	if (Ha({
		signal: s,
		file: i
	}), o.tell({
		phase: "processing",
		step: gi
	}), !t?.afterImport) return {
		recordDelta: 0,
		diagnostics: []
	};
	let { creates: c, updates: l, deletes: u, diagnostics: d = [] } = await La({
		afterImport: t.afterImport,
		file: i,
		perf: a,
		signal: s,
		reporter: o
	});
	Ha({
		signal: s,
		file: i
	}), za({
		diagnostics: d,
		creates: c,
		updates: l,
		reporter: o
	});
	let f = (c?.length ?? 0) + (l?.length ?? 0) + (u?.length ?? 0);
	if (f > 0) {
		Ha({
			signal: s,
			file: i
		}), o.tell({
			phase: "applying",
			done: 0,
			total: f
		}), a.start("import::writes.after");
		try {
			await n.writeSession(r, {
				creates: c,
				updates: l,
				deletes: u
			}, { onProgress: function(e) {
				o.tell({
					phase: "applying",
					...e
				});
			} });
		} finally {
			a.stop("import::writes.after");
		}
		o.tell({
			phase: "applying",
			done: f,
			total: f
		});
	}
	return {
		recordDelta: (c?.length ?? 0) - (u?.length ?? 0),
		diagnostics: d
	};
}
async function La(e) {
	let { afterImport: t, file: n, perf: r, signal: i, reporter: a } = e, o = {
		report: function(e) {
			i.aborted || a.tell({
				phase: "processing",
				...Ra({ step: e })
			});
		},
		signal: i
	};
	r.start("import::hooks.after");
	try {
		return await t(o);
	} catch (e) {
		throw Ha({
			signal: i,
			file: n
		}), e;
	} finally {
		r.stop("import::hooks.after");
	}
}
function Ra(e) {
	let { step: t, done: n, total: r } = e.step;
	return {
		step: String(t),
		...typeof n == "number" && { done: n },
		...typeof r == "number" && { total: r }
	};
}
function za(e) {
	let { diagnostics: t, creates: n = [], updates: r = [], reporter: i } = e, a = t.length + n.length + r.length, o = 0;
	i.tell({
		phase: "checking",
		done: o,
		total: a
	});
	for (let e = 0; e < t.length; e += hi) {
		let n = t.slice(e, e + hi);
		Ba({
			diagnostics: n,
			offset: e
		}), o += n.length, i.tell({
			phase: "checking",
			done: o,
			total: a
		});
	}
	for (let e = 0; e < n.length; e += hi) {
		let t = n.slice(e, e + hi);
		Va({ creates: t }), o += t.length, i.tell({
			phase: "checking",
			done: o,
			total: a
		});
	}
	for (let e = 0; e < r.length; e += hi) {
		let t = r.slice(e, e + hi);
		Va({ updates: t }), o += t.length, i.tell({
			phase: "checking",
			done: o,
			total: a
		});
	}
}
function Ba(e) {
	let { diagnostics: t, offset: n } = e;
	try {
		Gt({ value: t });
	} catch (e) {
		let r = `among the diagnostics ${n}-${n + t.length - 1}`;
		d("STORE_VALUE_NOT_JSON", {
			detail: `A diagnostic of the import session: ${ye(e)?.detail ?? String(e)} (${r})`,
			cause: e instanceof Error ? e : void 0
		});
	}
}
function Va(e) {
	let { creates: t = [], updates: n = [] } = e;
	for (let e of t) Br({ record: e });
	for (let e of n) Br({ record: {
		...e,
		id: e.recordId
	} });
}
function Ha(e) {
	let { signal: t, file: n } = e;
	t?.aborted && d("IMPORT_ABORTED", {
		detail: `The import of "${n.name}" was aborted`,
		meta: { fileName: n.name }
	});
}
function Ua(e, t) {
	let n = new Uint8Array(e.length + t.length);
	return n.set(e), n.set(t, e.length), n;
}
async function Wa(e) {
	let { sax: t, store: n, documentId: r, file: i, threshold: a, perf: o, control: s, reporter: c, bytesRead: l } = e;
	if (t.getSize() < a) return 0;
	Ha({
		signal: s.signal,
		file: i
	}), o.start("import::insert");
	let u;
	try {
		let e = t.drainBatch();
		await n.bulkWrite(r, { creates: e }), u = e.length;
	} finally {
		o.stop("import::insert");
	}
	return c.tell({
		phase: "storing",
		bytesRead: l
	}), u;
}
async function Ga(e, t = {}) {
	let { runtime: n, file: r, options: i, writeId: a } = e, o = e.perf ?? Tn({
		enabled: n.perf ?? !1,
		timeline: !1
	});
	Ha({
		signal: t.signal,
		file: r
	});
	let { configKey: s, config: c } = An({
		configs: n.configs,
		defaultConfigKey: n.defaultConfigKey,
		configKey: i?.configKey
	}), l = {
		id: crypto.randomUUID(),
		...Ka({
			file: r,
			path: i?.path,
			config: c
		}),
		configKey: s,
		createdAt: Date.now(),
		metadata: i?.metadata,
		status: "importing",
		writeId: a,
		...i?.path !== void 0 && { path: i.path }
	}, u = Ui({
		totalBytes: r.size,
		listener: t.onProgress,
		perf: o
	});
	o.start("import");
	let d;
	try {
		d = await qa({
			...e,
			control: t,
			registered: l,
			config: c,
			perf: o,
			reporter: u
		});
	} catch (e) {
		throw ye(e) ? e : f("IMPORT_FAILED", {
			detail: e instanceof Error ? e.message : String(e),
			cause: e instanceof Error ? e : void 0
		});
	} finally {
		u.close(), o.stop("import");
	}
	return {
		...d,
		...n.perf && { perf: o.snapshot() }
	};
}
function Ka(e) {
	let { file: t, path: n, config: r } = e, i = Ai({ extensions: r.io.supportedFileExtensions });
	return n === void 0 ? {
		name: t.name.replace(/\.[^.]+$/, "") || "untitled",
		extension: t.name.includes(".") ? `.${t.name.split(".").pop()}` : i[0]
	} : ji({
		path: n,
		extensions: i
	});
}
async function qa(e) {
	let { store: t, runtime: n, file: r, options: i, control: a, registered: o, config: s, perf: c, reporter: l } = e;
	c.start("import::register");
	try {
		await t.registerDocument(o);
	} finally {
		c.stop("import::register");
	}
	try {
		let e = await ja({
			file: r,
			documentId: o.id,
			configKey: o.configKey,
			store: t,
			config: s,
			useCustomRecordsIds: i?.useCustomRecordsIds,
			chunkOptions: i?.chunkOptions,
			hooks: n.hooks,
			perf: c,
			reporter: l
		}, a);
		Ha({
			signal: a.signal,
			file: r
		}), l.tell({ phase: "finishing" }), c.start("import::finalize");
		try {
			await t.getDocument(o.id) || d("DOCUMENT_NOT_REGISTERED", {
				detail: `Document "${o.id}" of "${r.name}" was removed while it imported`,
				meta: { documentId: o.id }
			}), await t.markReady(o.id);
		} finally {
			c.stop("import::finalize");
		}
		return {
			record: {
				...o,
				status: "ready"
			},
			recordCount: e.recordCount,
			diagnostics: e.diagnostics
		};
	} catch (e) {
		throw await Ja({
			store: t,
			documentId: o.id
		}), e;
	}
}
async function Ja(e) {
	let { store: t, documentId: n } = e;
	try {
		await t.removeDocument(n);
	} catch {}
}
var Ya = {
	import: "IMPORT_FAILED",
	export: "ASSERTION_FAILED"
};
function Xa(e) {
	let { runtime: t, storeName: n, operation: r } = e;
	return t || d(Ya[r], { detail: `Store "${n}" has no dialecte to ${r} with: build it with a runtime` }), t;
}
function Za(e, t) {
	return e.id < t.id ? -1 : +(e.id > t.id);
}
function Qa(e) {
	return $a({ value: e.first }) === $a({ value: e.second });
}
function $a(e) {
	return JSON.stringify(e.value, function(e, t) {
		return typeof t != "object" || !t || Array.isArray(t) ? t : Object.fromEntries(Object.entries(t).sort(function([e], [t]) {
			return e < t ? -1 : +(e > t);
		}));
	});
}
//#endregion
//#region node_modules/.pnpm/@dialecte+core@0.24.0/node_modules/@dialecte/core/dist/dialecte-Ch2et_QW.js
var eo = {};
function to() {
	return {};
}
function no(e) {
	let { id: t, version: n, configs: r, defaultConfigKey: i, extensions: a, createHooks: o } = e;
	if (!Object.hasOwn(r, i)) throw f("UNKNOWN_CONFIG_KEY", {
		detail: `Dialecte "${t}" names "${i}" as its default config, which is none of its configs: ${Object.keys(r).join(", ") || "(none)"}.`,
		meta: {
			id: t,
			defaultConfigKey: i,
			configKeys: Object.keys(r)
		}
	});
	return Object.freeze({
		id: t,
		version: n,
		configs: r,
		defaultConfigKey: i,
		extensions: a ?? eo,
		createHooks: o ?? to
	});
}
async function ro(e) {
	let { store: t, isRunning: n } = e, r = await t.getDocuments();
	for (let e of r) e.status === "importing" && (await n?.(e) || (await t.getDocument(e.id))?.status === "importing" && await t.removeDocument(e.id));
}
function io(e) {
	let { held: t, registered: n } = e;
	return !t || !n || t.status !== "importing" ? !1 : t.id === n.id && t.writeId === n.writeId && t.createdAt === n.createdAt;
}
var ao = "dialecte:local-open:", oo = "dialecte:local-import:", so = "writes:", co = "engine", lo = Nt(), uo = jt(), fo = /* @__PURE__ */ new Map(), po = {
	primaryKey: "id",
	indexes: ["tagName"],
	compoundIndexes: [],
	arrayIndexes: []
}, mo = /* @__PURE__ */ Dt((/* @__PURE__ */ Tt(((e, t, n) => {
	((n, r) => {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self).Dexie = r();
	})(n, function() {
		var e = function(t, n) {
			return (e = Object.setPrototypeOf || ({ __proto__: [] } instanceof Array ? function(e, t) {
				e.__proto__ = t;
			} : function(e, t) {
				for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
			}))(t, n);
		}, t = function() {
			return (t = Object.assign || function(e) {
				for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
				return e;
			}).apply(this, arguments);
		};
		function n(e, t, n) {
			if (n || arguments.length === 2) for (var r, i = 0, a = t.length; i < a; i++) !r && i in t || ((r ||= Array.prototype.slice.call(t, 0, i))[i] = t[i]);
			return e.concat(r || Array.prototype.slice.call(t));
		}
		var r = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, i = Object.keys, a = Array.isArray;
		function o(e, t) {
			return typeof t == "object" && i(t).forEach(function(n) {
				e[n] = t[n];
			}), e;
		}
		typeof Promise > "u" || r.Promise || (r.Promise = Promise);
		var s = Object.getPrototypeOf, c = {}.hasOwnProperty;
		function l(e, t) {
			return c.call(e, t);
		}
		function u(e, t) {
			typeof t == "function" && (t = t(s(e))), (typeof Reflect > "u" ? i : Reflect.ownKeys)(t).forEach(function(n) {
				f(e, n, t[n]);
			});
		}
		var d = Object.defineProperty;
		function f(e, t, n, r) {
			d(e, t, o(n && l(n, "get") && typeof n.get == "function" ? {
				get: n.get,
				set: n.set,
				configurable: !0
			} : {
				value: n,
				configurable: !0,
				writable: !0
			}, r));
		}
		function p(e) {
			return { from: function(t) {
				return e.prototype = Object.create(t.prototype), f(e.prototype, "constructor", e), { extend: u.bind(null, e.prototype) };
			} };
		}
		var m = Object.getOwnPropertyDescriptor, h = [].slice;
		function g(e, t, n) {
			return h.call(e, t, n);
		}
		function _(e, t) {
			return t(e);
		}
		function v(e) {
			if (!e) throw Error("Assertion Failed");
		}
		function y(e) {
			r.setImmediate ? setImmediate(e) : setTimeout(e, 0);
		}
		function b(e, t) {
			if (typeof t == "string" && l(e, t)) return e[t];
			if (!t) return e;
			if (typeof t != "string") {
				for (var n = [], r = 0, i = t.length; r < i; ++r) {
					var a = b(e, t[r]);
					n.push(a);
				}
				return n;
			}
			var o, s = t.indexOf(".");
			return s === -1 || (o = e[t.substr(0, s)]) == null ? void 0 : b(o, t.substr(s + 1));
		}
		function x(e, t, n) {
			if (e && t !== void 0 && !("isFrozen" in Object && Object.isFrozen(e))) if (typeof t != "string" && "length" in t) {
				v(typeof n != "string" && "length" in n);
				for (var r = 0, i = t.length; r < i; ++r) x(e, t[r], n[r]);
			} else {
				var o = t.indexOf(".");
				if (o !== -1) {
					var s = t.substr(0, o), o = t.substr(o + 1);
					if (o === "") n === void 0 ? a(e) && !isNaN(parseInt(s)) ? e.splice(s, 1) : delete e[s] : e[s] = n;
					else {
						var c = e[s];
						if (!c || !l(e, s)) {
							if (n === void 0) return;
							c = e[s] = {};
						}
						x(c, o, n);
					}
				} else n === void 0 ? a(e) && !isNaN(parseInt(t)) ? e.splice(t, 1) : delete e[t] : e[t] = n;
			}
		}
		function S(e) {
			var t, n = {};
			for (t in e) l(e, t) && (n[t] = e[t]);
			return n;
		}
		var C = [].concat;
		function ee(e) {
			return C.apply([], e);
		}
		var w = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(ee([
			8,
			16,
			32,
			64
		].map(function(e) {
			return [
				"Int",
				"Uint",
				"Float"
			].map(function(t) {
				return t + e + "Array";
			});
		}))).filter(function(e) {
			return r[e];
		}), te = new Set(w.map(function(e) {
			return r[e];
		})), ne = null;
		function re(e) {
			return ne = /* @__PURE__ */ new WeakMap(), e = function e(t) {
				if (!t || typeof t != "object") return t;
				var n = ne.get(t);
				if (n) return n;
				if (a(t)) {
					n = [], ne.set(t, n);
					for (var r = 0, i = t.length; r < i; ++r) n.push(e(t[r]));
				} else if (te.has(t.constructor)) n = t;
				else {
					var o, c = s(t);
					for (o in n = c === Object.prototype ? {} : Object.create(c), ne.set(t, n), t) l(t, o) && (n[o] = e(t[o]));
				}
				return n;
			}(e), ne = null, e;
		}
		var ie = {}.toString;
		function ae(e) {
			return ie.call(e).slice(8, -1);
		}
		var T = typeof Symbol < "u" ? Symbol.iterator : "@@iterator", E = typeof T == "symbol" ? function(e) {
			var t;
			return e != null && (t = e[T]) && t.apply(e);
		} : function() {
			return null;
		};
		function D(e, t) {
			t = e.indexOf(t), 0 <= t && e.splice(t, 1);
		}
		var O = {};
		function k(e) {
			var t, n, r, i;
			if (arguments.length === 1) {
				if (a(e)) return e.slice();
				if (this === O && typeof e == "string") return [e];
				if (i = E(e)) for (n = []; !(r = i.next()).done;) n.push(r.value);
				else {
					if (e == null || typeof (t = e.length) != "number") return [e];
					for (n = Array(t); t--;) n[t] = e[t];
				}
			} else for (t = arguments.length, n = Array(t); t--;) n[t] = arguments[t];
			return n;
		}
		var oe = typeof Symbol < "u" ? function(e) {
			return e[Symbol.toStringTag] === "AsyncFunction";
		} : function() {
			return !1;
		}, w = [
			"Unknown",
			"Constraint",
			"Data",
			"TransactionInactive",
			"ReadOnly",
			"Version",
			"NotFound",
			"InvalidState",
			"InvalidAccess",
			"Abort",
			"Timeout",
			"QuotaExceeded",
			"Syntax",
			"DataClone"
		], A = [
			"Modify",
			"Bulk",
			"OpenFailed",
			"VersionChange",
			"Schema",
			"Upgrade",
			"InvalidTable",
			"MissingAPI",
			"NoSuchDatabase",
			"InvalidArgument",
			"SubTransaction",
			"Unsupported",
			"Internal",
			"DatabaseClosed",
			"PrematureCommit",
			"ForeignAwait"
		].concat(w), se = {
			VersionChanged: "Database version changed by other database connection",
			DatabaseClosed: "Database has been closed",
			Abort: "Transaction aborted",
			TransactionInactive: "Transaction has already completed or failed",
			MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
		};
		function ce(e, t) {
			this.name = e, this.message = t;
		}
		function le(e, t) {
			return e + ". Errors: " + Object.keys(t).map(function(e) {
				return t[e].toString();
			}).filter(function(e, t, n) {
				return n.indexOf(e) === t;
			}).join("\n");
		}
		function ue(e, t, n, r) {
			this.failures = t, this.failedKeys = r, this.successCount = n, this.message = le(e, t);
		}
		function de(e, t) {
			this.name = "BulkError", this.failures = Object.keys(t).map(function(e) {
				return t[e];
			}), this.failuresByPos = t, this.message = le(e, this.failures);
		}
		p(ce).from(Error).extend({ toString: function() {
			return this.name + ": " + this.message;
		} }), p(ue).from(ce), p(de).from(ce);
		var fe = A.reduce(function(e, t) {
			return e[t] = t + "Error", e;
		}, {}), pe = ce, j = A.reduce(function(e, t) {
			var n = t + "Error";
			function r(e, r) {
				this.name = n, e ? typeof e == "string" ? (this.message = `${e}${r ? "\n " + r : ""}`, this.inner = r || null) : typeof e == "object" && (this.message = `${e.name} ${e.message}`, this.inner = e) : (this.message = se[t] || n, this.inner = null);
			}
			return p(r).from(pe), e[t] = r, e;
		}, {}), me = (j.Syntax = SyntaxError, j.Type = TypeError, j.Range = RangeError, w.reduce(function(e, t) {
			return e[t + "Error"] = j[t], e;
		}, {}));
		w = A.reduce(function(e, t) {
			return [
				"Syntax",
				"Type",
				"Range"
			].indexOf(t) === -1 && (e[t + "Error"] = j[t]), e;
		}, {});
		function M() {}
		function he(e) {
			return e;
		}
		function ge(e, t) {
			return e == null || e === he ? t : function(n) {
				return t(e(n));
			};
		}
		function _e(e, t) {
			return function() {
				e.apply(this, arguments), t.apply(this, arguments);
			};
		}
		function ve(e, t) {
			return e === M ? t : function() {
				var n = e.apply(this, arguments), r = (n !== void 0 && (arguments[0] = n), this.onsuccess), i = this.onerror, a = (this.onsuccess = null, this.onerror = null, t.apply(this, arguments));
				return r && (this.onsuccess = this.onsuccess ? _e(r, this.onsuccess) : r), i && (this.onerror = this.onerror ? _e(i, this.onerror) : i), a === void 0 ? n : a;
			};
		}
		function N(e, t) {
			return e === M ? t : function() {
				e.apply(this, arguments);
				var n = this.onsuccess, r = this.onerror;
				this.onsuccess = this.onerror = null, t.apply(this, arguments), n && (this.onsuccess = this.onsuccess ? _e(n, this.onsuccess) : n), r && (this.onerror = this.onerror ? _e(r, this.onerror) : r);
			};
		}
		function ye(e, t) {
			return e === M ? t : function() {
				var n = e.apply(this, arguments), r = (o(arguments[0], n), this.onsuccess), i = this.onerror, a = (this.onsuccess = null, this.onerror = null, t.apply(this, arguments));
				return r && (this.onsuccess = this.onsuccess ? _e(r, this.onsuccess) : r), i && (this.onerror = this.onerror ? _e(i, this.onerror) : i), n === void 0 ? a === void 0 ? void 0 : a : o(n, a);
			};
		}
		function be(e, t) {
			return e === M ? t : function() {
				return !1 !== t.apply(this, arguments) && e.apply(this, arguments);
			};
		}
		function xe(e, t) {
			return e === M ? t : function() {
				var n = e.apply(this, arguments);
				if (n && typeof n.then == "function") {
					for (var r = this, i = arguments.length, a = Array(i); i--;) a[i] = arguments[i];
					return n.then(function() {
						return t.apply(r, a);
					});
				}
				return t.apply(this, arguments);
			};
		}
		w.ModifyError = ue, w.DexieError = ce, w.BulkError = de;
		var Se = typeof location < "u" && /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
		function Ce(e) {
			Se = e;
		}
		var we = {}, Te = 100, Ee = typeof Promise > "u" ? [] : (A = Promise.resolve(), typeof crypto < "u" && crypto.subtle ? [
			Ee = crypto.subtle.digest("SHA-512", new Uint8Array([0])),
			s(Ee),
			A
		] : [
			A,
			s(A),
			A
		]), A = Ee[0], De = Ee[1], De = De && De.then, Oe = A && A.constructor, ke = !!Ee[2], Ae = function(e, t) {
			Le.push([e, t]), Me &&= (queueMicrotask(Ke), !1);
		}, je = !0, Me = !0, Ne = [], Pe = [], Fe = he, Ie = {
			id: "global",
			global: !0,
			ref: 0,
			unhandleds: [],
			onunhandled: M,
			pgp: !1,
			env: {},
			finalize: M
		}, P = Ie, Le = [], Re = 0, ze = [];
		function F(e) {
			if (typeof this != "object") throw TypeError("Promises must be constructed via new");
			this._listeners = [], this._lib = !1;
			var t = this._PSD = P;
			if (typeof e != "function") {
				if (e !== we) throw TypeError("Not a function");
				this._state = arguments[1], this._value = arguments[2], !1 === this._state && He(this, this._value);
			} else this._state = null, this._value = null, ++t.ref, function e(t, n) {
				try {
					n(function(n) {
						if (t._state === null) {
							if (n === t) throw TypeError("A promise cannot be resolved with itself.");
							var r = t._lib && qe();
							n && typeof n.then == "function" ? e(t, function(e, t) {
								n instanceof F ? n._then(e, t) : n.then(e, t);
							}) : (t._state = !0, t._value = n, Ue(t)), r && Je();
						}
					}, He.bind(null, t));
				} catch (e) {
					He(t, e);
				}
			}(this, e);
		}
		var Be = {
			get: function() {
				var e = P, t = et;
				function n(n, r) {
					var i = this, a = !e.global && (e !== P || t !== et), o = a && !it(), s = new F(function(t, s) {
						We(i, new Ve(ut(n, e, a, o), ut(r, e, a, o), t, s, e));
					});
					return this._consoleTask && (s._consoleTask = this._consoleTask), s;
				}
				return n.prototype = we, n;
			},
			set: function(e) {
				f(this, "then", e && e.prototype === we ? Be : {
					get: function() {
						return e;
					},
					set: Be.set
				});
			}
		};
		function Ve(e, t, n, r, i) {
			this.onFulfilled = typeof e == "function" ? e : null, this.onRejected = typeof t == "function" ? t : null, this.resolve = n, this.reject = r, this.psd = i;
		}
		function He(e, t) {
			var n, r;
			Pe.push(t), e._state === null && (n = e._lib && qe(), t = Fe(t), e._state = !1, e._value = t, r = e, Ne.some(function(e) {
				return e._value === r._value;
			}) || Ne.push(r), Ue(e), n) && Je();
		}
		function Ue(e) {
			var t = e._listeners;
			e._listeners = [];
			for (var n = 0, r = t.length; n < r; ++n) We(e, t[n]);
			var i = e._PSD;
			--i.ref || i.finalize(), Re === 0 && (++Re, Ae(function() {
				--Re == 0 && Ye();
			}, []));
		}
		function We(e, t) {
			if (e._state === null) e._listeners.push(t);
			else {
				var n = e._state ? t.onFulfilled : t.onRejected;
				if (n === null) return (e._state ? t.resolve : t.reject)(e._value);
				++t.psd.ref, ++Re, Ae(Ge, [
					n,
					e,
					t
				]);
			}
		}
		function Ge(e, t, n) {
			try {
				var r, i = t._value;
				!t._state && Pe.length && (Pe = []), r = Se && t._consoleTask ? t._consoleTask.run(function() {
					return e(i);
				}) : e(i), t._state || Pe.indexOf(i) !== -1 || ((e) => {
					for (var t = Ne.length; t;) if (Ne[--t]._value === e._value) return Ne.splice(t, 1);
				})(t), n.resolve(r);
			} catch (e) {
				n.reject(e);
			} finally {
				--Re == 0 && Ye(), --n.psd.ref || n.psd.finalize();
			}
		}
		function Ke() {
			lt(Ie, function() {
				qe() && Je();
			});
		}
		function qe() {
			var e = je;
			return Me = je = !1, e;
		}
		function Je() {
			var e, t, n;
			do
				for (; 0 < Le.length;) for (e = Le, Le = [], n = e.length, t = 0; t < n; ++t) {
					var r = e[t];
					r[0].apply(null, r[1]);
				}
			while (0 < Le.length);
			Me = je = !0;
		}
		function Ye() {
			for (var e = Ne, t = (Ne = [], e.forEach(function(e) {
				e._PSD.onunhandled.call(null, e._value, e);
			}), ze.slice(0)), n = t.length; n;) t[--n]();
		}
		function Xe(e) {
			return new F(we, !1, e);
		}
		function I(e, t) {
			var n = P;
			return function() {
				var r = qe(), i = P;
				try {
					return st(n, !0), e.apply(this, arguments);
				} catch (e) {
					t && t(e);
				} finally {
					st(i, !1), r && Je();
				}
			};
		}
		u(F.prototype, {
			then: Be,
			_then: function(e, t) {
				We(this, new Ve(null, null, e, t, P));
			},
			catch: function(e) {
				var t, n;
				return arguments.length === 1 ? this.then(null, e) : (t = e, n = arguments[1], typeof t == "function" ? this.then(null, function(e) {
					return (e instanceof t ? n : Xe)(e);
				}) : this.then(null, function(e) {
					return (e && e.name === t ? n : Xe)(e);
				}));
			},
			finally: function(e) {
				return this.then(function(t) {
					return F.resolve(e()).then(function() {
						return t;
					});
				}, function(t) {
					return F.resolve(e()).then(function() {
						return Xe(t);
					});
				});
			},
			timeout: function(e, t) {
				var n = this;
				return e < Infinity ? new F(function(r, i) {
					var a = setTimeout(function() {
						return i(new j.Timeout(t));
					}, e);
					n.then(r, i).finally(clearTimeout.bind(null, a));
				}) : this;
			}
		}), typeof Symbol < "u" && Symbol.toStringTag && f(F.prototype, Symbol.toStringTag, "Dexie.Promise"), Ie.env = ct(), u(F, {
			all: function() {
				var e = k.apply(null, arguments).map(at);
				return new F(function(t, n) {
					e.length === 0 && t([]);
					var r = e.length;
					e.forEach(function(i, a) {
						return F.resolve(i).then(function(n) {
							e[a] = n, --r || t(e);
						}, n);
					});
				});
			},
			resolve: function(e) {
				return e instanceof F ? e : e && typeof e.then == "function" ? new F(function(t, n) {
					e.then(t, n);
				}) : new F(we, !0, e);
			},
			reject: Xe,
			race: function() {
				var e = k.apply(null, arguments).map(at);
				return new F(function(t, n) {
					e.map(function(e) {
						return F.resolve(e).then(t, n);
					});
				});
			},
			PSD: {
				get: function() {
					return P;
				},
				set: function(e) {
					return P = e;
				}
			},
			totalEchoes: { get: function() {
				return et;
			} },
			newPSD: nt,
			usePSD: lt,
			scheduler: {
				get: function() {
					return Ae;
				},
				set: function(e) {
					Ae = e;
				}
			},
			rejectionMapper: {
				get: function() {
					return Fe;
				},
				set: function(e) {
					Fe = e;
				}
			},
			follow: function(e, t) {
				return new F(function(n, r) {
					return nt(function(t, n) {
						var r = P;
						r.unhandleds = [], r.onunhandled = n, r.finalize = _e(function() {
							var e, r = this;
							e = function() {
								r.unhandleds.length === 0 ? t() : n(r.unhandleds[0]);
							}, ze.push(function t() {
								e(), ze.splice(ze.indexOf(t), 1);
							}), ++Re, Ae(function() {
								--Re == 0 && Ye();
							}, []);
						}, r.finalize), e();
					}, t, n, r);
				});
			}
		}), Oe && (Oe.allSettled && f(F, "allSettled", function() {
			var e = k.apply(null, arguments).map(at);
			return new F(function(t) {
				e.length === 0 && t([]);
				var n = e.length, r = Array(n);
				e.forEach(function(e, i) {
					return F.resolve(e).then(function(e) {
						return r[i] = {
							status: "fulfilled",
							value: e
						};
					}, function(e) {
						return r[i] = {
							status: "rejected",
							reason: e
						};
					}).then(function() {
						return --n || t(r);
					});
				});
			});
		}), Oe.any && typeof AggregateError < "u" && f(F, "any", function() {
			var e = k.apply(null, arguments).map(at);
			return new F(function(t, n) {
				e.length === 0 && n(/* @__PURE__ */ AggregateError([]));
				var r = e.length, i = Array(r);
				e.forEach(function(e, a) {
					return F.resolve(e).then(function(e) {
						return t(e);
					}, function(e) {
						i[a] = e, --r || n(AggregateError(i));
					});
				});
			});
		}), Oe.withResolvers) && (F.withResolvers = Oe.withResolvers);
		var L = {
			awaits: 0,
			echoes: 0,
			id: 0
		}, Ze = 0, Qe = [], $e = 0, et = 0, tt = 0;
		function nt(e, t, n, r) {
			var i = P, a = Object.create(i), t = (a.parent = i, a.ref = 0, a.global = !1, a.id = ++tt, Ie.env, a.env = ke ? {
				Promise: F,
				PromiseProp: {
					value: F,
					configurable: !0,
					writable: !0
				},
				all: F.all,
				race: F.race,
				allSettled: F.allSettled,
				any: F.any,
				resolve: F.resolve,
				reject: F.reject
			} : {}, t && o(a, t), ++i.ref, a.finalize = function() {
				--this.parent.ref || this.parent.finalize();
			}, lt(a, e, n, r));
			return a.ref === 0 && a.finalize(), t;
		}
		function rt() {
			return L.id ||= ++Ze, ++L.awaits, L.echoes += Te, L.id;
		}
		function it() {
			return !!L.awaits && (--L.awaits == 0 && (L.id = 0), L.echoes = L.awaits * Te, !0);
		}
		function at(e) {
			return L.echoes && e && e.constructor === Oe ? (rt(), e.then(function(e) {
				return it(), e;
			}, function(e) {
				return it(), R(e);
			})) : e;
		}
		function ot() {
			var e = Qe[Qe.length - 1];
			Qe.pop(), st(e, !1);
		}
		function st(e, t) {
			var n, i, a = P;
			(t ? !L.echoes || $e++ && e === P : !$e || --$e && e === P) || queueMicrotask(t ? function(e) {
				++et, L.echoes && --L.echoes != 0 || (L.echoes = L.awaits = L.id = 0), Qe.push(P), st(e, !0);
			}.bind(null, e) : ot), e !== P && (P = e, a === Ie && (Ie.env = ct()), ke) && (n = Ie.env.Promise, i = e.env, a.global || e.global) && (Object.defineProperty(r, "Promise", i.PromiseProp), n.all = i.all, n.race = i.race, n.resolve = i.resolve, n.reject = i.reject, i.allSettled && (n.allSettled = i.allSettled), i.any) && (n.any = i.any);
		}
		function ct() {
			var e = r.Promise;
			return ke ? {
				Promise: e,
				PromiseProp: Object.getOwnPropertyDescriptor(r, "Promise"),
				all: e.all,
				race: e.race,
				allSettled: e.allSettled,
				any: e.any,
				resolve: e.resolve,
				reject: e.reject
			} : {};
		}
		function lt(e, t, n, r, i) {
			var a = P;
			try {
				return st(e, !0), t(n, r, i);
			} finally {
				st(a, !1);
			}
		}
		function ut(e, t, n, r) {
			return typeof e == "function" ? function() {
				var i = P;
				n && rt(), st(t, !0);
				try {
					return e.apply(this, arguments);
				} finally {
					st(i, !1), r && queueMicrotask(it);
				}
			} : e;
		}
		function dt(e) {
			Promise === Oe && L.echoes === 0 ? $e === 0 ? e() : enqueueNativeMicroTask(e) : setTimeout(e, 0);
		}
		("" + De).indexOf("[native code]") === -1 && (rt = it = M);
		var R = F.reject, ft = "￿", pt = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.", mt = "String expected.", ht = "__dbnames", gt = "readonly", _t = "readwrite";
		function vt(e, t) {
			return e ? t ? function() {
				return e.apply(this, arguments) && t.apply(this, arguments);
			} : e : t;
		}
		var yt = {
			type: 3,
			lower: -Infinity,
			lowerOpen: !1,
			upper: [[]],
			upperOpen: !1
		};
		function bt(e) {
			return typeof e != "string" || /\./.test(e) ? function(e) {
				return e;
			} : function(t) {
				return t[e] === void 0 && e in t && delete (t = re(t))[e], t;
			};
		}
		function xt() {
			throw j.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
		}
		function z(e, t) {
			try {
				var n = St(e), r = St(t);
				if (n !== r) return n === "Array" ? 1 : r === "Array" ? -1 : n === "binary" ? 1 : r === "binary" ? -1 : n === "string" ? 1 : r === "string" ? -1 : n === "Date" ? 1 : r === "Date" ? -1 : NaN;
				switch (n) {
					case "number":
					case "Date":
					case "string": return t < e ? 1 : e < t ? -1 : 0;
					case "binary":
						for (var i = Ct(e), a = Ct(t), o = i.length, s = a.length, c = o < s ? o : s, l = 0; l < c; ++l) if (i[l] !== a[l]) return i[l] < a[l] ? -1 : 1;
						return o === s ? 0 : o < s ? -1 : 1;
					case "Array":
						for (var u = e, d = t, f = u.length, p = d.length, m = f < p ? f : p, h = 0; h < m; ++h) {
							var g = z(u[h], d[h]);
							if (g !== 0) return g;
						}
						return f === p ? 0 : f < p ? -1 : 1;
				}
			} catch {}
			return NaN;
		}
		function St(e) {
			var t = typeof e;
			return t == "object" && (ArrayBuffer.isView(e) || (t = ae(e)) === "ArrayBuffer") ? "binary" : t;
		}
		function Ct(e) {
			return e instanceof Uint8Array ? e : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e);
		}
		function wt(e, t, n) {
			var r = e.schema.yProps;
			return r ? (t && 0 < n.numFailures && (t = t.filter(function(e, t) {
				return !n.failures[t];
			})), Promise.all(r.map(function(n) {
				return n = n.updatesTable, t ? e.db.table(n).where("k").anyOf(t).delete() : e.db.table(n).clear();
			})).then(function() {
				return n;
			})) : n;
		}
		Et.prototype.execute = function(e) {
			var t = this["@@propmod"];
			if (t.add !== void 0) {
				var r = t.add;
				if (a(r)) return n(n([], a(e) ? e : [], !0), r, !0).sort();
				if (typeof r == "number") return (Number(e) || 0) + r;
				if (typeof r == "bigint") try {
					return BigInt(e) + r;
				} catch {
					return BigInt(0) + r;
				}
				throw TypeError(`Invalid term ${r}`);
			}
			if (t.remove !== void 0) {
				var i = t.remove;
				if (a(i)) return a(e) ? e.filter(function(e) {
					return !i.includes(e);
				}).sort() : [];
				if (typeof i == "number") return Number(e) - i;
				if (typeof i == "bigint") try {
					return BigInt(e) - i;
				} catch {
					return BigInt(0) - i;
				}
				throw TypeError(`Invalid subtrahend ${i}`);
			}
			return r = (r = t.replacePrefix)?.[0], r && typeof e == "string" && e.startsWith(r) ? t.replacePrefix[1] + e.substring(r.length) : e;
		};
		var Tt = Et;
		function Et(e) {
			this["@@propmod"] = e;
		}
		function Dt(e, t) {
			for (var n = i(t), r = n.length, a = !1, o = 0; o < r; ++o) {
				var s = n[o], c = t[s], l = b(e, s);
				c instanceof Tt ? (x(e, s, c.execute(l)), a = !0) : l !== c && (x(e, s, c), a = !0);
			}
			return a;
		}
		B.prototype._trans = function(e, t, n) {
			var r = this._tx || P.trans, i = this.name, a = Se && typeof console < "u" && console.createTask && console.createTask(`Dexie: ${e === "readonly" ? "read" : "write"} ${this.name}`);
			function o(e, n, r) {
				if (r.schema[i]) return t(r.idbtrans, r);
				throw new j.NotFound("Table " + i + " not part of transaction");
			}
			var s = qe();
			try {
				var c = r && r.db._novip === this.db._novip ? r === P.trans ? r._promise(e, o, n) : nt(function() {
					return r._promise(e, o, n);
				}, {
					trans: r,
					transless: P.transless || P
				}) : function e(t, n, r, i) {
					if (t.idbdb && (t._state.openComplete || P.letThrough || t._vip)) {
						var a = t._createTransaction(n, r, t._dbSchema);
						try {
							a.create(), t._state.PR1398_maxLoop = 3;
						} catch (a) {
							return a.name === fe.InvalidState && t.isOpen() && 0 < --t._state.PR1398_maxLoop ? (console.warn("Dexie: Need to reopen db"), t.close({ disableAutoOpen: !1 }), t.open().then(function() {
								return e(t, n, r, i);
							})) : R(a);
						}
						return a._promise(n, function(e, t) {
							return nt(function() {
								return P.trans = a, i(e, t, a);
							});
						}).then(function(e) {
							if (n === "readwrite") try {
								a.idbtrans.commit();
							} catch {}
							return n === "readonly" ? e : a._completion.then(function() {
								return e;
							});
						});
					}
					if (t._state.openComplete) return R(new j.DatabaseClosed(t._state.dbOpenError));
					if (!t._state.isBeingOpened) {
						if (!t._state.autoOpen) return R(new j.DatabaseClosed());
						t.open().catch(M);
					}
					return t._state.dbReadyPromise.then(function() {
						return e(t, n, r, i);
					});
				}(this.db, e, [this.name], o);
				return a && (c._consoleTask = a, c = c.catch(function(e) {
					return console.trace(e), R(e);
				})), c;
			} finally {
				s && Je();
			}
		}, B.prototype.get = function(e, t) {
			var n = this;
			return e && e.constructor === Object ? this.where(e).first(t) : e == null ? R(new j.Type("Invalid argument to Table.get()")) : this._trans("readonly", function(t) {
				return n.core.get({
					trans: t,
					key: e
				}).then(function(e) {
					return n.hook.reading.fire(e);
				});
			}).then(t);
		}, B.prototype.where = function(e) {
			if (typeof e == "string") return new this.db.WhereClause(this, e);
			if (a(e)) return new this.db.WhereClause(this, `[${e.join("+")}]`);
			var t = i(e);
			if (t.length === 1) return this.where(t[0]).equals(e[t[0]]);
			var n = this.schema.indexes.concat(this.schema.primKey).filter(function(e) {
				if (e.compound && t.every(function(t) {
					return 0 <= e.keyPath.indexOf(t);
				})) {
					for (var n = 0; n < t.length; ++n) if (t.indexOf(e.keyPath[n]) === -1) return !1;
					return !0;
				}
				return !1;
			}).sort(function(e, t) {
				return e.keyPath.length - t.keyPath.length;
			})[0];
			if (n && this.db._maxKey !== ft) return s = n.keyPath.slice(0, t.length), this.where(s).equals(s.map(function(t) {
				return e[t];
			}));
			!n && Se && console.warn(`The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join("+")}]`);
			var r = this.schema.idxByName;
			function o(e, t) {
				return z(e, t) === 0;
			}
			var s = t.reduce(function(t, n) {
				var i = t[0], t = t[1], s = r[n], c = e[n];
				return [i || s, i || !s ? vt(t, s && s.multi ? function(e) {
					return e = b(e, n), a(e) && e.some(function(e) {
						return o(c, e);
					});
				} : function(e) {
					return o(c, b(e, n));
				}) : t];
			}, [null, null]), c = s[0], s = s[1];
			return c ? this.where(c.name).equals(e[c.keyPath]).filter(s) : n ? this.filter(s) : this.where(t).equals("");
		}, B.prototype.filter = function(e) {
			return this.toCollection().and(e);
		}, B.prototype.count = function(e) {
			return this.toCollection().count(e);
		}, B.prototype.offset = function(e) {
			return this.toCollection().offset(e);
		}, B.prototype.limit = function(e) {
			return this.toCollection().limit(e);
		}, B.prototype.each = function(e) {
			return this.toCollection().each(e);
		}, B.prototype.toArray = function(e) {
			return this.toCollection().toArray(e);
		}, B.prototype.toCollection = function() {
			return new this.db.Collection(new this.db.WhereClause(this));
		}, B.prototype.orderBy = function(e) {
			return new this.db.Collection(new this.db.WhereClause(this, a(e) ? `[${e.join("+")}]` : e));
		}, B.prototype.reverse = function() {
			return this.toCollection().reverse();
		}, B.prototype.mapToClass = function(t) {
			for (var n = this.db, r = this.name, i = ((this.schema.mappedClass = t).prototype instanceof xt && (t = ((t) => {
				var i = s, a = t;
				if (typeof a != "function" && a !== null) throw TypeError("Class extends value " + String(a) + " is not a constructor or null");
				function o() {
					this.constructor = i;
				}
				function s() {
					return t !== null && t.apply(this, arguments) || this;
				}
				return e(i, a), i.prototype = a === null ? Object.create(a) : (o.prototype = a.prototype, new o()), Object.defineProperty(s.prototype, "db", {
					get: function() {
						return n;
					},
					enumerable: !1,
					configurable: !0
				}), s.prototype.table = function() {
					return r;
				}, s;
			})(t)), /* @__PURE__ */ new Set()), a = t.prototype; a; a = s(a)) Object.getOwnPropertyNames(a).forEach(function(e) {
				return i.add(e);
			});
			function o(e) {
				if (!e) return e;
				var n, r = Object.create(t.prototype);
				for (n in e) if (!i.has(n)) try {
					r[n] = e[n];
				} catch {}
				return r;
			}
			return this.schema.readHook && this.hook.reading.unsubscribe(this.schema.readHook), this.schema.readHook = o, this.hook("reading", o), t;
		}, B.prototype.defineClass = function() {
			return this.mapToClass(function(e) {
				o(this, e);
			});
		}, B.prototype.add = function(e, t) {
			var n = this, r = this.schema.primKey, i = r.auto, a = r.keyPath, o = e;
			return a && i && (o = bt(a)(e)), this._trans("readwrite", function(e) {
				return n.core.mutate({
					trans: e,
					type: "add",
					keys: t == null ? null : [t],
					values: [o]
				});
			}).then(function(e) {
				return e.numFailures ? F.reject(e.failures[0]) : e.lastResult;
			}).then(function(t) {
				if (a) try {
					x(e, a, t);
				} catch {}
				return t;
			});
		}, B.prototype.upsert = function(e, t) {
			var n = this, r = this.schema.primKey.keyPath;
			return this._trans("readwrite", function(i) {
				return n.core.get({
					trans: i,
					key: e
				}).then(function(a) {
					var o = a ?? {};
					return Dt(o, t), r && x(o, r, e), n.core.mutate({
						trans: i,
						type: "put",
						values: [o],
						keys: [e],
						upsert: !0,
						updates: {
							keys: [e],
							changeSpecs: [t]
						}
					}).then(function(e) {
						return e.numFailures ? F.reject(e.failures[0]) : !!a;
					});
				});
			});
		}, B.prototype.update = function(e, t) {
			return typeof e != "object" || a(e) ? this.where(":id").equals(e).modify(t) : (e = b(e, this.schema.primKey.keyPath)) === void 0 ? R(new j.InvalidArgument("Given object does not contain its primary key")) : this.where(":id").equals(e).modify(t);
		}, B.prototype.put = function(e, t) {
			var n = this, r = this.schema.primKey, i = r.auto, a = r.keyPath, o = e;
			return a && i && (o = bt(a)(e)), this._trans("readwrite", function(e) {
				return n.core.mutate({
					trans: e,
					type: "put",
					values: [o],
					keys: t == null ? null : [t]
				});
			}).then(function(e) {
				return e.numFailures ? F.reject(e.failures[0]) : e.lastResult;
			}).then(function(t) {
				if (a) try {
					x(e, a, t);
				} catch {}
				return t;
			});
		}, B.prototype.delete = function(e) {
			var t = this;
			return this._trans("readwrite", function(n) {
				return t.core.mutate({
					trans: n,
					type: "delete",
					keys: [e]
				}).then(function(n) {
					return wt(t, [e], n);
				}).then(function(e) {
					return e.numFailures ? F.reject(e.failures[0]) : void 0;
				});
			});
		}, B.prototype.clear = function() {
			var e = this;
			return this._trans("readwrite", function(t) {
				return e.core.mutate({
					trans: t,
					type: "deleteRange",
					range: yt
				}).then(function(t) {
					return wt(e, null, t);
				});
			}).then(function(e) {
				return e.numFailures ? F.reject(e.failures[0]) : void 0;
			});
		}, B.prototype.bulkGet = function(e) {
			var t = this;
			return this._trans("readonly", function(n) {
				return t.core.getMany({
					keys: e,
					trans: n
				}).then(function(e) {
					return e.map(function(e) {
						return t.hook.reading.fire(e);
					});
				});
			});
		}, B.prototype.bulkAdd = function(e, t, n) {
			var r = this, i = Array.isArray(t) ? t : void 0, a = (n ||= i ? void 0 : t) ? n.allKeys : void 0;
			return this._trans("readwrite", function(t) {
				var n = r.schema.primKey, o = n.auto, n = n.keyPath;
				if (n && i) throw new j.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
				if (i && i.length !== e.length) throw new j.InvalidArgument("Arguments objects and keys must have the same length");
				var s = e.length, o = n && o ? e.map(bt(n)) : e;
				return r.core.mutate({
					trans: t,
					type: "add",
					keys: i,
					values: o,
					wantResults: a
				}).then(function(e) {
					var t = e.numFailures, n = e.failures;
					if (t === 0) return a ? e.results : e.lastResult;
					throw new de(`${r.name}.bulkAdd(): ${t} of ${s} operations failed`, n);
				});
			});
		}, B.prototype.bulkPut = function(e, t, n) {
			var r = this, i = Array.isArray(t) ? t : void 0, a = (n ||= i ? void 0 : t) ? n.allKeys : void 0;
			return this._trans("readwrite", function(t) {
				var n = r.schema.primKey, o = n.auto, n = n.keyPath;
				if (n && i) throw new j.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
				if (i && i.length !== e.length) throw new j.InvalidArgument("Arguments objects and keys must have the same length");
				var s = e.length, o = n && o ? e.map(bt(n)) : e;
				return r.core.mutate({
					trans: t,
					type: "put",
					keys: i,
					values: o,
					wantResults: a
				}).then(function(e) {
					var t = e.numFailures, n = e.failures;
					if (t === 0) return a ? e.results : e.lastResult;
					throw new de(`${r.name}.bulkPut(): ${t} of ${s} operations failed`, n);
				});
			});
		}, B.prototype.bulkUpdate = function(e) {
			var t = this, n = this.core, r = e.map(function(e) {
				return e.key;
			}), i = e.map(function(e) {
				return e.changes;
			}), a = [];
			return this._trans("readwrite", function(o) {
				return n.getMany({
					trans: o,
					keys: r,
					cache: "clone"
				}).then(function(s) {
					var c = [], l = [], u = (e.forEach(function(e, n) {
						var r = e.key, i = e.changes, o = s[n];
						if (o) {
							for (var u = 0, d = Object.keys(i); u < d.length; u++) {
								var f = d[u], p = i[f];
								if (f === t.schema.primKey.keyPath) {
									if (z(p, r) !== 0) throw new j.Constraint("Cannot update primary key in bulkUpdate()");
								} else x(o, f, p);
							}
							a.push(n), c.push(r), l.push(o);
						}
					}), c.length);
					return n.mutate({
						trans: o,
						type: "put",
						keys: c,
						values: l,
						updates: {
							keys: r,
							changeSpecs: i
						}
					}).then(function(e) {
						var n = e.numFailures, r = e.failures;
						if (n === 0) return u;
						for (var i = 0, o = Object.keys(r); i < o.length; i++) {
							var s, c = o[i], l = a[Number(c)];
							l != null && (s = r[c], delete r[c], r[l] = s);
						}
						throw new de(`${t.name}.bulkUpdate(): ${n} of ${u} operations failed`, r);
					});
				});
			});
		}, B.prototype.bulkDelete = function(e) {
			var t = this, n = e.length;
			return this._trans("readwrite", function(n) {
				return t.core.mutate({
					trans: n,
					type: "delete",
					keys: e
				}).then(function(n) {
					return wt(t, e, n);
				});
			}).then(function(e) {
				var r = e.numFailures, i = e.failures;
				if (r === 0) return e.lastResult;
				throw new de(`${t.name}.bulkDelete(): ${r} of ${n} operations failed`, i);
			});
		};
		var Ot = B;
		function B() {}
		function kt(e) {
			function t(t, r) {
				if (r) {
					for (var i = arguments.length, a = Array(i - 1); --i;) a[i - 1] = arguments[i];
					return n[t].subscribe.apply(null, a), e;
				}
				if (typeof t == "string") return n[t];
			}
			var n = {};
			t.addEventType = s;
			for (var r = 1, o = arguments.length; r < o; ++r) s(arguments[r]);
			return t;
			function s(e, r, o) {
				var c, l;
				if (typeof e != "object") return r ||= be, l = {
					subscribers: [],
					fire: o ||= M,
					subscribe: function(e) {
						l.subscribers.indexOf(e) === -1 && (l.subscribers.push(e), l.fire = r(l.fire, e));
					},
					unsubscribe: function(e) {
						l.subscribers = l.subscribers.filter(function(t) {
							return t !== e;
						}), l.fire = l.subscribers.reduce(r, o);
					}
				}, n[e] = t[e] = l;
				i(c = e).forEach(function(e) {
					var t = c[e];
					if (a(t)) s(e, c[e][0], c[e][1]);
					else {
						if (t !== "asap") throw new j.InvalidArgument("Invalid event config");
						var n = s(e, he, function() {
							for (var e = arguments.length, t = Array(e); e--;) t[e] = arguments[e];
							n.subscribers.forEach(function(e) {
								y(function() {
									e.apply(null, t);
								});
							});
						});
					}
				});
			}
		}
		function At(e, t) {
			return p(t).from({ prototype: e }), t;
		}
		function jt(e, t) {
			return !(e.filter || e.algorithm || e.or) && (t ? e.justLimit : !e.replayFilter);
		}
		function Mt(e, t) {
			e.filter = vt(e.filter, t);
		}
		function Nt(e, t, n) {
			var r = e.replayFilter;
			e.replayFilter = r ? function() {
				return vt(r(), t());
			} : t, e.justLimit = n && !r;
		}
		function Pt(e, t) {
			if (e.isPrimKey) return t.primaryKey;
			var n = t.getIndexByKeyPath(e.index);
			if (n) return n;
			throw new j.Schema("KeyPath " + e.index + " on object store " + t.name + " is not indexed");
		}
		function Ft(e, t, n) {
			var r = Pt(e, t.schema);
			return t.openCursor({
				trans: n,
				values: !e.keysOnly,
				reverse: e.dir === "prev",
				unique: !!e.unique,
				query: {
					index: r,
					range: e.range
				}
			});
		}
		function It(e, t, n, r) {
			var i, a, o = e.replayFilter ? vt(e.filter, e.replayFilter()) : e.filter;
			return e.or ? (i = {}, a = function(e, n, r) {
				var a, s;
				o && !o(n, r, function(e) {
					return n.stop(e);
				}, function(e) {
					return n.fail(e);
				}) || ((s = "" + (a = n.primaryKey)) == "[object ArrayBuffer]" && (s = "" + new Uint8Array(a)), l(i, s)) || (i[s] = !0, t(e, n, r));
			}, Promise.all([e.or._iterate(a, n), Lt(Ft(e, r, n), e.algorithm, a, !e.keysOnly && e.valueMapper)])) : Lt(Ft(e, r, n), vt(e.algorithm, o), t, !e.keysOnly && e.valueMapper);
		}
		function Lt(e, t, n, r) {
			var i = I(r ? function(e, t, i) {
				return n(r(e), t, i);
			} : n);
			return e.then(function(e) {
				if (e) return e.start(function() {
					var n = function() {
						return e.continue();
					};
					t && !t(e, function(e) {
						return n = e;
					}, function(t) {
						e.stop(t), n = M;
					}, function(t) {
						e.fail(t), n = M;
					}) || i(e.value, e, function(e) {
						return n = e;
					}), n();
				});
			});
		}
		V.prototype._read = function(e, t) {
			var n = this._ctx;
			return n.error ? n.table._trans(null, R.bind(null, n.error)) : n.table._trans("readonly", e).then(t);
		}, V.prototype._write = function(e) {
			var t = this._ctx;
			return t.error ? t.table._trans(null, R.bind(null, t.error)) : t.table._trans("readwrite", e, "locked");
		}, V.prototype._addAlgorithm = function(e) {
			var t = this._ctx;
			t.algorithm = vt(t.algorithm, e);
		}, V.prototype._iterate = function(e, t) {
			return It(this._ctx, e, t, this._ctx.table.core);
		}, V.prototype.clone = function(e) {
			var t = Object.create(this.constructor.prototype), n = Object.create(this._ctx);
			return e && o(n, e), t._ctx = n, t;
		}, V.prototype.raw = function() {
			return this._ctx.valueMapper = null, this;
		}, V.prototype.each = function(e) {
			var t = this._ctx;
			return this._read(function(n) {
				return It(t, e, n, t.table.core);
			});
		}, V.prototype.count = function(e) {
			var t = this;
			return this._read(function(e) {
				var n, r = t._ctx, i = r.table.core;
				return jt(r, !0) ? i.count({
					trans: e,
					query: {
						index: Pt(r, i.schema),
						range: r.range
					}
				}).then(function(e) {
					return Math.min(e, r.limit);
				}) : (n = 0, It(r, function() {
					return ++n, !1;
				}, e, i).then(function() {
					return n;
				}));
			}).then(e);
		}, V.prototype.sortBy = function(e, t) {
			var n = e.split(".").reverse(), r = n[0], i = n.length - 1;
			function a(e, t) {
				return t ? a(e[n[t]], t - 1) : e[r];
			}
			var o = this._ctx.dir === "next" ? 1 : -1;
			function s(e, t) {
				return z(a(e, i), a(t, i)) * o;
			}
			return this.toArray(function(e) {
				return e.slice().sort(s);
			}).then(t);
		}, V.prototype.toArray = function(e) {
			var t = this;
			return this._read(function(e) {
				var n, r, i, a = t._ctx;
				return jt(a, !0) && 0 < a.limit ? (n = a.valueMapper, r = Pt(a, a.table.core.schema), a.table.core.query({
					trans: e,
					limit: a.limit,
					values: !0,
					direction: a.dir === "prev" ? "prev" : void 0,
					query: {
						index: r,
						range: a.range
					}
				}).then(function(e) {
					return e = e.result, n ? e.map(n) : e;
				})) : (i = [], It(a, function(e) {
					return i.push(e);
				}, e, a.table.core).then(function() {
					return i;
				}));
			}, e);
		}, V.prototype.offset = function(e) {
			var t = this._ctx;
			return e <= 0 || (t.offset += e, jt(t) ? Nt(t, function() {
				var t = e;
				return function(e, n) {
					return t === 0 || (t === 1 ? --t : n(function() {
						e.advance(t), t = 0;
					}), !1);
				};
			}) : Nt(t, function() {
				var t = e;
				return function() {
					return --t < 0;
				};
			})), this;
		}, V.prototype.limit = function(e) {
			return this._ctx.limit = Math.min(this._ctx.limit, e), Nt(this._ctx, function() {
				var t = e;
				return function(e, n, r) {
					return --t <= 0 && n(r), 0 <= t;
				};
			}, !0), this;
		}, V.prototype.until = function(e, t) {
			return Mt(this._ctx, function(n, r, i) {
				return !e(n.value) || (r(i), t);
			}), this;
		}, V.prototype.first = function(e) {
			return this.limit(1).toArray(function(e) {
				return e[0];
			}).then(e);
		}, V.prototype.last = function(e) {
			return this.reverse().first(e);
		}, V.prototype.filter = function(e) {
			var t;
			return Mt(this._ctx, function(t) {
				return e(t.value);
			}), (t = this._ctx).isMatch = vt(t.isMatch, e), this;
		}, V.prototype.and = function(e) {
			return this.filter(e);
		}, V.prototype.or = function(e) {
			return new this.db.WhereClause(this._ctx.table, e, this);
		}, V.prototype.reverse = function() {
			return this._ctx.dir = this._ctx.dir === "prev" ? "next" : "prev", this._ondirectionchange && this._ondirectionchange(this._ctx.dir), this;
		}, V.prototype.desc = function() {
			return this.reverse();
		}, V.prototype.eachKey = function(e) {
			var t = this._ctx;
			return t.keysOnly = !t.isMatch, this.each(function(t, n) {
				e(n.key, n);
			});
		}, V.prototype.eachUniqueKey = function(e) {
			return this._ctx.unique = "unique", this.eachKey(e);
		}, V.prototype.eachPrimaryKey = function(e) {
			var t = this._ctx;
			return t.keysOnly = !t.isMatch, this.each(function(t, n) {
				e(n.primaryKey, n);
			});
		}, V.prototype.keys = function(e) {
			var t = this._ctx, n = (t.keysOnly = !t.isMatch, []);
			return this.each(function(e, t) {
				n.push(t.key);
			}).then(function() {
				return n;
			}).then(e);
		}, V.prototype.primaryKeys = function(e) {
			var t = this._ctx;
			if (jt(t, !0) && 0 < t.limit) return this._read(function(e) {
				var n = Pt(t, t.table.core.schema);
				return t.table.core.query({
					trans: e,
					values: !1,
					limit: t.limit,
					direction: t.dir === "prev" ? "prev" : void 0,
					query: {
						index: n,
						range: t.range
					}
				});
			}).then(function(e) {
				return e.result;
			}).then(e);
			t.keysOnly = !t.isMatch;
			var n = [];
			return this.each(function(e, t) {
				n.push(t.primaryKey);
			}).then(function() {
				return n;
			}).then(e);
		}, V.prototype.uniqueKeys = function(e) {
			return this._ctx.unique = "unique", this.keys(e);
		}, V.prototype.firstKey = function(e) {
			return this.limit(1).keys(function(e) {
				return e[0];
			}).then(e);
		}, V.prototype.lastKey = function(e) {
			return this.reverse().firstKey(e);
		}, V.prototype.distinct = function() {
			var e, t = this._ctx, t = t.index && t.table.schema.idxByName[t.index];
			return t && t.multi && (e = {}, Mt(this._ctx, function(t) {
				var t = t.primaryKey.toString(), n = l(e, t);
				return e[t] = !0, !n;
			})), this;
		}, V.prototype.modify = function(e) {
			var t = this, n = this._ctx;
			return this._write(function(r) {
				function a(e, t) {
					var n = t.failures;
					p += e - t.numFailures;
					for (var r = 0, a = i(n); r < a.length; r++) {
						var o = a[r];
						f.push(n[o]);
					}
				}
				var o = typeof e == "function" ? e : function(t) {
					return Dt(t, e);
				}, s = n.table.core, c = s.schema.primaryKey, l = c.outbound, u = c.extractKey, d = 200, c = t.db._options.modifyChunkSize, f = (c && (d = typeof c == "object" ? c[s.name] || c["*"] || 200 : c), []), p = 0, m = [], h = e === zt;
				return t.clone().primaryKeys().then(function(t) {
					function i(f) {
						var p = Math.min(d, t.length - f), m = t.slice(f, f + p);
						return (h ? Promise.resolve([]) : s.getMany({
							trans: r,
							keys: m,
							cache: "immutable"
						})).then(function(g) {
							var _ = [], v = [], y = l ? [] : null, b = h ? m : [];
							if (!h) for (var x = 0; x < p; ++x) {
								var S = g[x], C = {
									value: re(S),
									primKey: t[f + x]
								};
								!1 !== o.call(C, C.value, C) && (C.value == null ? b.push(t[f + x]) : l || z(u(S), u(C.value)) === 0 ? (v.push(C.value), l && y.push(t[f + x])) : (b.push(t[f + x]), _.push(C.value)));
							}
							return Promise.resolve(0 < _.length && s.mutate({
								trans: r,
								type: "add",
								values: _
							}).then(function(e) {
								for (var t in e.failures) b.splice(parseInt(t), 1);
								a(_.length, e);
							})).then(function() {
								return (0 < v.length || c && typeof e == "object") && s.mutate({
									trans: r,
									type: "put",
									keys: y,
									values: v,
									criteria: c,
									changeSpec: typeof e != "function" && e,
									isAdditionalChunk: 0 < f
								}).then(function(e) {
									return a(v.length, e);
								});
							}).then(function() {
								return (0 < b.length || c && h) && s.mutate({
									trans: r,
									type: "delete",
									keys: b,
									criteria: c,
									isAdditionalChunk: 0 < f
								}).then(function(e) {
									return wt(n.table, b, e);
								}).then(function(e) {
									return a(b.length, e);
								});
							}).then(function() {
								return t.length > f + p && i(f + d);
							});
						});
					}
					var c = jt(n) && n.limit === Infinity && (typeof e != "function" || h) && {
						index: n.index,
						range: n.range
					};
					return i(0).then(function() {
						if (0 < f.length) throw new ue("Error modifying one or more objects", f, p, m);
						return t.length;
					});
				});
			});
		}, V.prototype.delete = function() {
			var e = this._ctx, t = e.range;
			return !jt(e) || e.table.schema.yProps || !e.isPrimKey && t.type !== 3 ? this.modify(zt) : this._write(function(n) {
				var r = e.table.core.schema.primaryKey, i = t;
				return e.table.core.count({
					trans: n,
					query: {
						index: r,
						range: i
					}
				}).then(function(t) {
					return e.table.core.mutate({
						trans: n,
						type: "deleteRange",
						range: i
					}).then(function(e) {
						var n = e.failures, e = e.numFailures;
						if (e) throw new ue("Could not delete some values", Object.keys(n).map(function(e) {
							return n[e];
						}), t - e);
						return t - e;
					});
				});
			});
		};
		var Rt = V;
		function V() {}
		var zt = function(e, t) {
			return t.value = null;
		};
		function Bt(e, t) {
			return e < t ? -1 : e === t ? 0 : 1;
		}
		function Vt(e, t) {
			return t < e ? -1 : e === t ? 0 : 1;
		}
		function H(e, t, n) {
			return e = e instanceof Kt ? new e.Collection(e) : e, e._ctx.error = new (n || TypeError)(t), e;
		}
		function Ht(e) {
			return new e.Collection(e, function() {
				return Gt("");
			}).limit(0);
		}
		function Ut(e, t, n, r) {
			var i, a, o, s, c, l, u, d = n.length;
			if (!n.every(function(e) {
				return typeof e == "string";
			})) return H(e, mt);
			function f(e) {
				i = e === "next" ? function(e) {
					return e.toUpperCase();
				} : function(e) {
					return e.toLowerCase();
				}, a = e === "next" ? function(e) {
					return e.toLowerCase();
				} : function(e) {
					return e.toUpperCase();
				}, o = e === "next" ? Bt : Vt;
				var t = n.map(function(e) {
					return {
						lower: a(e),
						upper: i(e)
					};
				}).sort(function(e, t) {
					return o(e.lower, t.lower);
				});
				s = t.map(function(e) {
					return e.upper;
				}), c = t.map(function(e) {
					return e.lower;
				}), u = (l = e) === "next" ? "" : r;
			}
			f("next");
			var e = new e.Collection(e, function() {
				return Wt(s[0], c[d - 1] + r);
			}), p = (e._ondirectionchange = function(e) {
				f(e);
			}, 0);
			return e._addAlgorithm(function(e, n, r) {
				var i = e.key;
				if (typeof i == "string") {
					var f = a(i);
					if (t(f, c, p)) return !0;
					for (var m = null, h = p; h < d; ++h) {
						var g = ((e, t, n, r, i, a) => {
							for (var o = Math.min(e.length, r.length), s = -1, c = 0; c < o; ++c) {
								var l = t[c];
								if (l !== r[c]) return i(e[c], n[c]) < 0 ? e.substr(0, c) + n[c] + n.substr(c + 1) : i(e[c], r[c]) < 0 ? e.substr(0, c) + r[c] + n.substr(c + 1) : 0 <= s ? e.substr(0, s) + t[s] + n.substr(s + 1) : null;
								i(e[c], l) < 0 && (s = c);
							}
							return o < r.length && a === "next" ? e + n.substr(e.length) : o < e.length && a === "prev" ? e.substr(0, n.length) : s < 0 ? null : e.substr(0, s) + r[s] + n.substr(s + 1);
						})(i, f, s[h], c[h], o, l);
						g === null && m === null ? p = h + 1 : (m === null || 0 < o(m, g)) && (m = g);
					}
					n(m === null ? r : function() {
						e.continue(m + u);
					});
				}
				return !1;
			}), e;
		}
		function Wt(e, t, n, r) {
			return {
				type: 2,
				lower: e,
				upper: t,
				lowerOpen: n,
				upperOpen: r
			};
		}
		function Gt(e) {
			return {
				type: 1,
				lower: e,
				upper: e
			};
		}
		Object.defineProperty(U.prototype, "Collection", {
			get: function() {
				return this._ctx.table.db.Collection;
			},
			enumerable: !1,
			configurable: !0
		}), U.prototype.between = function(e, t, n, r) {
			n = !1 !== n, r = !0 === r;
			try {
				return 0 < this._cmp(e, t) || this._cmp(e, t) === 0 && (n || r) && (!n || !r) ? Ht(this) : new this.Collection(this, function() {
					return Wt(e, t, !n, !r);
				});
			} catch {
				return H(this, pt);
			}
		}, U.prototype.equals = function(e) {
			return e == null ? H(this, pt) : new this.Collection(this, function() {
				return Gt(e);
			});
		}, U.prototype.above = function(e) {
			return e == null ? H(this, pt) : new this.Collection(this, function() {
				return Wt(e, void 0, !0);
			});
		}, U.prototype.aboveOrEqual = function(e) {
			return e == null ? H(this, pt) : new this.Collection(this, function() {
				return Wt(e, void 0, !1);
			});
		}, U.prototype.below = function(e) {
			return e == null ? H(this, pt) : new this.Collection(this, function() {
				return Wt(void 0, e, !1, !0);
			});
		}, U.prototype.belowOrEqual = function(e) {
			return e == null ? H(this, pt) : new this.Collection(this, function() {
				return Wt(void 0, e);
			});
		}, U.prototype.startsWith = function(e) {
			return typeof e == "string" ? this.between(e, e + ft, !0, !0) : H(this, mt);
		}, U.prototype.startsWithIgnoreCase = function(e) {
			return e === "" ? this.startsWith(e) : Ut(this, function(e, t) {
				return e.indexOf(t[0]) === 0;
			}, [e], ft);
		}, U.prototype.equalsIgnoreCase = function(e) {
			return Ut(this, function(e, t) {
				return e === t[0];
			}, [e], "");
		}, U.prototype.anyOfIgnoreCase = function() {
			var e = k.apply(O, arguments);
			return e.length === 0 ? Ht(this) : Ut(this, function(e, t) {
				return t.indexOf(e) !== -1;
			}, e, "");
		}, U.prototype.startsWithAnyOfIgnoreCase = function() {
			var e = k.apply(O, arguments);
			return e.length === 0 ? Ht(this) : Ut(this, function(e, t) {
				return t.some(function(t) {
					return e.indexOf(t) === 0;
				});
			}, e, ft);
		}, U.prototype.anyOf = function() {
			var e, t, n = this, r = k.apply(O, arguments), i = this._cmp;
			try {
				r.sort(i);
			} catch {
				return H(this, pt);
			}
			return r.length === 0 ? Ht(this) : ((e = new this.Collection(this, function() {
				return Wt(r[0], r[r.length - 1]);
			}))._ondirectionchange = function(e) {
				i = e === "next" ? n._ascending : n._descending, r.sort(i);
			}, t = 0, e._addAlgorithm(function(e, n, a) {
				for (var o = e.key; 0 < i(o, r[t]);) if (++t === r.length) return n(a), !1;
				return i(o, r[t]) === 0 || (n(function() {
					e.continue(r[t]);
				}), !1);
			}), e);
		}, U.prototype.notEqual = function(e) {
			return this.inAnyRange([[-Infinity, e], [e, this.db._maxKey]], {
				includeLowers: !1,
				includeUppers: !1
			});
		}, U.prototype.noneOf = function() {
			var e = k.apply(O, arguments);
			if (e.length === 0) return new this.Collection(this);
			try {
				e.sort(this._ascending);
			} catch {
				return H(this, pt);
			}
			var t = e.reduce(function(e, t) {
				return e ? e.concat([[e[e.length - 1][1], t]]) : [[-Infinity, t]];
			}, null);
			return t.push([e[e.length - 1], this.db._maxKey]), this.inAnyRange(t, {
				includeLowers: !1,
				includeUppers: !1
			});
		}, U.prototype.inAnyRange = function(e, t) {
			var n = this, r = this._cmp, i = this._ascending, a = this._descending, o = this._min, s = this._max;
			if (e.length === 0) return Ht(this);
			if (!e.every(function(e) {
				return e[0] !== void 0 && e[1] !== void 0 && i(e[0], e[1]) <= 0;
			})) return H(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", j.InvalidArgument);
			var c = !t || !1 !== t.includeLowers, l = t && !0 === t.includeUppers, u, d = i;
			function f(e, t) {
				return d(e[0], t[0]);
			}
			try {
				(u = e.reduce(function(e, t) {
					for (var n = 0, i = e.length; n < i; ++n) {
						var a = e[n];
						if (r(t[0], a[1]) < 0 && 0 < r(t[1], a[0])) {
							a[0] = o(a[0], t[0]), a[1] = s(a[1], t[1]);
							break;
						}
					}
					return n === i && e.push(t), e;
				}, [])).sort(f);
			} catch {
				return H(this, pt);
			}
			var p = 0, m = l ? function(e) {
				return 0 < i(e, u[p][1]);
			} : function(e) {
				return 0 <= i(e, u[p][1]);
			}, h = c ? function(e) {
				return 0 < a(e, u[p][0]);
			} : function(e) {
				return 0 <= a(e, u[p][0]);
			}, g = m, t = new this.Collection(this, function() {
				return Wt(u[0][0], u[u.length - 1][1], !c, !l);
			});
			return t._ondirectionchange = function(e) {
				d = e === "next" ? (g = m, i) : (g = h, a), u.sort(f);
			}, t._addAlgorithm(function(e, t, r) {
				for (var a, o = e.key; g(o);) if (++p === u.length) return t(r), !1;
				return !m(a = o) && !h(a) || (n._cmp(o, u[p][1]) === 0 || n._cmp(o, u[p][0]) === 0 || t(function() {
					d === i ? e.continue(u[p][0]) : e.continue(u[p][1]);
				}), !1);
			}), t;
		}, U.prototype.startsWithAnyOf = function() {
			var e = k.apply(O, arguments);
			return e.every(function(e) {
				return typeof e == "string";
			}) ? e.length === 0 ? Ht(this) : this.inAnyRange(e.map(function(e) {
				return [e, e + ft];
			})) : H(this, "startsWithAnyOf() only works with strings");
		};
		var Kt = U;
		function U() {}
		function W(e) {
			return I(function(t) {
				return G(t), e(t.target.error), !1;
			});
		}
		function G(e) {
			e.stopPropagation && e.stopPropagation(), e.preventDefault && e.preventDefault();
		}
		var qt = "storagemutated", Jt = "x-storagemutated-1", Yt = kt(null, qt), Xt = (Zt.prototype._lock = function() {
			return v(!P.global), ++this._reculock, this._reculock !== 1 || P.global || (P.lockOwnerFor = this), this;
		}, Zt.prototype._unlock = function() {
			if (v(!P.global), --this._reculock == 0) for (P.global || (P.lockOwnerFor = null); 0 < this._blockedFuncs.length && !this._locked();) {
				var e = this._blockedFuncs.shift();
				try {
					lt(e[1], e[0]);
				} catch {}
			}
			return this;
		}, Zt.prototype._locked = function() {
			return this._reculock && P.lockOwnerFor !== this;
		}, Zt.prototype.create = function(e) {
			var t = this;
			if (this.mode) {
				var n = this.db.idbdb, r = this.db._state.dbOpenError;
				if (v(!this.idbtrans), !e && !n) switch (r && r.name) {
					case "DatabaseClosedError": throw new j.DatabaseClosed(r);
					case "MissingAPIError": throw new j.MissingAPI(r.message, r);
					default: throw new j.OpenFailed(r);
				}
				if (!this.active) throw new j.TransactionInactive();
				v(this._completion._state === null), (e = this.idbtrans = e || (this.db.core || n).transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability })).onerror = I(function(n) {
					G(n), t._reject(e.error);
				}), e.onabort = I(function(n) {
					G(n), t.active && t._reject(new j.Abort(e.error)), t.active = !1, t.on("abort").fire(n);
				}), e.oncomplete = I(function() {
					t.active = !1, t._resolve(), "mutatedParts" in e && Yt.storagemutated.fire(e.mutatedParts);
				});
			}
			return this;
		}, Zt.prototype._promise = function(e, t, n) {
			var r, i = this;
			return e === "readwrite" && this.mode !== "readwrite" ? R(new j.ReadOnly("Transaction is readonly")) : this.active ? this._locked() ? new F(function(r, a) {
				i._blockedFuncs.push([function() {
					i._promise(e, t, n).then(r, a);
				}, P]);
			}) : n ? nt(function() {
				var e = new F(function(e, n) {
					i._lock();
					var r = t(e, n, i);
					r && r.then && r.then(e, n);
				});
				return e.finally(function() {
					return i._unlock();
				}), e._lib = !0, e;
			}) : ((r = new F(function(e, n) {
				var r = t(e, n, i);
				r && r.then && r.then(e, n);
			}))._lib = !0, r) : R(new j.TransactionInactive());
		}, Zt.prototype._root = function() {
			return this.parent ? this.parent._root() : this;
		}, Zt.prototype.waitFor = function(e) {
			var t, n = this._root(), r = F.resolve(e), i = (n._waitingFor ? n._waitingFor = n._waitingFor.then(function() {
				return r;
			}) : (n._waitingFor = r, n._waitingQueue = [], t = n.idbtrans.objectStore(n.storeNames[0]), function e() {
				for (++n._spinCount; n._waitingQueue.length;) n._waitingQueue.shift()();
				n._waitingFor && (t.get(-Infinity).onsuccess = e);
			}()), n._waitingFor);
			return new F(function(e, t) {
				r.then(function(t) {
					return n._waitingQueue.push(I(e.bind(null, t)));
				}, function(e) {
					return n._waitingQueue.push(I(t.bind(null, e)));
				}).finally(function() {
					n._waitingFor === i && (n._waitingFor = null);
				});
			});
		}, Zt.prototype.abort = function() {
			this.active && (this.active = !1, this.idbtrans && this.idbtrans.abort(), this._reject(new j.Abort()));
		}, Zt.prototype.table = function(e) {
			var t = this._memoizedTables ||= {};
			if (l(t, e)) return t[e];
			var n = this.schema[e];
			if (n) return (n = new this.db.Table(e, n, this)).core = this.db.core.table(e), t[e] = n;
			throw new j.NotFound("Table " + e + " not part of transaction");
		}, Zt);
		function Zt() {}
		function Qt(e, t, n, r, i, a, o, s) {
			return {
				name: e,
				keyPath: t,
				unique: n,
				multi: r,
				auto: i,
				compound: a,
				src: (n && !o ? "&" : "") + (r ? "*" : "") + (i ? "++" : "") + $t(t),
				type: s
			};
		}
		function $t(e) {
			return typeof e == "string" ? e : e ? "[" + [].join.call(e, "+") + "]" : "";
		}
		function en(e, t, n) {
			return {
				name: e,
				primKey: t,
				indexes: n,
				mappedClass: null,
				idxByName: (r = function(e) {
					return [e.name, e];
				}, n.reduce(function(e, t, n) {
					return t = r(t, n), t && (e[t[0]] = t[1]), e;
				}, {}))
			};
			var r;
		}
		var tn = function(e) {
			try {
				return e.only([[]]), tn = function() {
					return [[]];
				}, [[]];
			} catch {
				return tn = function() {
					return ft;
				}, ft;
			}
		};
		function nn(e) {
			return e == null ? function() {} : typeof e == "string" ? (t = e).split(".").length === 1 ? function(e) {
				return e[t];
			} : function(e) {
				return b(e, t);
			} : function(t) {
				return b(t, e);
			};
			var t;
		}
		function rn(e) {
			return [].slice.call(e);
		}
		var an = 0;
		function on(e) {
			return e == null ? ":id" : typeof e == "string" ? e : `[${e.join("+")}]`;
		}
		function sn(e, t, n) {
			function r(e) {
				if (e.type === 3) return null;
				if (e.type === 4) throw Error("Cannot convert never type to IDBKeyRange");
				var n = e.lower, r = e.upper, i = e.lowerOpen, e = e.upperOpen;
				return n === void 0 ? r === void 0 ? null : t.upperBound(r, !!e) : r === void 0 ? t.lowerBound(n, !!i) : t.bound(n, r, !!i, !!e);
			}
			function i(e) {
				var t, n, i = e.name;
				return {
					name: i,
					schema: e,
					mutate: function(e) {
						var t = e.trans, n = e.type, a = e.keys, o = e.values, s = e.range;
						return new Promise(function(e, c) {
							e = I(e);
							var l = t.objectStore(i), u = l.keyPath == null, d = n === "put" || n === "add";
							if (!d && n !== "delete" && n !== "deleteRange") throw Error("Invalid operation type: " + n);
							var f, p = (a || o || { length: 1 }).length;
							if (a && o && a.length !== o.length) throw Error("Given keys array must have same length as given values array.");
							if (p === 0) return e({
								numFailures: 0,
								failures: {},
								results: [],
								lastResult: void 0
							});
							function m(e) {
								++_, G(e);
							}
							var h = [], g = [], _ = 0;
							if (n === "deleteRange") {
								if (s.type === 4) return e({
									numFailures: _,
									failures: g,
									results: [],
									lastResult: void 0
								});
								s.type === 3 ? h.push(f = l.clear()) : h.push(f = l.delete(r(s)));
							} else {
								var u = d ? u ? [o, a] : [o, null] : [a, null], v = u[0], y = u[1];
								if (d) for (var b = 0; b < p; ++b) h.push(f = y && y[b] !== void 0 ? l[n](v[b], y[b]) : l[n](v[b])), f.onerror = m;
								else for (b = 0; b < p; ++b) h.push(f = l[n](v[b])), f.onerror = m;
							}
							function x(t) {
								t = t.target.result, h.forEach(function(e, t) {
									return e.error != null && (g[t] = e.error);
								}), e({
									numFailures: _,
									failures: g,
									results: n === "delete" ? a : h.map(function(e) {
										return e.result;
									}),
									lastResult: t
								});
							}
							f.onerror = function(e) {
								m(e), x(e);
							}, f.onsuccess = x;
						});
					},
					getMany: function(e) {
						var t = e.trans, n = e.keys;
						return new Promise(function(e, r) {
							e = I(e);
							for (var a, o = t.objectStore(i), s = n.length, c = Array(s), l = 0, u = 0, d = function(t) {
								t = t.target, c[t._pos] = t.result, ++u === l && e(c);
							}, f = W(r), p = 0; p < s; ++p) n[p] != null && ((a = o.get(n[p]))._pos = p, a.onsuccess = d, a.onerror = f, ++l);
							l === 0 && e(c);
						});
					},
					get: function(e) {
						var t = e.trans, n = e.key;
						return new Promise(function(e, r) {
							e = I(e);
							var a = t.objectStore(i).get(n);
							a.onsuccess = function(t) {
								return e(t.target.result);
							}, a.onerror = W(r);
						});
					},
					query: (t = c, n = l, function(e) {
						return new Promise(function(a, o) {
							a = I(a);
							var s, c, l, u, d = e.trans, f = e.values, p = e.limit, m = e.query, h = (h = e.direction) ?? "next", g = p === Infinity ? void 0 : p, _ = m.index, m = m.range, d = d.objectStore(i), d = _.isPrimaryKey ? d : d.index(_.name), _ = r(m);
							if (p === 0) return a({ result: [] });
							n ? (m = {
								query: _,
								count: g,
								direction: h
							}, (s = f ? d.getAll(m) : d.getAllKeys(m)).onsuccess = function(e) {
								return a({ result: e.target.result });
							}, s.onerror = W(o)) : t && h === "next" ? ((s = f ? d.getAll(_, g) : d.getAllKeys(_, g)).onsuccess = function(e) {
								return a({ result: e.target.result });
							}, s.onerror = W(o)) : (c = 0, l = !f && "openKeyCursor" in d ? d.openKeyCursor(_, h) : d.openCursor(_, h), u = [], l.onsuccess = function() {
								var e = l.result;
								return !e || (u.push(f ? e.value : e.primaryKey), ++c === p) ? a({ result: u }) : void e.continue();
							}, l.onerror = W(o));
						});
					}),
					openCursor: function(e) {
						var t = e.trans, n = e.values, a = e.query, o = e.reverse, s = e.unique;
						return new Promise(function(e, c) {
							e = I(e);
							var l = a.index, u = a.range, d = t.objectStore(i), d = l.isPrimaryKey ? d : d.index(l.name), l = o ? s ? "prevunique" : "prev" : s ? "nextunique" : "next", f = !n && "openKeyCursor" in d ? d.openKeyCursor(r(u), l) : d.openCursor(r(u), l);
							f.onerror = W(c), f.onsuccess = I(function(n) {
								var r, i, a, o, s = f.result;
								s ? (s.___id = ++an, s.done = !1, r = s.continue.bind(s), i = (i = s.continuePrimaryKey) && i.bind(s), a = s.advance.bind(s), o = function() {
									throw Error("Cursor not stopped");
								}, s.trans = t, s.stop = s.continue = s.continuePrimaryKey = s.advance = function() {
									throw Error("Cursor not started");
								}, s.fail = I(c), s.next = function() {
									var e = this, t = 1;
									return this.start(function() {
										return t-- ? e.continue() : e.stop();
									}).then(function() {
										return e;
									});
								}, s.start = function(e) {
									function t() {
										if (f.result) try {
											e();
										} catch (e) {
											s.fail(e);
										}
										else s.done = !0, s.start = function() {
											throw Error("Cursor behind last entry");
										}, s.stop();
									}
									var n = new Promise(function(e, t) {
										e = I(e), f.onerror = W(t), s.fail = t, s.stop = function(t) {
											s.stop = s.continue = s.continuePrimaryKey = s.advance = o, e(t);
										};
									});
									return f.onsuccess = I(function(e) {
										f.onsuccess = t, t();
									}), s.continue = r, s.continuePrimaryKey = i, s.advance = a, t(), n;
								}, e(s)) : e(null);
							}, c);
						});
					},
					count: function(e) {
						var t = e.query, n = e.trans, a = t.index, o = t.range;
						return new Promise(function(e, t) {
							var s = n.objectStore(i), s = a.isPrimaryKey ? s : s.index(a.name), c = r(o), c = c ? s.count(c) : s.count();
							c.onsuccess = I(function(t) {
								return e(t.target.result);
							}), c.onerror = W(t);
						});
					}
				};
			}
			o = n, s = rn((n = e).objectStoreNames), u = 0 < s.length ? o.objectStore(s[0]) : {};
			var o, n = {
				schema: {
					name: n.name,
					tables: s.map(function(e) {
						return o.objectStore(e);
					}).map(function(e) {
						var t = e.keyPath, n = e.autoIncrement, r = a(t), i = {}, r = {
							name: e.name,
							primaryKey: {
								name: null,
								isPrimaryKey: !0,
								outbound: t == null,
								compound: r,
								keyPath: t,
								autoIncrement: n,
								unique: !0,
								extractKey: nn(t)
							},
							indexes: rn(e.indexNames).map(function(t) {
								return e.index(t);
							}).map(function(e) {
								var t = e.name, n = e.unique, r = e.multiEntry, e = e.keyPath, t = {
									name: t,
									compound: a(e),
									keyPath: e,
									unique: n,
									multiEntry: r,
									extractKey: nn(e)
								};
								return i[on(e)] = t;
							}),
							getIndexByKeyPath: function(e) {
								return i[on(e)];
							}
						};
						return i[":id"] = r.primaryKey, t != null && (i[on(t)] = r.primaryKey), r;
					})
				},
				hasGetAll: 0 < s.length && "getAll" in u && !(typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604),
				hasIdb3Features: "getAllRecords" in u
			}, s = n.schema, c = n.hasGetAll, l = n.hasIdb3Features, u = s.tables.map(i), d = {};
			return u.forEach(function(e) {
				return d[e.name] = e;
			}), {
				stack: "dbcore",
				transaction: e.transaction.bind(e),
				table: function(e) {
					if (d[e]) return d[e];
					throw Error(`Table '${e}' not found`);
				},
				MIN_KEY: -Infinity,
				MAX_KEY: tn(t),
				schema: s
			};
		}
		function cn(e, n, r, i) {
			return r = r.IDBKeyRange, n = sn(n, r, i), { dbcore: e.dbcore.reduce(function(e, n) {
				return n = n.create, t(t({}, e), n(e));
			}, n) };
		}
		function ln(e, t) {
			var n = t.db, n = cn(e._middlewares, n, e._deps, t);
			e.core = n.dbcore, e.tables.forEach(function(t) {
				var n = t.name;
				e.core.schema.tables.some(function(e) {
					return e.name === n;
				}) && (t.core = e.core.table(n), e[n] instanceof e.Table) && (e[n].core = t.core);
			});
		}
		function un(e, t, n, r) {
			n.forEach(function(n) {
				var i = r[n];
				t.forEach(function(t) {
					var r = function e(t, n) {
						return m(t, n) || (t = s(t)) && e(t, n);
					}(t, n);
					(!r || "value" in r && r.value === void 0) && (t === e.Transaction.prototype || t instanceof e.Transaction ? f(t, n, {
						get: function() {
							return this.table(n);
						},
						set: function(e) {
							d(this, n, {
								value: e,
								writable: !0,
								configurable: !0,
								enumerable: !0
							});
						}
					}) : t[n] = new e.Table(n, i));
				});
			});
		}
		function dn(e, t) {
			t.forEach(function(t) {
				for (var n in t) t[n] instanceof e.Table && delete t[n];
			});
		}
		function K(e, t) {
			return e._cfg.version - t._cfg.version;
		}
		function fn(e, t, n, r) {
			var a = e._dbSchema, o = (n.objectStoreNames.contains("$meta") && !a.$meta && (a.$meta = en("$meta", vn("")[0], []), e._storeNames.push("$meta")), e._createTransaction("readwrite", e._storeNames, a)), s = (o.create(n), o._completion.catch(r), o._reject.bind(o)), c = P.transless || P;
			nt(function() {
				if (P.trans = o, P.transless = c, t !== 0) return ln(e, n), l = t, ((r = o).storeNames.includes("$meta") ? r.table("$meta").get("version").then(function(e) {
					return e ?? l;
				}) : F.resolve(l)).then(function(t) {
					var r = e, a = t, s = o, c = n, l = [], t = r._versions, u = r._dbSchema = gn(0, r.idbdb, c);
					return (t = t.filter(function(e) {
						return e._cfg.version >= a;
					})).length === 0 ? F.resolve() : (t.forEach(function(e) {
						l.push(function() {
							var t, n, o, l = u, d = e._cfg.dbschema, f = (_n(r, l, c), _n(r, d, c), u = r._dbSchema = d, pn(l, d)), p = (f.add.forEach(function(e) {
								mn(c, e[0], e[1].primKey, e[1].indexes);
							}), f.change.forEach(function(e) {
								if (e.recreate) throw new j.Upgrade("Not yet support for changing primary key");
								var t = c.objectStore(e.name);
								e.add.forEach(function(e) {
									return hn(t, e);
								}), e.change.forEach(function(e) {
									t.deleteIndex(e.name), hn(t, e);
								}), e.del.forEach(function(e) {
									return t.deleteIndex(e);
								});
							}), e._cfg.contentUpgrade);
							if (p && e._cfg.version > a) return ln(r, c), s._memoizedTables = {}, t = S(d), f.del.forEach(function(e) {
								t[e] = l[e];
							}), dn(r, [r.Transaction.prototype]), un(r, [r.Transaction.prototype], i(t), t), s.schema = t, (n = oe(p)) && rt(), d = F.follow(function() {
								var e;
								(o = p(s)) && n && (e = it.bind(null, null), o.then(e, e));
							}), o && typeof o.then == "function" ? F.resolve(o) : d.then(function() {
								return o;
							});
						}), l.push(function(t) {
							var n = e._cfg.dbschema, i = t;
							[].slice.call(i.db.objectStoreNames).forEach(function(e) {
								return n[e] == null && i.db.deleteObjectStore(e);
							}), dn(r, [r.Transaction.prototype]), un(r, [r.Transaction.prototype], r._storeNames, r._dbSchema), s.schema = r._dbSchema;
						}), l.push(function(t) {
							r.idbdb.objectStoreNames.contains("$meta") && (Math.ceil(r.idbdb.version / 10) === e._cfg.version ? (r.idbdb.deleteObjectStore("$meta"), delete r._dbSchema.$meta, r._storeNames = r._storeNames.filter(function(e) {
								return e !== "$meta";
							})) : t.objectStore("$meta").put(e._cfg.version, "version"));
						});
					}), function e() {
						return l.length ? F.resolve(l.shift()(s.idbtrans)).then(e) : F.resolve();
					}().then(function() {
						J(u, c);
					}));
				}).catch(s);
				var r, l;
				i(a).forEach(function(e) {
					mn(n, e, a[e].primKey, a[e].indexes);
				}), ln(e, n), F.follow(function() {
					return e.on.populate.fire(o);
				}).catch(s);
			});
		}
		function q(e, t) {
			J(e._dbSchema, t), t.db.version % 10 != 0 || t.objectStoreNames.contains("$meta") || t.db.createObjectStore("$meta").add(Math.ceil(t.db.version / 10 - 1), "version");
			var n = gn(0, e.idbdb, t);
			_n(e, e._dbSchema, t);
			for (var r = 0, i = pn(n, e._dbSchema).change; r < i.length; r++) {
				var a = ((e) => {
					if (e.change.length || e.recreate) return console.warn(`Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`), { value: void 0 };
					var n = t.objectStore(e.name);
					e.add.forEach(function(t) {
						Se && console.debug(`Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`), hn(n, t);
					});
				})(i[r]);
				if (typeof a == "object") return a.value;
			}
		}
		function pn(e, t) {
			var n, r = {
				del: [],
				add: [],
				change: []
			};
			for (n in e) t[n] || r.del.push(n);
			for (n in t) {
				var i = e[n], a = t[n];
				if (i) {
					var o = {
						name: n,
						def: a,
						recreate: !1,
						del: [],
						add: [],
						change: []
					};
					if ("" + (i.primKey.keyPath || "") != "" + (a.primKey.keyPath || "") || i.primKey.auto !== a.primKey.auto) o.recreate = !0, r.change.push(o);
					else {
						var s = i.idxByName, c = a.idxByName, l = void 0;
						for (l in s) c[l] || o.del.push(l);
						for (l in c) {
							var u = s[l], d = c[l];
							u ? u.src !== d.src && o.change.push(d) : o.add.push(d);
						}
						(0 < o.del.length || 0 < o.add.length || 0 < o.change.length) && r.change.push(o);
					}
				} else r.add.push([n, a]);
			}
			return r;
		}
		function mn(e, t, n, r) {
			var i = e.db.createObjectStore(t, n.keyPath ? {
				keyPath: n.keyPath,
				autoIncrement: n.auto
			} : { autoIncrement: n.auto });
			r.forEach(function(e) {
				return hn(i, e);
			});
		}
		function J(e, t) {
			i(e).forEach(function(n) {
				t.db.objectStoreNames.contains(n) || (Se && console.debug("Dexie: Creating missing table", n), mn(t, n, e[n].primKey, e[n].indexes));
			});
		}
		function hn(e, t) {
			e.createIndex(t.name, t.keyPath, {
				unique: t.unique,
				multiEntry: t.multi
			});
		}
		function gn(e, t, n) {
			var r = {};
			return g(t.objectStoreNames, 0).forEach(function(e) {
				for (var t = n.objectStore(e), i = Qt($t(c = t.keyPath), c || "", !0, !1, !!t.autoIncrement, c && typeof c != "string", !0), a = [], o = 0; o < t.indexNames.length; ++o) {
					var s = t.index(t.indexNames[o]), c = s.keyPath, s = Qt(s.name, c, !!s.unique, !!s.multiEntry, !1, c && typeof c != "string", !1);
					a.push(s);
				}
				r[e] = en(e, i, a);
			}), r;
		}
		function _n(e, t, n) {
			for (var i = n.db.objectStoreNames, a = 0; a < i.length; ++a) {
				var o = i[a], s = n.objectStore(o);
				e._hasGetAll = "getAll" in s;
				for (var c = 0; c < s.indexNames.length; ++c) {
					var l, u = s.indexNames[c], d = s.index(u).keyPath, d = typeof d == "string" ? d : "[" + g(d).join("+") + "]";
					t[o] && (l = t[o].idxByName[d]) && (l.name = u, delete t[o].idxByName[d], t[o].idxByName[u] = l);
				}
			}
			typeof navigator < "u" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && r.WorkerGlobalScope && r instanceof r.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604 && (e._hasGetAll = !1);
		}
		function vn(e) {
			return e.split(",").map(function(e, t) {
				var n = e.split(":"), r = (r = n[1])?.trim(), n = (e = n[0].trim()).replace(/([&*]|\+\+)/g, ""), i = /^\[/.test(n) ? n.match(/^\[(.*)\]$/)[1].split("+") : n;
				return Qt(n, i || null, /\&/.test(e), /\*/.test(e), /\+\+/.test(e), a(i), t === 0, r);
			});
		}
		bn.prototype._createTableSchema = en, bn.prototype._parseIndexSyntax = vn, bn.prototype._parseStoresSpec = function(e, t) {
			var n = this;
			i(e).forEach(function(r) {
				if (e[r] !== null) {
					var i = n._parseIndexSyntax(e[r]), a = i.shift();
					if (!a) throw new j.Schema("Invalid schema for table " + r + ": " + e[r]);
					if (a.unique = !0, a.multi) throw new j.Schema("Primary key cannot be multiEntry*");
					i.forEach(function(e) {
						if (e.auto) throw new j.Schema("Only primary key can be marked as autoIncrement (++)");
						if (!e.keyPath) throw new j.Schema("Index must have a name and cannot be an empty string");
					}), a = n._createTableSchema(r, a, i), t[r] = a;
				}
			});
		}, bn.prototype.stores = function(e) {
			var t = this.db, e = (this._cfg.storesSource = this._cfg.storesSource ? o(this._cfg.storesSource, e) : e, t._versions), n = {}, r = {};
			return e.forEach(function(e) {
				o(n, e._cfg.storesSource), r = e._cfg.dbschema = {}, e._parseStoresSpec(n, r);
			}), t._dbSchema = r, dn(t, [
				t._allTables,
				t,
				t.Transaction.prototype
			]), un(t, [
				t._allTables,
				t,
				t.Transaction.prototype,
				this._cfg.tables
			], i(r), r), t._storeNames = i(r), this;
		}, bn.prototype.upgrade = function(e) {
			return this._cfg.contentUpgrade = xe(this._cfg.contentUpgrade || M, e), this;
		};
		var yn = bn;
		function bn() {}
		var xn = (() => {
			var e, t, n;
			return typeof FinalizationRegistry < "u" && typeof WeakRef < "u" ? (e = /* @__PURE__ */ new Set(), t = new FinalizationRegistry(function(t) {
				e.delete(t);
			}), {
				toArray: function() {
					return Array.from(e).map(function(e) {
						return e.deref();
					}).filter(function(e) {
						return e !== void 0;
					});
				},
				add: function(n) {
					var r = new WeakRef(n._novip);
					e.add(r), t.register(n._novip, r, r), e.size > n._options.maxConnections && (r = e.values().next().value, e.delete(r), t.unregister(r));
				},
				remove: function(n) {
					if (n) for (var r = e.values(), i = r.next(); !i.done;) {
						var a = i.value;
						if (a.deref() === n._novip) return e.delete(a), void t.unregister(a);
						i = r.next();
					}
				}
			}) : (n = [], {
				toArray: function() {
					return n;
				},
				add: function(e) {
					n.push(e._novip);
				},
				remove: function(e) {
					e && (e = n.indexOf(e._novip)) !== -1 && n.splice(e, 1);
				}
			});
		})();
		function Sn(e, t) {
			var n = e._dbNamesDB;
			return n || (n = e._dbNamesDB = new or(ht, {
				addons: [],
				indexedDB: e,
				IDBKeyRange: t
			})).version(1).stores({ dbnames: "name" }), n.table("dbnames");
		}
		function Cn(e) {
			return e && typeof e.databases == "function";
		}
		function wn(e) {
			return nt(function() {
				return P.letThrough = !0, e();
			});
		}
		function Tn(e) {
			return !("from" in e);
		}
		var Y = function(e, t) {
			var n;
			if (!this) return n = new Y(), e && "d" in e && o(n, e), n;
			o(this, arguments.length ? {
				d: 1,
				from: e,
				to: 1 < arguments.length ? t : e
			} : { d: 0 });
		};
		function En(e, t, n) {
			var r = z(t, n);
			if (!isNaN(r)) {
				if (0 < r) throw RangeError();
				if (Tn(e)) return o(e, {
					from: t,
					to: n,
					d: 1
				});
				var r = e.l, i = e.r;
				if (z(n, e.from) < 0) return r ? En(r, t, n) : e.l = {
					from: t,
					to: n,
					d: 1,
					l: null,
					r: null
				}, An(e);
				if (0 < z(t, e.to)) return i ? En(i, t, n) : e.r = {
					from: t,
					to: n,
					d: 1,
					l: null,
					r: null
				}, An(e);
				z(t, e.from) < 0 && (e.from = t, e.l = null, e.d = i ? i.d + 1 : 1), 0 < z(n, e.to) && (e.to = n, e.r = null, e.d = e.l ? e.l.d + 1 : 1), t = !e.r, r && !e.l && Dn(e, r), i && t && Dn(e, i);
			}
		}
		function Dn(e, t) {
			Tn(t) || function e(t, n) {
				var r = n.from, i = n.l, a = n.r;
				En(t, r, n.to), i && e(t, i), a && e(t, a);
			}(e, t);
		}
		function On(e, t) {
			var n = kn(t), r = n.next();
			if (!r.done) for (var i = r.value, a = kn(e), o = a.next(i.from), s = o.value; !r.done && !o.done;) {
				if (z(s.from, i.to) <= 0 && 0 <= z(s.to, i.from)) return !0;
				z(i.from, s.from) < 0 ? i = (r = n.next(s.from)).value : s = (o = a.next(i.from)).value;
			}
			return !1;
		}
		function kn(e) {
			var t = Tn(e) ? null : {
				s: 0,
				n: e
			};
			return { next: function(e) {
				for (var n = 0 < arguments.length; t;) switch (t.s) {
					case 0: if (t.s = 1, n) for (; t.n.l && z(e, t.n.from) < 0;) t = {
						up: t,
						n: t.n.l,
						s: 1
					};
					else for (; t.n.l;) t = {
						up: t,
						n: t.n.l,
						s: 1
					};
					case 1: if (t.s = 2, !n || z(e, t.n.to) <= 0) return {
						value: t.n,
						done: !1
					};
					case 2: if (t.n.r) {
						t.s = 3, t = {
							up: t,
							n: t.n.r,
							s: 0
						};
						continue;
					}
					case 3: t = t.up;
				}
				return { done: !0 };
			} };
		}
		function An(e) {
			var n, r, i, a = ((a = e.r)?.d || 0) - ((a = e.l)?.d || 0), a = 1 < a ? "r" : a < -1 ? "l" : "";
			a && (n = a == "r" ? "l" : "r", r = t({}, e), i = e[a], e.from = i.from, e.to = i.to, e[a] = i[a], r[a] = i[n], (e[n] = r).d = jn(r)), e.d = jn(e);
		}
		function jn(e) {
			var t = e.r, e = e.l;
			return (t ? e ? Math.max(t.d, e.d) : t.d : e ? e.d : 0) + 1;
		}
		function Mn(e, t) {
			return i(t).forEach(function(n) {
				e[n] ? Dn(e[n], t[n]) : e[n] = function e(t) {
					var n, r, i = {};
					for (n in t) l(t, n) && (r = t[n], i[n] = !r || typeof r != "object" || te.has(r.constructor) ? r : e(r));
					return i;
				}(t[n]);
			}), e;
		}
		function Nn(e, t) {
			return e.all || t.all || Object.keys(e).some(function(n) {
				return t[n] && On(t[n], e[n]);
			});
		}
		u(Y.prototype, ((A = {
			add: function(e) {
				return Dn(this, e), this;
			},
			addKey: function(e) {
				return En(this, e, e), this;
			},
			addKeys: function(e) {
				var t = this;
				return e.forEach(function(e) {
					return En(t, e, e);
				}), this;
			},
			hasKey: function(e) {
				var t = kn(this).next(e).value;
				return t && z(t.from, e) <= 0 && 0 <= z(t.to, e);
			}
		})[T] = function() {
			return kn(this);
		}, A));
		var Pn = {}, Fn = {}, In = !1;
		function Ln(e) {
			Mn(Fn, e), In || (In = !0, setTimeout(function() {
				In = !1, Rn(Fn, !(Fn = {}));
			}, 0));
		}
		function Rn(e, t) {
			t === void 0 && (t = !1);
			var n = /* @__PURE__ */ new Set();
			if (e.all) for (var r = 0, i = Object.values(Pn); r < i.length; r++) zn(s = i[r], e, n, t);
			else for (var a in e) {
				var o, s, a = /^idb\:\/\/(.*)\/(.*)\//.exec(a);
				a && (o = a[1], a = a[2], s = Pn[`idb://${o}/${a}`]) && zn(s, e, n, t);
			}
			n.forEach(function(e) {
				return e();
			});
		}
		function zn(e, t, n, r) {
			for (var i = [], a = 0, o = Object.entries(e.queries.query); a < o.length; a++) {
				for (var s = o[a], c = s[0], l = [], u = 0, d = s[1]; u < d.length; u++) {
					var f = d[u];
					Nn(t, f.obsSet) ? f.subscribers.forEach(function(e) {
						return n.add(e);
					}) : r && l.push(f);
				}
				r && i.push([c, l]);
			}
			if (r) for (var p = 0, m = i; p < m.length; p++) {
				var h = m[p], c = h[0], l = h[1];
				e.queries.query[c] = l;
			}
		}
		function Bn(e) {
			var t = e._state, n = e._deps.indexedDB;
			if (t.isBeingOpened || e.idbdb) return t.dbReadyPromise.then(function() {
				return t.dbOpenError ? R(t.dbOpenError) : e;
			});
			t.isBeingOpened = !0, t.dbOpenError = null, t.openComplete = !1;
			var r = t.openCanceller, a = Math.round(10 * e.verno), o = !1;
			function s() {
				if (t.openCanceller !== r) throw new j.DatabaseClosed("db.open() was cancelled");
			}
			function c() {
				return new F(function(r, l) {
					if (s(), !n) throw new j.MissingAPI();
					var u = e.name, p = t.autoSchema || !a ? n.open(u) : n.open(u, a);
					if (!p) throw new j.MissingAPI();
					p.onerror = W(l), p.onblocked = I(e._fireOnBlocked), p.onupgradeneeded = I(function(r) {
						var i;
						d = p.transaction, t.autoSchema && !e._options.allowEmptyDB ? (p.onerror = G, d.abort(), p.result.close(), (i = n.deleteDatabase(u)).onsuccess = i.onerror = I(function() {
							l(new j.NoSuchDatabase(`Database ${u} doesnt exist`));
						})) : (d.onerror = W(l), i = r.oldVersion > 2 ** 62 ? 0 : r.oldVersion, f = i < 1, e.idbdb = p.result, o && q(e, d), fn(e, i / 10, d, l));
					}, l), p.onsuccess = I(function() {
						d = null;
						var n, s, l, m, h, _, v = e.idbdb = p.result, y = g(v.objectStoreNames);
						if (0 < y.length) try {
							var b = v.transaction((h = y).length === 1 ? h[0] : h, "readonly");
							if (t.autoSchema) _ = v, m = b, (l = e).verno = _.version / 10, m = l._dbSchema = gn(0, _, m), l._storeNames = g(_.objectStoreNames, 0), un(l, [l._allTables], i(m), m);
							else if (_n(e, e._dbSchema, b), s = b, ((s = pn(gn(0, (n = e).idbdb, s), n._dbSchema)).add.length || s.change.some(function(e) {
								return e.add.length || e.change.length;
							})) && !o) return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."), v.close(), a = v.version + 1, o = !0, r(c());
							ln(e, b);
						} catch {}
						xn.add(e), v.onversionchange = I(function(n) {
							t.vcFired = !0, e.on("versionchange").fire(n);
						}), v.onclose = I(function() {
							e.close({ disableAutoOpen: !1 });
						}), f && (y = e._deps, h = u, Cn(_ = y.indexedDB) || h === ht || Sn(_, y.IDBKeyRange).put({ name: h }).catch(M)), r();
					}, l);
				}).catch(function(e) {
					switch (e?.name) {
						case "UnknownError":
							if (0 < t.PR1398_maxLoop) return t.PR1398_maxLoop--, console.warn("Dexie: Workaround for Chrome UnknownError on open()"), c();
							break;
						case "VersionError": if (0 < a) return a = 0, c();
					}
					return F.reject(e);
				});
			}
			var l, u = t.dbReadyResolve, d = null, f = !1;
			return F.race([r, (typeof navigator > "u" ? F.resolve() : !navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent) && indexedDB.databases ? new Promise(function(e) {
				function t() {
					return indexedDB.databases().finally(e);
				}
				l = setInterval(t, 100), t();
			}).finally(function() {
				return clearInterval(l);
			}) : Promise.resolve()).then(c)]).then(function() {
				return s(), t.onReadyBeingFired = [], F.resolve(wn(function() {
					return e.on.ready.fire(e.vip);
				})).then(function n() {
					var r;
					if (0 < t.onReadyBeingFired.length) return r = t.onReadyBeingFired.reduce(xe, M), t.onReadyBeingFired = [], F.resolve(wn(function() {
						return r(e.vip);
					})).then(n);
				});
			}).finally(function() {
				t.openCanceller === r && (t.onReadyBeingFired = null, t.isBeingOpened = !1);
			}).catch(function(n) {
				t.dbOpenError = n;
				try {
					d && d.abort();
				} catch {}
				return r === t.openCanceller && e._close(), R(n);
			}).finally(function() {
				t.openComplete = !0, u();
			}).then(function() {
				var t;
				return f && (t = {}, e.tables.forEach(function(n) {
					n.schema.indexes.forEach(function(r) {
						r.name && (t[`idb://${e.name}/${n.name}/${r.name}`] = new Y(-Infinity, [[[]]]));
					}), t[`idb://${e.name}/${n.name}/`] = t[`idb://${e.name}/${n.name}/:dels`] = new Y(-Infinity, [[[]]]);
				}), Yt(qt).fire(t), Rn(t, !0)), e;
			});
		}
		function Vn(e) {
			function t(t) {
				return e.next(t);
			}
			var n = i(t), r = i(function(t) {
				return e.throw(t);
			});
			function i(e) {
				return function(t) {
					var t = e(t), i = t.value;
					return t.done ? i : i && typeof i.then == "function" ? i.then(n, r) : a(i) ? Promise.all(i).then(n, r) : n(i);
				};
			}
			return i(t)();
		}
		function Hn(e, t, n) {
			for (var r = a(e) ? e.slice() : [e], i = 0; i < n; ++i) r.push(t);
			return r;
		}
		var Un = {
			stack: "dbcore",
			name: "VirtualIndexMiddleware",
			level: 1,
			create: function(e) {
				return t(t({}, e), { table: function(n) {
					var r = e.table(n), n = r.schema, i = Object.create(null), a = [];
					function o(e, n, r) {
						var s = on(e), c = i[s] = i[s] || [], l = e == null ? 0 : typeof e == "string" ? 1 : e.length, u = 0 < n, s = t(t({}, r), {
							name: u ? `${s}(virtual-from:${r.name})` : r.name,
							lowLevelIndex: r,
							isVirtual: u,
							keyTail: n,
							keyLength: l,
							extractKey: nn(e),
							unique: !u && r.unique
						});
						return c.push(s), s.isPrimaryKey || a.push(s), 1 < l && o(l === 2 ? e[0] : e.slice(0, l - 1), n + 1, r), c.sort(function(e, t) {
							return e.keyTail - t.keyTail;
						}), s;
					}
					var s = o(n.primaryKey.keyPath, 0, n.primaryKey);
					i[":id"] = [s];
					for (var c = 0, l = n.indexes; c < l.length; c++) {
						var u = l[c];
						o(u.keyPath, 0, u);
					}
					function d(n) {
						var r, i = n.query.index;
						return i.isVirtual ? t(t({}, n), { query: {
							index: i.lowLevelIndex,
							range: (r = n.query.range, i = i.keyTail, {
								type: r.type === 1 ? 2 : r.type,
								lower: Hn(r.lower, r.lowerOpen ? e.MAX_KEY : e.MIN_KEY, i),
								lowerOpen: !0,
								upper: Hn(r.upper, r.upperOpen ? e.MIN_KEY : e.MAX_KEY, i),
								upperOpen: !0
							})
						} }) : n;
					}
					return t(t({}, r), {
						schema: t(t({}, n), {
							primaryKey: s,
							indexes: a,
							getIndexByKeyPath: function(e) {
								return (e = i[on(e)]) && e[0];
							}
						}),
						count: function(e) {
							return r.count(d(e));
						},
						query: function(e) {
							return r.query(d(e));
						},
						openCursor: function(t) {
							var n = t.query.index, i = n.keyTail, a = n.keyLength;
							return n.isVirtual ? r.openCursor(d(t)).then(function(e) {
								return e && o(e);
							}) : r.openCursor(t);
							function o(n) {
								return Object.create(n, {
									continue: { value: function(r) {
										r == null ? t.unique ? n.continue(n.key.slice(0, a).concat(t.reverse ? e.MIN_KEY : e.MAX_KEY, i)) : n.continue() : n.continue(Hn(r, t.reverse ? e.MAX_KEY : e.MIN_KEY, i));
									} },
									continuePrimaryKey: { value: function(t, r) {
										n.continuePrimaryKey(Hn(t, e.MAX_KEY, i), r);
									} },
									primaryKey: { get: function() {
										return n.primaryKey;
									} },
									key: { get: function() {
										var e = n.key;
										return a === 1 ? e[0] : e.slice(0, a);
									} },
									value: { get: function() {
										return n.value;
									} }
								});
							}
						}
					});
				} });
			}
		};
		function Wn(e, t, n, r) {
			return n ||= {}, r ||= "", i(e).forEach(function(i) {
				var a, o, s;
				l(t, i) ? (a = e[i], o = t[i], typeof a == "object" && typeof o == "object" && a && o ? (s = ae(a)) === ae(o) ? s === "Object" ? Wn(a, o, n, r + i + ".") : a !== o && (n[r + i] = t[i]) : n[r + i] = t[i] : a !== o && (n[r + i] = t[i])) : n[r + i] = void 0;
			}), i(t).forEach(function(i) {
				l(e, i) || (n[r + i] = t[i]);
			}), n;
		}
		function Gn(e, t) {
			return t.type === "delete" ? t.keys : t.keys || t.values.map(e.extractKey);
		}
		var Kn = {
			stack: "dbcore",
			name: "HooksMiddleware",
			level: 2,
			create: function(e) {
				return t(t({}, e), { table: function(r) {
					var i = e.table(r), a = i.schema.primaryKey;
					return t(t({}, i), { mutate: function(e) {
						var o = P.trans, s = o.table(r).hook, c = s.deleting, u = s.creating, d = s.updating;
						switch (e.type) {
							case "add":
								if (u.fire === M) break;
								return o._promise("readwrite", function() {
									return f(e);
								}, !0);
							case "put":
								if (u.fire === M && d.fire === M) break;
								return o._promise("readwrite", function() {
									return f(e);
								}, !0);
							case "delete":
								if (c.fire === M) break;
								return o._promise("readwrite", function() {
									return f(e);
								}, !0);
							case "deleteRange":
								if (c.fire === M) break;
								return o._promise("readwrite", function() {
									return function e(n, r, o) {
										return i.query({
											trans: n,
											values: !1,
											query: {
												index: a,
												range: r
											},
											limit: o
										}).then(function(i) {
											var a = i.result;
											return f({
												type: "delete",
												keys: a,
												trans: n
											}).then(function(i) {
												return 0 < i.numFailures ? Promise.reject(i.failures[0]) : a.length < o ? {
													failures: [],
													numFailures: 0,
													lastResult: void 0
												} : e(n, t(t({}, r), {
													lower: a[a.length - 1],
													lowerOpen: !0
												}), o);
											});
										});
									}(e.trans, e.range, 1e4);
								}, !0);
						}
						return i.mutate(e);
						function f(e) {
							var r, o, s, f = P.trans, p = e.keys || Gn(a, e);
							if (p) return (e = e.type === "add" || e.type === "put" ? t(t({}, e), { keys: p }) : t({}, e)).type !== "delete" && (e.values = n([], e.values, !0)), e.keys &&= n([], e.keys, !0), r = i, s = p, ((o = e).type === "add" ? Promise.resolve([]) : r.getMany({
								trans: o.trans,
								keys: s,
								cache: "immutable"
							})).then(function(t) {
								var n = p.map(function(n, r) {
									var i, o, s, p = t[r], m = {
										onerror: null,
										onsuccess: null
									};
									return e.type === "delete" ? c.fire.call(m, n, p, f) : e.type === "add" || p === void 0 ? (i = u.fire.call(m, n, e.values[r], f), n == null && i != null && (e.keys[r] = n = i, a.outbound || x(e.values[r], a.keyPath, n))) : (i = Wn(p, e.values[r]), (o = d.fire.call(m, i, n, p, f)) && (s = e.values[r], Object.keys(o).forEach(function(e) {
										l(s, e) ? s[e] = o[e] : x(s, e, o[e]);
									}))), m;
								});
								return i.mutate(e).then(function(r) {
									for (var i = r.failures, a = r.results, o = r.numFailures, r = r.lastResult, s = 0; s < p.length; ++s) {
										var c = (a || p)[s], l = n[s];
										c == null ? l.onerror && l.onerror(i[s]) : l.onsuccess && l.onsuccess(e.type === "put" && t[s] ? e.values[s] : c);
									}
									return {
										failures: i,
										results: a,
										numFailures: o,
										lastResult: r
									};
								}).catch(function(e) {
									return n.forEach(function(t) {
										return t.onerror && t.onerror(e);
									}), Promise.reject(e);
								});
							});
							throw Error("Keys missing");
						}
					} });
				} });
			}
		};
		function qn(e, t, n) {
			try {
				if (!t || t.keys.length < e.length) return null;
				for (var r = [], i = 0, a = 0; i < t.keys.length && a < e.length; ++i) z(t.keys[i], e[a]) === 0 && (r.push(n ? re(t.values[i]) : t.values[i]), ++a);
				return r.length === e.length ? r : null;
			} catch {
				return null;
			}
		}
		var Jn = {
			stack: "dbcore",
			level: -1,
			create: function(e) {
				return { table: function(n) {
					var r = e.table(n);
					return t(t({}, r), {
						getMany: function(e) {
							var t;
							return e.cache ? (t = qn(e.keys, e.trans._cache, e.cache === "clone")) ? F.resolve(t) : r.getMany(e).then(function(t) {
								return e.trans._cache = {
									keys: e.keys,
									values: e.cache === "clone" ? re(t) : t
								}, t;
							}) : r.getMany(e);
						},
						mutate: function(e) {
							return e.type !== "add" && (e.trans._cache = null), r.mutate(e);
						}
					});
				} };
			}
		};
		function Yn(e, t) {
			return e.trans.mode === "readonly" && !!e.subscr && !e.trans.explicit && e.trans.db._options.cache !== "disabled" && !t.schema.primaryKey.outbound;
		}
		function Xn(e, t) {
			switch (e) {
				case "query": return t.values && !t.unique;
				case "get":
				case "getMany":
				case "count":
				case "openCursor": return !1;
			}
		}
		var Zn = {
			stack: "dbcore",
			level: 0,
			name: "Observability",
			create: function(e) {
				var n = e.schema.name, r = new Y(e.MIN_KEY, e.MAX_KEY);
				return t(t({}, e), {
					transaction: function(t, n, r) {
						if (P.subscr && n !== "readonly") throw new j.ReadOnly(`Readwrite transaction in liveQuery context. Querier source: ${P.querier}`);
						return e.transaction(t, n, r);
					},
					table: function(o) {
						function s(t) {
							var t = t.query;
							return [t.index, new Y((t = t.range).lower ?? e.MIN_KEY, t.upper ?? e.MAX_KEY)];
						}
						var c = e.table(o), l = c.schema, u = l.primaryKey, d = l.indexes, f = u.extractKey, p = u.outbound, m = u.autoIncrement && d.filter(function(e) {
							return e.compound && e.keyPath.includes(u.keyPath);
						}), h = t(t({}, c), { mutate: function(t) {
							function i(e) {
								return e = `idb://${n}/${o}/${e}`, h[e] || (h[e] = new Y());
							}
							var s, d, f, p = t.trans, h = t.mutatedParts ||= {}, g = i(""), _ = i(":dels"), v = t.type, y = t.type === "deleteRange" ? [t.range] : t.type === "delete" ? [t.keys] : t.values.length < 50 ? [Gn(u, t).filter(function(e) {
								return e;
							}), t.values] : [], b = y[0], y = y[1], x = t.trans._cache;
							return a(b) ? (g.addKeys(b), (v = v === "delete" || b.length === y.length ? qn(b, x) : null) || _.addKeys(b), (v || y) && (s = i, d = v, f = y, l.indexes.forEach(function(e) {
								var t = s(e.name || "");
								function n(t) {
									return t == null ? null : e.extractKey(t);
								}
								function r(n) {
									e.multiEntry && a(n) ? n.forEach(function(e) {
										return t.addKey(e);
									}) : t.addKey(n);
								}
								(d || f).forEach(function(e, t) {
									var i = d && n(d[t]), t = f && n(f[t]);
									z(i, t) !== 0 && (i != null && r(i), t != null) && r(t);
								});
							}))) : b ? (y = {
								from: (x = b.lower) ?? e.MIN_KEY,
								to: (v = b.upper) ?? e.MAX_KEY
							}, _.add(y), g.add(y)) : (g.add(r), _.add(r), l.indexes.forEach(function(e) {
								return i(e.name).add(r);
							})), c.mutate(t).then(function(e) {
								return !b || t.type !== "add" && t.type !== "put" || (g.addKeys(e.results), m && m.forEach(function(n) {
									for (var r = t.values.map(function(e) {
										return n.extractKey(e);
									}), a = n.keyPath.findIndex(function(e) {
										return e === u.keyPath;
									}), o = 0, s = e.results.length; o < s; ++o) r[o][a] = e.results[o];
									i(n.name).addKeys(r);
								})), p.mutatedParts = Mn(p.mutatedParts || {}, h), e;
							});
						} }), g = {
							get: function(e) {
								return [u, new Y(e.key)];
							},
							getMany: function(e) {
								return [u, new Y().addKeys(e.keys)];
							},
							count: s,
							query: s,
							openCursor: s
						};
						return i(g).forEach(function(e) {
							h[e] = function(i) {
								var a = P.subscr, s = !!a, l = Yn(P, c) && Xn(e, i) ? i.obsSet = {} : a;
								if (s) {
									var u, a = function(e) {
										return e = `idb://${n}/${o}/${e}`, l[e] || (l[e] = new Y());
									}, d = a(""), m = a(":dels"), s = g[e](i), h = s[0], s = s[1];
									if ((e === "query" && h.isPrimaryKey && !i.values ? m : a(h.name || "")).add(s), !h.isPrimaryKey) {
										if (e !== "count") return u = e === "query" && p && i.values && c.query(t(t({}, i), { values: !1 })), c[e].apply(this, arguments).then(function(t) {
											if (e === "query") {
												if (p && i.values) return u.then(function(e) {
													return e = e.result, d.addKeys(e), t;
												});
												var n = i.values ? t.result.map(f) : t.result;
												(i.values ? d : m).addKeys(n);
											} else {
												var r, a;
												if (e === "openCursor") return a = i.values, (r = t) && Object.create(r, {
													key: { get: function() {
														return m.addKey(r.primaryKey), r.key;
													} },
													primaryKey: { get: function() {
														var e = r.primaryKey;
														return m.addKey(e), e;
													} },
													value: { get: function() {
														return a && d.addKey(r.primaryKey), r.value;
													} }
												});
											}
											return t;
										});
										m.add(r);
									}
								}
								return c[e].apply(this, arguments);
							};
						}), h;
					}
				});
			}
		};
		function Qn(e, n, r) {
			var i;
			return r.numFailures === 0 ? n : n.type === "deleteRange" || (i = n.keys ? n.keys.length : "values" in n && n.values ? n.values.length : 1, r.numFailures === i) ? null : (i = t({}, n), a(i.keys) && (i.keys = i.keys.filter(function(e, t) {
				return !(t in r.failures);
			})), "values" in i && a(i.values) && (i.values = i.values.filter(function(e, t) {
				return !(t in r.failures);
			})), i);
		}
		function $n(e, t) {
			return n = e, ((r = t).lower === void 0 || (r.lowerOpen ? 0 < z(n, r.lower) : 0 <= z(n, r.lower))) && (n = e, (r = t).upper === void 0 || (r.upperOpen ? z(n, r.upper) < 0 : z(n, r.upper) <= 0));
			var n, r;
		}
		function er(e, t, n, r, i, o) {
			var s, c, l, u, d, f, p;
			return !n || n.length === 0 || (s = t.query.index, c = s.multiEntry, l = t.query.range, u = r.schema.primaryKey.extractKey, d = s.extractKey, f = (s.lowLevelIndex || s).extractKey, (r = n.reduce(function(e, n) {
				var r = e, i = [];
				if (n.type === "add" || n.type === "put") for (var o = new Y(), s = n.values.length - 1; 0 <= s; --s) {
					var f, p = n.values[s], m = u(p);
					!o.hasKey(m) && (f = d(p), c && a(f) ? f.some(function(e) {
						return $n(e, l);
					}) : $n(f, l)) && (o.addKey(m), i.push(p));
				}
				switch (n.type) {
					case "add":
						var h = new Y().addKeys(t.values ? e.map(function(e) {
							return u(e);
						}) : e), r = e.concat(t.values ? i.filter(function(e) {
							return e = u(e), !h.hasKey(e) && (h.addKey(e), !0);
						}) : i.map(function(e) {
							return u(e);
						}).filter(function(e) {
							return !h.hasKey(e) && (h.addKey(e), !0);
						}));
						break;
					case "put":
						var g = new Y().addKeys(n.values.map(function(e) {
							return u(e);
						}));
						r = e.filter(function(e) {
							return !g.hasKey(t.values ? u(e) : e);
						}).concat(t.values ? i : i.map(function(e) {
							return u(e);
						}));
						break;
					case "delete":
						var _ = new Y().addKeys(n.keys);
						r = e.filter(function(e) {
							return !_.hasKey(t.values ? u(e) : e);
						});
						break;
					case "deleteRange":
						var v = n.range;
						r = e.filter(function(e) {
							return !$n(u(e), v);
						});
				}
				return r;
			}, e)) === e) ? e : (p = function(e, t) {
				return z(f(e), f(t)) || z(u(e), u(t));
			}, r.sort(t.direction === "prev" || t.direction === "prevunique" ? function(e, t) {
				return p(t, e);
			} : p), t.limit && t.limit < Infinity && (r.length > t.limit ? r.length = t.limit : e.length === t.limit && r.length < t.limit && (i.dirty = !0)), o ? Object.freeze(r) : r);
		}
		function tr(e, t) {
			return z(e.lower, t.lower) === 0 && z(e.upper, t.upper) === 0 && !!e.lowerOpen == !!t.lowerOpen && !!e.upperOpen == !!t.upperOpen;
		}
		function nr(e, t) {
			return ((e, t, n, r) => {
				if (e === void 0) return t === void 0 ? 0 : -1;
				if (t === void 0) return 1;
				if ((e = z(e, t)) === 0) {
					if (n && r) return 0;
					if (n) return 1;
					if (r) return -1;
				}
				return e;
			})(e.lower, t.lower, e.lowerOpen, t.lowerOpen) <= 0 && 0 <= ((e, t, n, r) => {
				if (e === void 0) return t === void 0 ? 0 : 1;
				if (t === void 0) return -1;
				if ((e = z(e, t)) === 0) {
					if (n && r) return 0;
					if (n) return -1;
					if (r) return 1;
				}
				return e;
			})(e.upper, t.upper, e.upperOpen, t.upperOpen);
		}
		function rr(e, t, n, r) {
			e.subscribers.add(n), r.addEventListener("abort", function() {
				var r, i;
				e.subscribers.delete(n), e.subscribers.size === 0 && (r = e, i = t, setTimeout(function() {
					r.subscribers.size === 0 && D(i, r);
				}, 3e3));
			});
		}
		var ir = {
			stack: "dbcore",
			level: 0,
			name: "Cache",
			create: function(e) {
				var n = e.schema.name;
				return t(t({}, e), {
					transaction: function(t, r, i) {
						var a, o, s = e.transaction(t, r, i);
						return r === "readwrite" && (i = (a = new AbortController()).signal, s.addEventListener("abort", (o = function(i) {
							return function() {
								if (a.abort(), r === "readwrite") {
									for (var o = /* @__PURE__ */ new Set(), c = 0, l = t; c < l.length; c++) {
										var u = l[c], d = Pn[`idb://${n}/${u}`];
										if (d) {
											var f = e.table(u), p = d.optimisticOps.filter(function(e) {
												return e.trans === s;
											});
											if (s._explicit && i && s.mutatedParts) for (var m = 0, h = Object.values(d.queries.query); m < h.length; m++) for (var g = 0, _ = (b = h[m]).slice(); g < _.length; g++) Nn((x = _[g]).obsSet, s.mutatedParts) && (D(b, x), x.subscribers.forEach(function(e) {
												return o.add(e);
											}));
											else if (0 < p.length) {
												d.optimisticOps = d.optimisticOps.filter(function(e) {
													return e.trans !== s;
												});
												for (var v = 0, y = Object.values(d.queries.query); v < y.length; v++) for (var b, x, S, C = 0, ee = (b = y[v]).slice(); C < ee.length; C++) (x = ee[C]).res != null && s.mutatedParts && (i && !x.dirty ? (S = Object.isFrozen(x.res), S = er(x.res, x.req, p, f, x, S), x.dirty ? (D(b, x), x.subscribers.forEach(function(e) {
													return o.add(e);
												})) : S !== x.res && (x.res = S, x.promise = F.resolve({ result: S }))) : (x.dirty && D(b, x), x.subscribers.forEach(function(e) {
													return o.add(e);
												})));
											}
										}
									}
									o.forEach(function(e) {
										return e();
									});
								}
							};
						})(!1), { signal: i }), s.addEventListener("error", o(!1), { signal: i }), s.addEventListener("complete", o(!0), { signal: i })), s;
					},
					table: function(r) {
						var i = e.table(r), a = i.schema.primaryKey;
						return t(t({}, i), {
							mutate: function(e) {
								var o, s = P.trans;
								return !a.outbound && s.db._options.cache !== "disabled" && !s.explicit && s.idbtrans.mode === "readwrite" && (o = Pn[`idb://${n}/${r}`]) ? (s = i.mutate(e), e.type !== "add" && e.type !== "put" || !(50 <= e.values.length || Gn(a, e).some(function(e) {
									return e == null;
								})) ? (o.optimisticOps.push(e), e.mutatedParts && Ln(e.mutatedParts), s.then(function(t) {
									0 < t.numFailures && (D(o.optimisticOps, e), (t = Qn(0, e, t)) && o.optimisticOps.push(t), e.mutatedParts) && Ln(e.mutatedParts);
								}), s.catch(function() {
									D(o.optimisticOps, e), e.mutatedParts && Ln(e.mutatedParts);
								})) : s.then(function(n) {
									var r = Qn(0, t(t({}, e), { values: e.values.map(function(e, r) {
										var i;
										return n.failures[r] ? e : (x(i = (i = a.keyPath) != null && i.includes(".") ? re(e) : t({}, e), a.keyPath, n.results[r]), i);
									}) }), n);
									o.optimisticOps.push(r), queueMicrotask(function() {
										return e.mutatedParts && Ln(e.mutatedParts);
									});
								}), s) : i.mutate(e);
							},
							query: function(e) {
								var t, a, o, s, c, l, u;
								return Yn(P, i) && Xn("query", e) ? (t = (o = P.trans)?.db._options.cache === "immutable", a = (o = P).requery, o = o.signal, l = ((e, t, n, r) => {
									var i = Pn[`idb://${e}/${t}`];
									if (!i) return [];
									if (!(e = i.queries[n])) return [
										null,
										!1,
										i,
										null
									];
									var a = e[(r.query ? r.query.index.name : null) || ""];
									if (!a) return [
										null,
										!1,
										i,
										null
									];
									var o = (s = r.direction) ?? "next", s = a.find(function(e) {
										return e.req.limit === r.limit && e.req.values === r.values && (e.req.direction ?? "next") === o && tr(e.req.query.range, r.query.range);
									});
									return s ? [
										s,
										!0,
										i,
										a
									] : [
										a.find(function(e) {
											return ("limit" in e.req ? e.req.limit : Infinity) >= r.limit && (e.req.direction ?? "next") === o && (!r.values || e.req.values) && nr(e.req.query.range, r.query.range);
										}),
										!1,
										i,
										a
									];
								})(n, r, "query", e), u = l[0], s = l[2], c = l[3], u && l[1] ? u.obsSet = e.obsSet : (l = i.query(e).then(function(e) {
									var n = e.result;
									if (u && (u.res = n), t) {
										for (var r = 0, i = n.length; r < i; ++r) Object.freeze(n[r]);
										Object.freeze(n);
									}
									return e;
								}).catch(function(e) {
									return c && u && D(c, u), Promise.reject(e);
								}), u = {
									obsSet: e.obsSet,
									promise: l,
									subscribers: /* @__PURE__ */ new Set(),
									type: "query",
									req: e,
									dirty: !1
								}, c ? c.push(u) : (c = [u], (s ||= Pn[`idb://${n}/${r}`] = {
									queries: {
										query: {},
										count: {}
									},
									objs: /* @__PURE__ */ new Map(),
									optimisticOps: [],
									unsignaledParts: {}
								}).queries.query[e.query.index.name || ""] = c)), rr(u, c, a, o), u.promise.then(function(n) {
									return n = er(n.result, e, s?.optimisticOps, i, u, t), { result: t ? n : re(n) };
								})) : i.query(e);
							}
						});
					}
				});
			}
		};
		function ar(e, t) {
			return new Proxy(e, { get: function(e, n, r) {
				return n === "db" ? t : Reflect.get(e, n, r);
			} });
		}
		X.prototype.version = function(e) {
			if (isNaN(e) || e < .1) throw new j.Type("Given version is not a positive number");
			if (e = Math.round(10 * e) / 10, this.idbdb || this._state.isBeingOpened) throw new j.Schema("Cannot add version when database is open");
			this.verno = Math.max(this.verno, e);
			var t = this._versions, n = t.filter(function(t) {
				return t._cfg.version === e;
			})[0];
			return n || (n = new this.Version(e), t.push(n), t.sort(K), n.stores({}), this._state.autoSchema = !1), n;
		}, X.prototype._whenReady = function(e) {
			var t = this;
			return this.idbdb && (this._state.openComplete || P.letThrough || this._vip) ? e() : new F(function(e, n) {
				if (t._state.openComplete) return n(new j.DatabaseClosed(t._state.dbOpenError));
				if (!t._state.isBeingOpened) {
					if (!t._state.autoOpen) return void n(new j.DatabaseClosed());
					t.open().catch(M);
				}
				t._state.dbReadyPromise.then(e, n);
			}).then(e);
		}, X.prototype.use = function(e) {
			var t = e.stack, n = e.create, r = e.level, e = e.name, i = (e && this.unuse({
				stack: t,
				name: e
			}), this._middlewares[t] || (this._middlewares[t] = []));
			return i.push({
				stack: t,
				create: n,
				level: r ?? 10,
				name: e
			}), i.sort(function(e, t) {
				return e.level - t.level;
			}), this;
		}, X.prototype.unuse = function(e) {
			var t = e.stack, n = e.name, r = e.create;
			return t && this._middlewares[t] && (this._middlewares[t] = this._middlewares[t].filter(function(e) {
				return r ? e.create !== r : !!n && e.name !== n;
			})), this;
		}, X.prototype.open = function() {
			var e = this;
			return lt(Ie, function() {
				return Bn(e);
			});
		}, X.prototype._close = function() {
			this.on.close.fire(new CustomEvent("close"));
			var e = this._state;
			if (xn.remove(this), this.idbdb) {
				try {
					this.idbdb.close();
				} catch {}
				this.idbdb = null;
			}
			e.isBeingOpened || (e.dbReadyPromise = new F(function(t) {
				e.dbReadyResolve = t;
			}), e.openCanceller = new F(function(t, n) {
				e.cancelOpen = n;
			}));
		}, X.prototype.close = function(e) {
			var e = (e === void 0 ? { disableAutoOpen: !0 } : e).disableAutoOpen, t = this._state;
			e ? (t.isBeingOpened && t.cancelOpen(new j.DatabaseClosed()), this._close(), t.autoOpen = !1, t.dbOpenError = new j.DatabaseClosed()) : (this._close(), t.autoOpen = this._options.autoOpen || t.isBeingOpened, t.openComplete = !1, t.dbOpenError = null);
		}, X.prototype.delete = function(e) {
			var t = this, n = (e === void 0 && (e = { disableAutoOpen: !0 }), 0 < arguments.length && typeof arguments[0] != "object"), r = this._state;
			return new F(function(i, a) {
				function o() {
					t.close(e);
					var n = t._deps.indexedDB.deleteDatabase(t.name);
					n.onsuccess = I(function() {
						var e = t._deps, n = t.name, r;
						Cn(r = e.indexedDB) || n === ht || Sn(r, e.IDBKeyRange).delete(n).catch(M), i();
					}), n.onerror = W(a), n.onblocked = t._fireOnBlocked;
				}
				if (n) throw new j.InvalidArgument("Invalid closeOptions argument to db.delete()");
				r.isBeingOpened ? r.dbReadyPromise.then(o) : o();
			});
		}, X.prototype.backendDB = function() {
			return this.idbdb;
		}, X.prototype.isOpen = function() {
			return this.idbdb !== null;
		}, X.prototype.hasBeenClosed = function() {
			var e = this._state.dbOpenError;
			return e && e.name === "DatabaseClosed";
		}, X.prototype.hasFailed = function() {
			return this._state.dbOpenError !== null;
		}, X.prototype.dynamicallyOpened = function() {
			return this._state.autoSchema;
		}, Object.defineProperty(X.prototype, "tables", {
			get: function() {
				var e = this;
				return i(this._allTables).map(function(t) {
					return e._allTables[t];
				});
			},
			enumerable: !1,
			configurable: !0
		}), X.prototype.transaction = function() {
			var e = function(e, t, n) {
				var r = arguments.length;
				if (r < 2) throw new j.InvalidArgument("Too few arguments");
				for (var i = Array(r - 1); --r;) i[r - 1] = arguments[r];
				return n = i.pop(), [
					e,
					ee(i),
					n
				];
			}.apply(this, arguments);
			return this._transaction.apply(this, e);
		}, X.prototype._transaction = function(e, t, n) {
			var r, i, a = this, o = P.trans, s = (o && o.db === this && e.indexOf("!") === -1 || (o = null), e.indexOf("?") !== -1);
			e = e.replace("!", "").replace("?", "");
			try {
				if (i = t.map(function(e) {
					if (e = e instanceof a.Table ? e.name : e, typeof e != "string") throw TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
					return e;
				}), e == "r" || e === gt) r = gt;
				else {
					if (e != "rw" && e != _t) throw new j.InvalidArgument("Invalid transaction mode: " + e);
					r = _t;
				}
				if (o) {
					if (o.mode === gt && r === _t) {
						if (!s) throw new j.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
						o = null;
					}
					o && i.forEach(function(e) {
						if (o && o.storeNames.indexOf(e) === -1) {
							if (!s) throw new j.SubTransaction("Table " + e + " not included in parent transaction.");
							o = null;
						}
					}), s && o && !o.active && (o = null);
				}
			} catch (e) {
				return o ? o._promise(null, function(t, n) {
					n(e);
				}) : R(e);
			}
			var c = function e(t, n, r, i, a) {
				return F.resolve().then(function() {
					var o = P.transless || P, s = t._createTransaction(n, r, t._dbSchema, i), o = (s.explicit = !0, {
						trans: s,
						transless: o
					});
					if (i) s.idbtrans = i.idbtrans;
					else try {
						s.create(), s.idbtrans._explicit = !0, t._state.PR1398_maxLoop = 3;
					} catch (i) {
						return i.name === fe.InvalidState && t.isOpen() && 0 < --t._state.PR1398_maxLoop ? (console.warn("Dexie: Need to reopen db"), t.close({ disableAutoOpen: !1 }), t.open().then(function() {
							return e(t, n, r, null, a);
						})) : R(i);
					}
					var c, l = oe(a), o = (l && rt(), F.follow(function() {
						var e;
						(c = a.call(s, s)) && (l ? (e = it.bind(null, null), c.then(e, e)) : typeof c.next == "function" && typeof c.throw == "function" && (c = Vn(c)));
					}, o));
					return (c && typeof c.then == "function" ? F.resolve(c).then(function(e) {
						return s.active ? e : R(new j.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
					}) : o.then(function() {
						return c;
					})).then(function(e) {
						return i && s._resolve(), s._completion.then(function() {
							return e;
						});
					}).catch(function(e) {
						return s._reject(e), R(e);
					});
				});
			}.bind(null, this, r, i, o, n);
			return o ? o._promise(r, c, "lock") : P.trans ? lt(P.transless, function() {
				return a._whenReady(c);
			}) : this._whenReady(c);
		}, X.prototype.table = function(e) {
			if (l(this._allTables, e)) return this._allTables[e];
			throw new j.InvalidTable(`Table ${e} does not exist`);
		};
		var or = X;
		function X(e, n) {
			var r, i, a, o, s, c = this, l = (this._middlewares = {}, this.verno = 0, X.dependencies), l = (this._options = n = t({
				addons: X.addons,
				autoOpen: !0,
				indexedDB: l.indexedDB,
				IDBKeyRange: l.IDBKeyRange,
				cache: "cloned",
				maxConnections: 1e3
			}, n), this._deps = {
				indexedDB: n.indexedDB,
				IDBKeyRange: n.IDBKeyRange
			}, n.addons), u = (this._dbSchema = {}, this._versions = [], this._storeNames = [], this._allTables = {}, this.idbdb = null, this._novip = this, {
				dbOpenError: null,
				isBeingOpened: !1,
				onReadyBeingFired: null,
				openComplete: !1,
				dbReadyResolve: M,
				dbReadyPromise: null,
				cancelOpen: M,
				openCanceller: null,
				autoSchema: !0,
				PR1398_maxLoop: 3,
				autoOpen: n.autoOpen
			}), d = (u.dbReadyPromise = new F(function(e) {
				u.dbReadyResolve = e;
			}), u.openCanceller = new F(function(e, t) {
				u.cancelOpen = t;
			}), this._state = u, this.name = e, this.on = kt(this, "populate", "blocked", "versionchange", "close", { ready: [xe, M] }), this.once = function(e, t) {
				var n = function() {
					var r = [...arguments];
					c.on(e).unsubscribe(n), t.apply(c, r);
				};
				return c.on(e, n);
			}, this.on.ready.subscribe = _(this.on.ready.subscribe, function(e) {
				return function(t, n) {
					X.vip(function() {
						var r, i = c._state;
						i.openComplete ? (i.dbOpenError || F.resolve().then(t), n && e(t)) : i.onReadyBeingFired ? (i.onReadyBeingFired.push(t), n && e(t)) : (e(t), r = c, n || e(function e() {
							r.on.ready.unsubscribe(t), r.on.ready.unsubscribe(e);
						}));
					});
				};
			}), this.Collection = (r = this, At(Rt.prototype, function(e, t) {
				this.db = r;
				var n = yt, i = null;
				if (t) try {
					n = t();
				} catch (e) {
					i = e;
				}
				var t = e._ctx, e = t.table, a = e.hook.reading.fire;
				this._ctx = {
					table: e,
					index: t.index,
					isPrimKey: !t.index || e.schema.primKey.keyPath && t.index === e.schema.primKey.name,
					range: n,
					keysOnly: !1,
					dir: "next",
					unique: "",
					algorithm: null,
					filter: null,
					replayFilter: null,
					justLimit: !0,
					isMatch: null,
					offset: 0,
					limit: Infinity,
					error: i,
					or: t.or,
					valueMapper: a === he ? null : a
				};
			})), this.Table = (i = this, At(Ot.prototype, function(e, t, n) {
				this.db = i, this._tx = n, this.name = e, this.schema = t, this.hook = i._allTables[e] ? i._allTables[e].hook : kt(null, {
					creating: [ve, M],
					reading: [ge, he],
					updating: [ye, M],
					deleting: [N, M]
				});
			})), this.Transaction = (a = this, At(Xt.prototype, function(e, t, n, r, i) {
				var o = this;
				e !== "readonly" && t.forEach(function(e) {
					e = (e = n[e])?.yProps, e && (t = t.concat(e.map(function(e) {
						return e.updatesTable;
					})));
				}), this.db = a, this.mode = e, this.storeNames = t, this.schema = n, this.chromeTransactionDurability = r, this.idbtrans = null, this.on = kt(this, "complete", "error", "abort"), this.parent = i || null, this.active = !0, this._reculock = 0, this._blockedFuncs = [], this._resolve = null, this._reject = null, this._waitingFor = null, this._waitingQueue = null, this._spinCount = 0, this._completion = new F(function(e, t) {
					o._resolve = e, o._reject = t;
				}), this._completion.then(function() {
					o.active = !1, o.on.complete.fire();
				}, function(e) {
					var t = o.active;
					return o.active = !1, o.on.error.fire(e), o.parent ? o.parent._reject(e) : t && o.idbtrans && o.idbtrans.abort(), R(e);
				});
			})), this.Version = (o = this, At(yn.prototype, function(e) {
				this.db = o, this._cfg = {
					version: e,
					storesSource: null,
					dbschema: {},
					tables: {},
					contentUpgrade: null
				};
			})), this.WhereClause = (s = this, At(Kt.prototype, function(e, t, n) {
				if (this.db = s, this._ctx = {
					table: e,
					index: t === ":id" ? null : t,
					or: n
				}, this._cmp = this._ascending = z, this._descending = function(e, t) {
					return z(t, e);
				}, this._max = function(e, t) {
					return 0 < z(e, t) ? e : t;
				}, this._min = function(e, t) {
					return z(e, t) < 0 ? e : t;
				}, this._IDBKeyRange = s._deps.IDBKeyRange, !this._IDBKeyRange) throw new j.MissingAPI();
			})), this.on("versionchange", function(e) {
				0 < e.newVersion ? console.warn(`Another connection wants to upgrade database '${c.name}'. Closing db now to resume the upgrade.`) : console.warn(`Another connection wants to delete database '${c.name}'. Closing db now to resume the delete request.`), c.close({ disableAutoOpen: !1 });
			}), this.on("blocked", function(e) {
				!e.newVersion || e.newVersion < e.oldVersion ? console.warn(`Dexie.delete('${c.name}') was blocked`) : console.warn(`Upgrade '${c.name}' blocked by other connection holding version ${e.oldVersion / 10}`);
			}), this._maxKey = tn(n.IDBKeyRange), this._createTransaction = function(e, t, n, r) {
				return new c.Transaction(e, t, n, c._options.chromeTransactionDurability, r);
			}, this._fireOnBlocked = function(e) {
				c.on("blocked").fire(e), xn.toArray().filter(function(e) {
					return e.name === c.name && e !== c && !e._state.vcFired;
				}).map(function(t) {
					return t.on("versionchange").fire(e);
				});
			}, this.use(Jn), this.use(ir), this.use(Zn), this.use(Un), this.use(Kn), new Proxy(this, { get: function(e, t, n) {
				var r;
				return t === "_vip" || (t === "table" ? function(e) {
					return ar(c.table(e), d);
				} : (r = Reflect.get(e, t, n)) instanceof Ot ? ar(r, d) : t === "tables" ? r.map(function(e) {
					return ar(e, d);
				}) : t === "_createTransaction" ? function() {
					return ar(r.apply(this, arguments), d);
				} : r);
			} }));
			this.vip = d, l.forEach(function(e) {
				return e(c);
			});
		}
		var sr, De = typeof Symbol < "u" && "observable" in Symbol ? Symbol.observable : "@@observable", cr = (lr.prototype.subscribe = function(e, t, n) {
			return this._subscribe(e && typeof e != "function" ? e : {
				next: e,
				error: t,
				complete: n
			});
		}, lr.prototype[De] = function() {
			return this;
		}, lr);
		function lr(e) {
			this._subscribe = e;
		}
		try {
			sr = {
				indexedDB: r.indexedDB || r.mozIndexedDB || r.webkitIndexedDB || r.msIndexedDB,
				IDBKeyRange: r.IDBKeyRange || r.webkitIDBKeyRange
			};
		} catch {
			sr = {
				indexedDB: null,
				IDBKeyRange: null
			};
		}
		function ur(e) {
			var t, n = !1, r = new cr(function(r) {
				var i = oe(e), a, o = !1, s = {}, c = {}, l = {
					get closed() {
						return o;
					},
					unsubscribe: function() {
						o || (o = !0, a && a.abort(), u && Yt.storagemutated.unsubscribe(p));
					}
				}, u = (r.start && r.start(l), !1), d = function() {
					return dt(m);
				};
				function f() {
					return Nn(c, s);
				}
				var p = function(e) {
					Mn(s, e), f() && d();
				}, m = function() {
					var l, m, h;
					!o && sr.indexedDB && (s = {}, l = {}, a && a.abort(), a = new AbortController(), h = ((t) => {
						var n = qe();
						try {
							i && rt();
							var r = nt(e, t);
							return r = i ? r.finally(it) : r;
						} finally {
							n && Je();
						}
					})(m = {
						subscr: l,
						signal: a.signal,
						requery: d,
						querier: e,
						trans: null
					}), u ||= (Yt.storagemutated.subscribe(p), !0), Promise.resolve(h).then(function(e) {
						n = !0, t = e, o || m.signal.aborted || (f() || (c = l, f()) ? d() : (s = {}, dt(function() {
							return !o && r.next && r.next(e);
						})));
					}, function(e) {
						n = !1, ["DatabaseClosedError", "AbortError"].includes(e?.name) || o || dt(function() {
							o || r.error && r.error(e);
						});
					}));
				};
				return setTimeout(d, 0), l;
			});
			return r.hasValue = function() {
				return n;
			}, r.getValue = function() {
				return t;
			}, r;
		}
		var dr = or;
		function fr(e) {
			var t = mr;
			try {
				mr = !0, Yt.storagemutated.fire(e), Rn(e, !0);
			} finally {
				mr = t;
			}
		}
		u(dr, t(t({}, w), {
			delete: function(e) {
				return new dr(e, { addons: [] }).delete();
			},
			exists: function(e) {
				return new dr(e, { addons: [] }).open().then(function(e) {
					return e.close(), !0;
				}).catch("NoSuchDatabaseError", function() {
					return !1;
				});
			},
			getDatabaseNames: function(e) {
				try {
					return t = dr.dependencies, n = t.indexedDB, t = t.IDBKeyRange, (Cn(n) ? Promise.resolve(n.databases()).then(function(e) {
						return e.map(function(e) {
							return e.name;
						}).filter(function(e) {
							return e !== ht;
						});
					}) : Sn(n, t).toCollection().primaryKeys()).then(e);
				} catch {
					return R(new j.MissingAPI());
				}
				var t, n;
			},
			defineClass: function() {
				return function(e) {
					o(this, e);
				};
			},
			ignoreTransaction: function(e) {
				return P.trans ? lt(P.transless || Ie, e) : e();
			},
			vip: wn,
			async: function(e) {
				return function() {
					try {
						var t = Vn(e.apply(this, arguments));
						return t && typeof t.then == "function" ? t : F.resolve(t);
					} catch (e) {
						return R(e);
					}
				};
			},
			spawn: function(e, t, n) {
				try {
					var r = Vn(e.apply(n, t || []));
					return r && typeof r.then == "function" ? r : F.resolve(r);
				} catch (e) {
					return R(e);
				}
			},
			currentTransaction: { get: function() {
				return P.trans || null;
			} },
			waitFor: function(e, t) {
				return e = F.resolve(typeof e == "function" ? dr.ignoreTransaction(e) : e).timeout(t || 6e4), P.trans ? P.trans.waitFor(e) : e;
			},
			Promise: F,
			debug: {
				get: function() {
					return Se;
				},
				set: function(e) {
					Ce(e);
				}
			},
			derive: p,
			extend: o,
			props: u,
			override: _,
			Events: kt,
			on: Yt,
			liveQuery: ur,
			extendObservabilitySet: Mn,
			getByKeyPath: b,
			setByKeyPath: x,
			delByKeyPath: function(e, t) {
				typeof t == "string" ? x(e, t, void 0) : "length" in t && [].map.call(t, function(t) {
					x(e, t, void 0);
				});
			},
			shallowClone: S,
			deepClone: re,
			getObjectDiff: Wn,
			cmp: z,
			asap: y,
			minKey: -Infinity,
			addons: [],
			connections: { get: xn.toArray },
			errnames: fe,
			dependencies: sr,
			cache: Pn,
			semVer: "4.4.6",
			version: "4.4.6".split(".").map(function(e) {
				return parseInt(e);
			}).reduce(function(e, t, n) {
				return e + t / 10 ** (2 * n);
			})
		})), dr.maxKey = tn(dr.dependencies.IDBKeyRange), typeof dispatchEvent < "u" && typeof addEventListener < "u" && (Yt(qt, function(e) {
			mr ||= (e = new CustomEvent(Jt, { detail: e }), mr = !0, dispatchEvent(e), !1);
		}), addEventListener(Jt, function(e) {
			e = e.detail, mr || fr(e);
		}));
		var pr, mr = !1, hr = function() {};
		return typeof BroadcastChannel < "u" && ((hr = function() {
			(pr = new BroadcastChannel(Jt)).onmessage = function(e) {
				return e.data && fr(e.data);
			};
		})(), typeof pr.unref == "function" && pr.unref(), Yt(qt, function(e) {
			mr || pr.postMessage(e);
		})), typeof addEventListener < "u" && (addEventListener("pagehide", function(e) {
			if (!or.disableBfCache && e.persisted) {
				Se && console.debug("Dexie: handling persisted pagehide"), pr?.close();
				for (var t = 0, n = xn.toArray(); t < n.length; t++) n[t].close({ disableAutoOpen: !1 });
			}
		}), addEventListener("pageshow", function(e) {
			!or.disableBfCache && e.persisted && (Se && console.debug("Dexie: handling persisted pageshow"), hr(), fr({ all: new Y(-Infinity, [[]]) }));
		})), F.rejectionMapper = function(e, t) {
			return !e || e instanceof ce || e instanceof TypeError || e instanceof SyntaxError || !e.name || !me[e.name] ? e : (t = new me[e.name](t || e.message, e), "stack" in e && f(t, "stack", { get: function() {
				return this.inner.stack;
			} }), t);
		}, Ce(Se), t(or, Object.freeze({
			__proto__: null,
			DEFAULT_MAX_CONNECTIONS: 1e3,
			Dexie: or,
			Entity: xt,
			PropModification: Tt,
			RangeSet: Y,
			add: function(e) {
				return new Tt({ add: e });
			},
			cmp: z,
			default: or,
			liveQuery: ur,
			mergeRanges: Dn,
			rangesOverlap: On,
			remove: function(e) {
				return new Tt({ remove: e });
			},
			replacePrefix: function(e, t) {
				return new Tt({ replacePrefix: [e, t] });
			}
		}), { default: or }), or;
	});
})))(), 1), ho = Symbol.for("Dexie"), go = globalThis[ho] || (globalThis[ho] = mo.default);
if (mo.default.semVer !== go.semVer) throw Error(`Two different versions of Dexie loaded in the same app: ${mo.default.semVer} and ${go.semVer}`);
var { liveQuery: _o, mergeRanges: vo, rangesOverlap: yo, RangeSet: bo, cmp: xo, Entity: So, PropModification: Co, replacePrefix: wo, add: To, remove: Eo, DexieYProvider: Do } = go;
function Oo(e) {
	return `${so}${e}`;
}
async function ko(e) {
	let { meta: t } = e, n = await t.get(co);
	if (n) return n.engineId;
	let r = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), i = Array.from(r, (e) => e.toString(16).padStart(2, "0")).join("");
	return await t.add({
		key: co,
		engineId: i
	}), i;
}
function Ao(e) {
	return `${oo}${e.storeName}:${e.writeId}`;
}
function jo(e) {
	let { name: t, run: n } = e, r = (fo.get(t) ?? Promise.resolve()).then(n), i = r.catch(kt);
	return fo.set(t, i), i.then(function() {
		fo.get(t) === i && fo.delete(t);
	}), r;
}
function Mo(e) {
	e();
}
async function No(e) {
	let { storeName: t, document: n } = e;
	if (!navigator.locks || n.writeId === void 0) return !1;
	let r = Ao({
		storeName: t,
		writeId: n.writeId
	});
	return navigator.locks.request(r, { ifAvailable: !0 }, (e) => e === null);
}
function Po(e) {
	let t = [e.autoIncrement ? `++${e.primaryKey}` : e.primaryKey];
	for (let n of e.indexes) t.push(n);
	for (let n of e.compoundIndexes) t.push(`[${n.join("+")}]`);
	for (let n of e.arrayIndexes) t.push(`*${n}`);
	return t.join(", ");
}
var Fo = class {
	constructor(e, t) {
		this.schemaVersion = 1, this.knownDocuments = /* @__PURE__ */ new Map(), this.schemaLock = Promise.resolve(), this.stale = !0, this.recordCounts = /* @__PURE__ */ new Map(), this.closed = !1, this.closings = 0, this.operations = At(), this.openHoldEnded = Promise.resolve(), Sn({ project: e }), this.name = e, this.dexieRecordSchema = Po(t?.recordSchema ?? po), this.perf = t?.perf ?? Cn, this.runtime = t?.runtime, this.db = new go(e);
	}
	async open() {
		let e = this.closings;
		for (await this.operations.whenIdle(); this.destroying;) await this.destroying.catch(kt);
		this.closings !== e && Wt({ storeName: this.name }), this.closed = !1, await this.holdOpen(), await this.tracked(async () => {
			await this.withSchemaLock(async () => {
				(!this.db.isOpen() || this.stale) && await this.reloadFromPersisted();
			}), await ro({
				store: this.ownSweepTarget(),
				isRunning: (e) => No({
					storeName: this.name,
					document: e
				})
			});
		});
	}
	async close() {
		if (this.closed = !0, this.closings += 1, this.operations.count === 0) {
			let e = this.openHoldEnded;
			this.letOpenHoldGo(), this.closeConnection(), await e;
		} else await this.holdUntilIdle();
	}
	async holdUntilIdle() {
		let e = this.openHold, t = this.openHoldEnded;
		this.openHold = void 0;
		let n = this.operations.whenIdle().then(function() {
			return e?.then(Mo), t;
		});
		uo.markClosing({
			name: this.name,
			until: n
		}), await n;
	}
	async destroy() {
		for (; this.destroying;) await this.destroying.catch(kt);
		let e = this.destroyOnceIdle();
		this.destroying = e;
		try {
			await e;
		} finally {
			this.destroying === e && (this.destroying = void 0);
		}
	}
	async destroyOnceIdle() {
		await this.operations.whenIdle(), await jo({
			name: this.name,
			run: this.destroyIfAlone.bind(this)
		});
	}
	async destroyIfAlone() {
		let e = this.closings, t = this.openHold !== void 0;
		this.letOpenHoldGo(), await this.openHoldEnded, await uo.settled({ name: this.name }), (navigator.locks ? await this.deleteWhenAlone() : await this.deleteWhenAloneInRealm()) || (t && this.closings === e && await this.holdOpen(), Ut({ storeName: this.name }));
	}
	async deleteWhenAlone() {
		let e = performance.now() + 500;
		for (;;) {
			if (await navigator.locks.request(`dialecte:local-open:${this.name}`, {
				mode: "exclusive",
				ifAvailable: !0
			}, this.deleteIfAlone.bind(this))) return !0;
			if (performance.now() >= e) return !1;
			await new Promise(function(e) {
				setTimeout(e, 50);
			});
		}
	}
	async deleteIfAlone(e) {
		return e !== null && this.deleteDatabase();
	}
	async deleteWhenAloneInRealm() {
		return lo.others({
			name: this.name,
			connection: this
		}) > 0 ? !1 : this.deleteDatabase();
	}
	async deleteDatabase() {
		return this.db.isOpen() && (this.db.close(), await Xo()), await go.delete(this.name), this.knownDocuments.clear(), this.recordCounts.clear(), this.stale = !0, !0;
	}
	async holdOpen() {
		if (this.openHold === void 0) {
			let e = this.askOpenHold();
			this.openHold = e, e.then(this.markGranted.bind(this, e));
		}
		await this.openHold;
	}
	markGranted(e) {
		this.openHold === e && (this.grantedHold = e);
	}
	holdsOpen() {
		return this.openHold !== void 0 && this.grantedHold === this.openHold;
	}
	askOpenHold() {
		let e = this.name;
		if (!navigator.locks) return lo.markOpen({
			name: e,
			connection: this
		}), Promise.resolve(this.countClosed.bind(this));
		let t = Promise.resolve(), n = new Promise(function(n) {
			t = navigator.locks.request(`${ao}${e}`, { mode: "shared" }, function() {
				return new Promise(function(e) {
					n(e);
				});
			});
		});
		return this.openHoldEnded = t, n;
	}
	countClosed() {
		lo.markClosed({
			name: this.name,
			connection: this
		});
	}
	letOpenHoldGo() {
		let e = this.openHold;
		this.openHold = void 0, e?.then(Mo);
	}
	async reconcile() {
		return this.operation(() => this.currentConnection());
	}
	async isDocumentReadable(e) {
		return this.operation(async () => {
			if (await this.schemaLock.catch(Yo), !this.knownDocuments.has(e)) return !1;
			let t = this.resolveTableName(e);
			return this.db.isOpen() && this.db.tables.some((e) => e.name === t);
		});
	}
	async registerDocument(e) {
		return this.operation(() => this.registerDocumentUnguarded(e));
	}
	async getDocument(e) {
		return this.operation(() => this.getDocumentUnguarded(e));
	}
	async getDocuments() {
		return this.operation(() => this.getDocumentsUnguarded());
	}
	async updateDocument(e, t) {
		return this.operation(() => this.updateDocumentUnguarded(e, t));
	}
	async removeDocument(e) {
		return this.operation(() => this.removeDocumentUnguarded(e));
	}
	async get(e, t) {
		return this.operation(() => {
			let n = this.resolveTableName(t);
			return this.read({
				documentId: t,
				tables: [],
				onUnregistered: Vo,
				run: function(t) {
					return t.table(n).get(e);
				}
			});
		});
	}
	async getByDocumentId(e) {
		return this.operation(() => {
			let t = this.resolveTableName(e);
			return this.read({
				documentId: e,
				tables: [],
				onUnregistered: Ho,
				run: function(e) {
					return e.table(t).toArray();
				}
			});
		});
	}
	async readVersion(e) {
		return this.operation(() => this.readVersionUnguarded(e));
	}
	async count(e) {
		return this.operation(() => this.countUnguarded(e));
	}
	async getByTagNameInDocument(e, t) {
		return this.operation(() => this.getByTagNameInDocumentUnguarded(e, t));
	}
	async getMany(e, t) {
		return this.operation(() => this.getManyUnguarded(e, t));
	}
	async importFile(e) {
		return this.operation(async () => {
			let { file: t, options: n, writeId: r = crypto.randomUUID(), onProgress: i, signal: a } = e, o = Xa({
				runtime: this.runtime,
				storeName: this.name,
				operation: "import"
			}), s = this.ownImportTarget();
			function c() {
				return Ga({
					store: s,
					runtime: o,
					file: t,
					options: n,
					writeId: r
				}, {
					onProgress: i,
					signal: a
				});
			}
			return navigator.locks ? navigator.locks.request(Ao({
				storeName: this.name,
				writeId: r
			}), c) : c();
		});
	}
	async exportFile(e) {
		return this.operation(async () => {
			let { documentId: t, options: n, onProgress: r, signal: i } = e, a = Xa({
				runtime: this.runtime,
				storeName: this.name,
				operation: "export"
			});
			return ei({
				source: this.ownExportSource(),
				runtime: a,
				documentId: t,
				options: n
			}, {
				onProgress: r,
				signal: i
			});
		});
	}
	async getWriteOutcome(e) {
		return this.operation(async () => {
			let { writeId: t } = e;
			return vi({
				documents: await this.getDocumentsUnguarded(),
				writeId: t,
				committed: await this.read({
					tables: [fn],
					run: function(e) {
						return e.table(fn).filter(function(e) {
							return e.writeId === t;
						}).first();
					}
				}) !== void 0
			});
		});
	}
	async bulkWrite(e, t) {
		return this.operation(() => this.bulkWriteUnguarded(e, t));
	}
	async commit(e) {
		return this.operation(async () => {
			try {
				let { documentId: t, writeId: n, creates: r, updates: i, deletes: a, onProgress: o } = e, s = a.map((e) => e.id);
				await this.writeTable(t);
				let c = this.resolveTableName(t);
				try {
					let e = await this.inTransaction({
						documentId: t,
						tables: [
							K,
							fn,
							q
						],
						run: async function(e) {
							let a = await e.table(K).get(t);
							a && ts(a).status === "importing" && Bt({
								documentId: t,
								what: "a commit"
							}), W({
								field: "writeId",
								value: n
							});
							let o = e.table(c), l = e.table(fn), u = e.table(q), f = await $o({
								table: o,
								updates: i,
								documentId: t
							}), p = zi({ records: r });
							p.length > 0 && await Zo({
								table: o,
								creates: p,
								documentId: t
							});
							let m = zi({ records: i });
							if (m.length > 0) try {
								await o.bulkPut(m);
							} catch (e) {
								d("STORE_BULK_UPDATE_FAILED", {
									detail: e instanceof Error ? e.message : String(e),
									cause: e instanceof Error ? e : void 0
								});
							}
							let h = s.length > 0 ? await o.bulkGet(s) : [];
							if (s.length > 0) try {
								await o.bulkDelete(s);
							} catch (e) {
								d("STORE_DELETE_FAILED", {
									detail: e instanceof Error ? e.message : String(e),
									cause: e instanceof Error ? e : void 0
								});
							}
							let g = await Ro({
								meta: u,
								documentId: t
							});
							await l.where({ documentId: t }).filter((e) => e.sequenceNumber > g).modify(function(e) {
								e.sequenceNumber = -1, e.operations = {
									creates: [],
									updates: [],
									deletes: []
								};
							});
							let _ = g + 1, v = {
								documentId: t,
								sequenceNumber: _,
								timestamp: Date.now(),
								writeId: n,
								operations: {
									creates: p,
									updates: m.map((e, t) => ({
										before: f[t],
										after: e
									})),
									deletes: h.filter(Boolean)
								}
							};
							return await l.add(v), await zo({
								meta: u,
								documentId: t,
								value: _
							}), Bo({
								meta: u,
								documentId: t
							});
						}
					});
					return Hi({
						onProgress: o,
						parts: [
							r.length,
							i.length,
							s.length
						]
					}), { version: e };
				} catch (e) {
					if (ye(e)) throw e;
					d("STORE_COMMIT_FAILED", {
						detail: e instanceof Error ? e.message : String(e),
						cause: e instanceof Error ? e : void 0
					});
				}
			} finally {
				this.recordCounts.delete(e.documentId);
			}
		});
	}
	async undo(e) {
		let { documentId: t, changeId: n } = e;
		return this.operation(async () => {
			W({
				field: "changeId",
				value: n
			});
			try {
				let e = await this.stepHistory({
					documentId: t,
					direction: "back"
				});
				return e ? {
					changeId: n,
					changes: wi({
						operations: e.operations,
						direction: "back"
					}),
					version: e.version
				} : !1;
			} finally {
				this.recordCounts.delete(t);
			}
		});
	}
	async redo(e) {
		let { documentId: t, changeId: n } = e;
		return this.operation(async () => {
			W({
				field: "changeId",
				value: n
			});
			try {
				let e = await this.stepHistory({
					documentId: t,
					direction: "forward"
				});
				return e ? {
					changeId: n,
					changes: wi({
						operations: e.operations,
						direction: "forward"
					}),
					version: e.version
				} : !1;
			} finally {
				this.recordCounts.delete(t);
			}
		});
	}
	async stepHistory(e) {
		let { documentId: t, direction: n } = e, r = this.resolveTableName(t);
		return this.inTransaction({
			documentId: t,
			tables: [fn, q],
			onUnregistered: function() {},
			run: async function(e) {
				let i = e.table(r), a = e.table(q), o = await Ro({
					meta: a,
					documentId: t
				}), s = n === "back" ? o : o + 1;
				if (s === 0) return;
				let c = await e.table(fn).where({
					documentId: t,
					sequenceNumber: s
				}).first();
				if (!c) return;
				let { creates: l, updates: u, deletes: d } = c.operations;
				n === "back" ? (d.length > 0 && await i.bulkPut(d), u.length > 0 && await i.bulkPut(u.map((e) => e.before)), l.length > 0 && await i.bulkDelete(l.map((e) => e.id))) : (l.length > 0 && await i.bulkPut(l), u.length > 0 && await i.bulkPut(u.map((e) => e.after)), d.length > 0 && await i.bulkDelete(d.map((e) => e.id))), await zo({
					meta: a,
					documentId: t,
					value: n === "back" ? o - 1 : o + 1
				});
				let f = await Bo({
					meta: a,
					documentId: t
				});
				return {
					operations: c.operations,
					version: f
				};
			}
		});
	}
	async getHistoryStatus(e) {
		return this.operation(async () => await this.read({
			tables: ["_meta", "_changeLog"],
			run: async function(t) {
				let n = await t.table("_meta").get(co);
				if (n) return Lo({
					tx: t,
					documentId: e,
					engineId: n.engineId
				});
			}
		}) || this.inTransaction({
			tables: ["_meta", "_changeLog"],
			run: async function(t) {
				return Lo({
					tx: t,
					documentId: e,
					engineId: await ko({ meta: t.table("_meta") })
				});
			}
		}));
	}
	async getChangeLog(e) {
		return this.operation(async () => (await this.read({
			tables: [fn],
			run: function(t) {
				return t.table(fn).where({ documentId: e }).sortBy("sequenceNumber");
			}
		})).filter(function(e) {
			return e.sequenceNumber !== -1;
		}));
	}
	async addBlob(e, t) {
		return this.operation(async () => {
			await this.currentConnection(), es(this.knownDocuments, e.documentId);
			let n = G({ value: e }), r = gn(e.documentId);
			await this.inTransaction({
				documentId: e.documentId,
				tables: [J, r],
				run: async function(i) {
					await i.table(J).put(n), await i.table(r).put({
						id: e.id,
						data: t
					});
				}
			});
		});
	}
	async getBlob(e) {
		return this.operation(async () => {
			let t = await this.read({
				tables: [J],
				run: async function(t) {
					return (await t.table(J).get(e))?.documentId;
				}
			});
			if (t === void 0) return;
			let n = gn(t);
			return this.read({
				requiredTable: n,
				tables: [J, n],
				onUnregistered: Wo,
				run: async function(t) {
					let r = await t.table(J).get(e), i = await t.table(n).get(e);
					return r && i ? {
						entry: r,
						data: i.data
					} : void 0;
				}
			});
		});
	}
	async getBlobsByDocument(e) {
		return this.operation(async () => (await this.read({
			tables: [J],
			run: Go
		})).filter(function(t) {
			return t.attachedTo.some(function(t) {
				return t.documentId === e;
			});
		}));
	}
	async getBlobsByRecord(e, t) {
		return this.operation(async () => (await this.read({
			tables: [J],
			run: Go
		})).filter(function(n) {
			return n.attachedTo.some(function(n) {
				return n.documentId === e && n.recordRef === t;
			});
		}));
	}
	async getStandaloneBlobs() {
		return this.operation(async () => (await this.read({
			tables: [J],
			run: Go
		})).filter(function(e) {
			return e.attachedTo.length === 0;
		}));
	}
	async attachBlob(e, t) {
		return this.operation(async () => {
			await this.inTransaction({
				tables: [J],
				run: async function(n) {
					let r = n.table(J), i = await r.get(e);
					i || d("STORE_BLOB_NOT_FOUND", { detail: `Blob "${e}" not found` });
					let a = G({ value: t });
					i.attachedTo.some(function(e) {
						return e.documentId === t.documentId && e.recordRef === t.recordRef && e.attribute === t.attribute;
					}) || await r.update(e, { attachedTo: [...i.attachedTo, a] });
				}
			});
		});
	}
	async detachBlob(e, t) {
		return this.operation(async () => {
			await this.inTransaction({
				tables: [J],
				run: async function(n) {
					let r = n.table(J), i = await r.get(e);
					i || d("STORE_BLOB_NOT_FOUND", { detail: `Blob "${e}" not found` });
					let a = i.attachedTo.filter(function(e) {
						return e.documentId !== t.documentId || e.recordRef !== t.recordRef;
					});
					await r.update(e, { attachedTo: a });
				}
			});
		});
	}
	async removeBlob(e) {
		return this.operation(async () => {
			let t = await this.inTransaction({
				mode: "r",
				tables: [J],
				run: async function(t) {
					return (await t.table(J).get(e))?.documentId;
				}
			});
			if (t === void 0) return;
			let n = gn(t);
			await this.inTransaction({
				tables: [J, n],
				run: async function(t) {
					let r = t.table(J);
					await r.get(e) && (await t.table(n).delete(e), await r.delete(e));
				}
			});
		});
	}
	getDatabaseInstance() {
		return this.db;
	}
	async operation(e) {
		if (this.closed && Wt({ storeName: this.name }), this.destroying) {
			for (; this.destroying;) await this.destroying.catch(kt);
			this.closed && Wt({ storeName: this.name });
		}
		return !this.holdsOpen() && (await this.holdOpen(), this.destroying || !this.holdsOpen()) ? this.operation(e) : (this.closed && Wt({ storeName: this.name }), this.tracked(e));
	}
	closeConnection() {
		this.db.close(), this.stale = !0;
	}
	async tracked(e) {
		this.operations.start();
		try {
			return await e();
		} finally {
			this.operations.count === 1 && this.closed && this.closeConnection(), this.operations.end();
		}
	}
	async writeOwnSession(e) {
		let { documentId: t, ops: n, control: r, registered: i } = e;
		await this.bulkWriteOwnImport({
			documentId: t,
			ops: n,
			registered: i
		}), Xi({
			ops: n,
			control: r
		});
	}
	ownImportTarget() {
		let e;
		return {
			registerDocument: (t) => (e = t, this.tracked(() => this.registerDocumentUnguarded(t))),
			getDocument: (e) => this.tracked(() => this.getDocumentUnguarded(e)),
			markReady: (t) => this.tracked(() => this.markReadyUnguarded({
				documentId: t,
				registered: e
			})),
			removeDocument: (t) => this.tracked(() => this.removeOwnImport({
				documentId: t,
				registered: e
			})),
			bulkWrite: (t, n) => this.tracked(() => this.bulkWriteOwnImport({
				documentId: t,
				ops: n,
				registered: e
			})),
			writeSession: (t, n, r) => this.tracked(() => this.writeOwnSession({
				documentId: t,
				ops: n,
				control: r,
				registered: e
			}))
		};
	}
	ownSweepTarget() {
		return {
			getDocuments: () => this.tracked(() => this.getDocumentsUnguarded()),
			getDocument: (e) => this.tracked(() => this.getDocumentUnguarded(e)),
			removeDocument: (e) => this.tracked(() => this.removeDocumentUnguarded(e))
		};
	}
	ownExportSource() {
		return {
			getDocument: (e) => this.tracked(() => this.getDocumentUnguarded(e)),
			count: (e) => this.tracked(() => this.countStored(e)),
			getByTagNameInDocument: (e, t) => this.tracked(() => this.getByTagNameInDocumentUnguarded(e, t)),
			getMany: (e, t) => this.tracked(() => this.getManyUnguarded(e, t)),
			getExportVersion: (e) => this.tracked(() => this.getExportVersion(e))
		};
	}
	async registerDocumentUnguarded(e) {
		await this.withSchemaLock(async () => {
			this.stale && await this.reloadFromPersisted(), this.knownDocuments.has(e.id) && Rt({ documentId: e.id });
			let t = G({ value: e });
			await this.assertPlaceFree({ document: t }), this.knownDocuments.set(t.id, t), await this.reopenWithNewSchema();
			try {
				await this.db.transaction("rw!", K, async (e) => {
					let n = e.table(K);
					await n.get(t.id) && Rt({ documentId: t.id }), await this.assertPlaceFree({
						document: t,
						documents: n
					}), await n.add(t);
				});
			} catch (e) {
				throw ye(e)?.key === "DOCUMENT_PATH_TAKEN" ? (this.knownDocuments.delete(t.id), await this.reopenWithNewSchema({ drop: t.id }).catch(() => void 0)) : this.stale = !0, e;
			}
		});
	}
	async assertPlaceFree(e) {
		let { document: t } = e, n = e.documents ?? this.db.table("_documents");
		Pi({
			document: t,
			documents: t.path === void 0 ? [] : await n.toArray()
		});
	}
	async getDocumentsUnguarded() {
		return (await this.read({
			tables: [K],
			run: function(e) {
				return e.table(K).toArray();
			}
		})).map(ts);
	}
	async getDocumentUnguarded(e) {
		let t = await this.read({
			tables: [K],
			run: function(t) {
				return t.table(K).get(e);
			}
		});
		return t && ts(t);
	}
	async updateDocumentUnguarded(e, t) {
		let n = G({ value: t }), r = await this.inTransaction({
			tables: [K],
			run: async function(t) {
				let r = t.table(K), i = await r.get(e);
				if (!i) return;
				let a = Ni({
					document: ts(i),
					updates: n
				});
				return a.path !== i.path && Pi({
					document: a,
					documents: await r.toArray()
				}), await r.put(a), a;
			}
		});
		r && this.knownDocuments.has(e) && this.knownDocuments.set(e, r);
	}
	async markReadyUnguarded(e) {
		let { documentId: t, registered: n } = e, r = await this.inTransaction({
			tables: [K],
			run: async function(e) {
				let r = e.table(K), i = await r.get(t);
				if (!i || !io({
					held: ts(i),
					registered: n
				})) return;
				let a = {
					...ts(i),
					status: "ready"
				};
				return await r.put(a), a;
			}
		});
		r || Bt({
			documentId: t,
			what: "its ready state"
		}), this.knownDocuments.has(t) && this.knownDocuments.set(t, r);
	}
	async bulkWriteOwnImport(e) {
		let { documentId: t, ops: n, registered: r } = e;
		await this.bulkWriteUnguarded(t, n, { registered: r });
	}
	async removeOwnImport(e) {
		let { documentId: t, registered: n } = e, r = await this.inTransaction({
			mode: "r",
			tables: [K],
			run: function(e) {
				return e.table(K).get(t);
			}
		});
		r && io({
			held: ts(r),
			registered: n
		}) && await this.removeDocumentUnguarded(t);
	}
	async removeDocumentUnguarded(e) {
		try {
			await this.withSchemaLock(async () => {
				this.stale && await this.reloadFromPersisted();
				let t = this.db, n = [this.resolveTableName(e), gn(e)].filter((e) => t.tables.some((t) => t.name === e));
				await t.transaction("rw!", [
					...n,
					J,
					fn,
					q,
					K
				], async function(t) {
					let r = t.table(q);
					for (let e of n) await t.table(e).clear();
					await t.table(J).where({ documentId: e }).delete(), await t.table(fn).where({ documentId: e }).delete(), await Bo({
						meta: r,
						documentId: e
					}), await r.delete(`head:${e}`), await t.table(K).delete(e);
				}), this.knownDocuments.delete(e), await this.reopenWithNewSchema({ drop: e });
			});
		} finally {
			this.recordCounts.delete(e);
		}
	}
	async bulkWriteUnguarded(e, t, n) {
		try {
			let { updates: r, deletes: i } = t;
			await this.writeTable(e);
			let a = zi({ records: t.creates ?? [] }), o = this.resolveTableName(e), s = this.perf;
			await this.inTransaction({
				documentId: e,
				tables: n ? [K, q] : [q],
				run: async function(t) {
					if (n) {
						let r = await t.table(K).get(e);
						r && io({
							held: ts(r),
							registered: n.registered
						}) || Bt({
							documentId: e,
							what: "records"
						});
					}
					let c = t.table(o), l = t.table(q);
					a.length > 0 && await Ko({
						perf: s,
						name: "core::store::bulkWrite::add",
						work: function() {
							return Zo({
								table: c,
								creates: a,
								documentId: e
							});
						}
					}), r?.length && await Ko({
						perf: s,
						name: "core::store::bulkWrite::update",
						work: function() {
							return qo({
								table: c,
								updates: r
							});
						}
					}), i?.length && await Ko({
						perf: s,
						name: "core::store::bulkWrite::delete",
						work: function() {
							return c.bulkDelete(i);
						}
					}), await Bo({
						meta: l,
						documentId: e
					});
				}
			});
		} finally {
			this.recordCounts.delete(e);
		}
	}
	async readVersionUnguarded(e) {
		let { documentId: t } = e, n = await this.read({
			tables: [q],
			run: async function(e) {
				let [n, r] = await e.table(q).bulkGet([co, Oo(t)]);
				return {
					engineId: n?.engineId,
					count: r?.value ?? 0
				};
			}
		});
		return n.engineId === void 0 ? {
			engineId: await this.inTransaction({
				tables: [q],
				run: function(e) {
					return ko({ meta: e.table(q) });
				}
			}),
			count: n.count
		} : {
			engineId: n.engineId,
			count: n.count
		};
	}
	async ensureEngineRow() {
		let e = await this.db.transaction("r!", q, function(e) {
			return e.table(q).get(co);
		});
		return e ? e.engineId : this.db.transaction("rw!", q, function(e) {
			return ko({ meta: e.table(q) });
		});
	}
	async getExportVersion(e) {
		let { documentId: t } = e;
		return this.read({
			tables: [K, q],
			run: async function(e) {
				let n = await e.table(K).get(t);
				if (n && ts(n).status === "ready") return (await e.table("_meta").get(Oo(t)))?.value ?? 0;
			}
		});
	}
	countUnguarded(e) {
		let t = this.resolveTableName(e), n = this.recordCounts;
		return this.read({
			documentId: e,
			tables: [q],
			onUnregistered: Uo,
			run: async function(r) {
				let i = (await r.table("_meta").get(Oo(e)))?.value ?? 0, a = n.get(e);
				if (a?.at === i) return a.count;
				let o = await r.table(t).count();
				return n.set(e, {
					count: o,
					at: i
				}), o;
			}
		});
	}
	countStored(e) {
		let t = this.resolveTableName(e);
		return this.read({
			documentId: e,
			tables: [],
			onUnregistered: Uo,
			run: function(e) {
				return e.table(t).count();
			}
		});
	}
	getByTagNameInDocumentUnguarded(e, t) {
		let n = this.resolveTableName(t);
		return this.read({
			documentId: t,
			tables: [],
			onUnregistered: Ho,
			run: function(t) {
				return t.table(n).where({ tagName: e }).toArray();
			}
		});
	}
	getManyUnguarded(e, t) {
		let n = this.resolveTableName(t);
		return this.read({
			documentId: t,
			tables: [],
			onUnregistered: function() {
				return e.map(Vo);
			},
			run: function(t) {
				return t.table(n).bulkGet(e);
			}
		});
	}
	buildStores(e) {
		let t = {
			[K]: Po(_n),
			[fn]: Po(vn),
			[q]: Po(yn),
			[J]: Po(bn)
		}, n = Po(xn);
		for (let e of this.knownDocuments.keys()) t[this.resolveTableName(e)] = this.dexieRecordSchema, t[gn(e)] = n;
		return e?.drop && (t[this.resolveTableName(e.drop)] = null, t[gn(e.drop)] = null), t;
	}
	async reopenWithNewSchema(e) {
		this.perf.start("core::store::reopenSchema");
		try {
			this.db.close(), await Xo(), this.schemaVersion++, this.db = new go(this.name), this.db.version(this.schemaVersion).stores(this.buildStores(e)), this.attachVersionChangeHandler(), await this.db.open(), await this.db.table(q).put({
				key: "schemaVersion",
				value: this.schemaVersion
			}), this.stale = !1;
		} finally {
			this.perf.stop("core::store::reopenSchema");
		}
	}
	async reloadFromPersisted() {
		this.recordCounts.clear(), this.db.isOpen() && (this.db.close(), await Xo());
		let e = new go(this.name);
		e.version(1).stores({
			[K]: Po(_n),
			[fn]: Po(vn),
			[q]: Po(yn),
			[J]: Po(bn)
		});
		try {
			await e.open();
			let t = (await e.table(K).toArray()).map(ts), n = await e.table(q).get("schemaVersion");
			e.close(), this.knownDocuments = new Map(t.map((e) => [e.id, e])), this.schemaVersion = n?.value ?? 1;
		} catch {
			e.close();
		}
		this.db = new go(this.name), this.db.version(this.schemaVersion).stores(this.buildStores()), this.attachVersionChangeHandler(), await this.db.open(), await this.ensureEngineRow(), this.stale = !1;
	}
	attachVersionChangeHandler() {
		this.db.on("versionchange", () => {
			this.db.close(), this.stale = !0;
		});
	}
	async ensureCurrentSchema() {
		this.stale && await this.withSchemaLock(async () => {
			this.stale && await this.reloadFromPersisted();
		});
	}
	withSchemaLock(e) {
		return this.schemaLock = this.schemaLock.then(e, e), this.schemaLock;
	}
	resolveTableName(e) {
		return mn(e);
	}
	inTransaction(e) {
		return this.runTransaction({
			params: e,
			retried: !1
		});
	}
	read(e) {
		return this.inTransaction({
			...e,
			mode: "r"
		});
	}
	async runTransaction(e) {
		let { params: t, retried: n } = e, { mode: r = "rw", documentId: i, tables: a, run: o, onUnregistered: s } = t;
		await this.currentConnection();
		let c = this.db, l = [...a];
		if (i !== void 0) {
			let e = this.resolveTableName(i);
			if (!c.tables.some((t) => t.name === e)) {
				if (s) return s();
				Bt({
					documentId: i,
					what: "records"
				});
			}
			l.unshift(e);
		}
		if (t.requiredTable !== void 0 && !c.tables.some((e) => e.name === t.requiredTable)) return t.onUnregistered();
		try {
			return await c.transaction(`${r}!`, l, async function(e) {
				return o(e);
			});
		} catch (e) {
			if (n || !Jo({
				thrown: e,
				db: c
			})) throw e;
			return this.db === c && (this.stale = !0), this.runTransaction({
				params: t,
				retried: !0
			});
		}
	}
	async currentConnection() {
		await this.ensureCurrentSchema(), await this.schemaLock.catch(Yo), this.stale && await this.currentConnection();
	}
	async writeTable(e) {
		let t = await this.recordTable(e);
		return t || Bt({
			documentId: e,
			what: "records"
		}), t;
	}
	async recordTable(e) {
		await this.currentConnection();
		let t = this.resolveTableName(e);
		if (this.db.tables.some((e) => e.name === t)) return this.db.table(t);
	}
};
async function Io(e) {
	let { tx: t, documentId: n } = e, r = await Ro({
		meta: t.table(q),
		documentId: n
	}), i = await t.table(fn).where({
		documentId: n,
		sequenceNumber: r + 1
	}).first();
	return {
		canUndo: r > 0,
		canRedo: i !== void 0
	};
}
async function Lo(e) {
	let { tx: t, documentId: n, engineId: r } = e, i = await Io({
		tx: t,
		documentId: n
	}), a = await t.table(q).get(Oo(n));
	return {
		...i,
		version: {
			engineId: r,
			count: a?.value ?? 0
		}
	};
}
async function Ro(e) {
	return (await e.meta.get(`head:${e.documentId}`))?.value ?? 0;
}
async function zo(e) {
	await e.meta.put({
		key: `head:${e.documentId}`,
		value: e.value
	});
}
async function Bo(e) {
	let { meta: t, documentId: n } = e, r = Oo(n), i = ((await t.get(r))?.value ?? 0) + 1;
	return await t.put({
		key: r,
		value: i
	}), {
		engineId: await ko({ meta: t }),
		count: i
	};
}
function Vo() {}
function Ho() {
	return [];
}
function Uo() {
	return 0;
}
function Wo() {}
function Go(e) {
	return e.table(J).toArray();
}
async function Ko(e) {
	let { perf: t, name: n, work: r } = e;
	t.start(n);
	try {
		return await r();
	} finally {
		t.stop(n);
	}
}
async function qo(e) {
	let { table: t, updates: n } = e;
	try {
		let e = await t.bulkGet(n.map((e) => e.recordId)), r = G({ value: n.filter((t, n) => e[n] !== void 0) }), i = /* @__PURE__ */ new Map();
		for (let t of e) t && i.set(t.id, t);
		for (let e of r) {
			let t = i.get(e.recordId);
			t && i.set(e.recordId, Bi({
				record: t,
				patch: e
			}));
		}
		await t.bulkPut([...i.values()]);
	} catch (e) {
		if (ye(e)) throw e;
		d("STORE_BULK_UPDATE_FAILED", {
			detail: e instanceof Error ? e.message : String(e),
			cause: e instanceof Error ? e : void 0
		});
	}
}
function Jo(e) {
	let { thrown: t, db: n } = e;
	return t instanceof Error && t.name === "DatabaseClosedError" && !n.isOpen();
}
function Yo() {}
function Xo() {
	return new Promise((e) => setTimeout(e, 0));
}
async function Zo(e) {
	let { table: t, creates: n, documentId: r } = e;
	try {
		await t.bulkAdd(n);
	} catch (e) {
		let t = e instanceof Error ? e : void 0, i = Qo(e);
		if (i) {
			let e = i.map((e) => ({
				position: e,
				id: n[e].id
			}));
			function a(e) {
				return n.findIndex((t) => t.id === e.id) < e.position;
			}
			H({
				documentId: r,
				held: e.filter((e) => !a(e)).map((e) => e.id),
				repeated: e.filter(a).map((e) => e.id),
				cause: t
			});
		}
		d("STORE_BULK_ADD_FAILED", {
			detail: e instanceof Error ? e.message : String(e),
			cause: t
		});
	}
}
function Qo(e) {
	if (!(e instanceof go.BulkError)) return;
	let t = Object.entries(e.failuresByPos).filter(([, e]) => e.name === "ConstraintError").map(([e]) => Number(e));
	return t.length > 0 ? t : void 0;
}
async function $o(e) {
	let { table: t, updates: n, documentId: r } = e;
	return n.length === 0 ? [] : (await t.bulkGet(n.map((e) => e.id))).map((e, t) => (e || Vt({
		documentId: r,
		recordId: n[t].id
	}), e));
}
function es(e, t) {
	e.has(t) || Bt({
		documentId: t,
		what: "a blob"
	});
}
function ts(e) {
	return e.status ? e : {
		...e,
		status: "ready"
	};
}
function ns(e) {
	let { record: t } = e, { id: n, tagName: r, namespace: i, attributes: a, value: o, parent: s, children: c } = t;
	return {
		id: n,
		tagName: r,
		namespace: {
			prefix: i.prefix,
			uri: i.uri
		},
		attributes: a.map((e) => rs({ value: e })),
		value: o,
		parent: s === null ? null : {
			id: s.id,
			tagName: s.tagName
		},
		children: c.map((e) => rs({ value: e }))
	};
}
function rs(e) {
	return is({ value: e.value });
}
function is(e) {
	let { value: t } = e;
	if (typeof t != "object" || !t) return t;
	if (Array.isArray(t)) return t.map((e) => is({ value: e }));
	let n = {};
	for (let e in t) n[e] = is({ value: t[e] });
	return n;
}
var as = /* @__PURE__ */ new Map(), os = Nt(), ss = jt(), cs = /* @__PURE__ */ new Map(), ls = { count: 0 }, us = "in-memory#";
function ds(e) {
	let { key: t, connection: n, listener: r } = e, i = cs.get(t) ?? /* @__PURE__ */ new Set();
	cs.set(t, i);
	let a = {
		connection: n,
		listener: r
	};
	return i.add(a), function() {
		i.delete(a), i.size === 0 && cs.get(t) === i && cs.delete(t);
	};
}
function fs(e) {
	let { key: t, name: n, connection: r, change: i } = e, a = {
		...i,
		timestamp: Date.now()
	};
	for (let e of Array.from(cs.get(t) ?? [])) on({
		listener: e.listener,
		value: {
			type: "change",
			message: a,
			own: e.connection === r
		},
		of: sn({ name: n })
	});
}
function ps(e) {
	let { project: t, dialecteId: n } = e;
	return n === void 0 ? encodeURIComponent(t) : fi({
		dialecteId: n,
		project: t
	});
}
function ms(e) {
	return as.get(e.key);
}
function hs(e) {
	let { key: t } = e, n = as.get(t);
	if (n) return n;
	let r = _s();
	return as.set(t, r), r;
}
function gs(e) {
	as.delete(e.key);
}
function _s() {
	return ls.count += 1, {
		engineId: `${us}${ls.count}`,
		documents: /* @__PURE__ */ new Map(),
		records: /* @__PURE__ */ new Map(),
		changelog: /* @__PURE__ */ new Map(),
		heads: /* @__PURE__ */ new Map(),
		discardedCommits: /* @__PURE__ */ new Map(),
		blobs: /* @__PURE__ */ new Map(),
		blobData: /* @__PURE__ */ new Map(),
		runningImports: /* @__PURE__ */ new Set(),
		versions: /* @__PURE__ */ new Map()
	};
}
function vs(e) {
	let { state: t, documentId: n } = e, r = (t.versions.get(n) ?? 0) + 1;
	return t.versions.set(n, r), {
		engineId: t.engineId,
		count: r
	};
}
function ys(e) {
	let { state: t, documentId: n } = e;
	return {
		engineId: t.engineId,
		count: t.versions.get(n) ?? 0
	};
}
function bs(e) {
	let [t, ...n] = [...e].sort((e, t) => e.size - t.size);
	return t ? [...t].filter((e) => n.every((t) => t.has(e))) : [];
}
function xs(e) {
	let { ids: t, byId: n, name: r } = e, i = /* @__PURE__ */ new Map();
	for (let e of t) for (let t of n.get(e)?.attributes ?? []) {
		if (t.name !== r) continue;
		let n = i.get(t.value) ?? /* @__PURE__ */ new Set();
		i.set(t.value, n), n.add(e);
	}
	return i;
}
function Ss(e) {
	let { attributes: t, byValueOf: n } = e;
	return t.length === 0 ? [] : bs(t.map(function({ name: e, values: t }) {
		let r = n(e);
		return new Set(t.flatMap((e) => [...r.get(e) ?? []]));
	})).sort();
}
function Cs() {
	let e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	function r(e) {
		let { id: n, tagName: r } = e, i = t.get(r);
		i?.ids.delete(n) && (i.ids.size === 0 ? t.delete(r) : i.sorted = void 0);
	}
	function i(i) {
		let a = e.get(i.id);
		if (e.set(i.id, i), n.delete(i.tagName), a && n.delete(a.tagName), a?.tagName === i.tagName) return;
		a && r({
			id: a.id,
			tagName: a.tagName
		});
		let o = t.get(i.tagName) ?? {
			ids: /* @__PURE__ */ new Set(),
			sorted: void 0
		};
		t.set(i.tagName, o), o.ids.add(i.id), o.sorted = void 0;
	}
	function a(t) {
		let i = e.get(t);
		i && (e.delete(t), n.delete(i.tagName), r({
			id: t,
			tagName: i.tagName
		}));
	}
	function o(e) {
		let n = t.get(e);
		return n ? (n.sorted ??= [...n.ids].sort(), n.sorted) : [];
	}
	function s(r) {
		let { tagName: i, attributes: a } = r, o = t.get(i);
		if (!o || a.length === 0) return [];
		let s = n.get(i) ?? /* @__PURE__ */ new Map();
		return n.set(i, s), Ss({
			attributes: a,
			byValueOf: function(t) {
				let n = s.get(t) ?? xs({
					ids: o.ids,
					byId: e,
					name: t
				});
				return s.set(t, n), n;
			}
		});
	}
	return {
		get: (t) => e.get(t),
		has: (t) => e.has(t),
		size: () => e.size,
		records: () => e.values(),
		idsOfTag: o,
		idsOfAttributes: s,
		put: i,
		drop: a
	};
}
var ws = Cs(), Ts = _s();
function Es(e) {
	let { table: t, creates: n, documentId: r } = e, i = /* @__PURE__ */ new Set(), a = [], o = [];
	for (let { id: e } of n) t.has(e) && a.push(e), i.has(e) && o.push(e), i.add(e);
	(a.length > 0 || o.length > 0) && H({
		documentId: r,
		held: a,
		repeated: o
	});
}
var Ds = class e {
	static {
		this.reconcileWarned = !1;
	}
	constructor(e, t) {
		this.closed = !1, this.closings = 0, this.operations = At(), Sn({
			project: e,
			dialecteId: t?.dialecteId
		}), this.name = e, this.writable = t?.writable ?? !0, this.runtime = t?.runtime, this.stateKey = ps({
			project: e,
			dialecteId: t?.dialecteId
		});
	}
	async open() {
		let e = this.closings;
		for (await this.operations.whenIdle(); this.destroying;) await this.destroying.catch(kt);
		this.closings !== e && Wt({ storeName: this.name }), this.closed = !1, this.writable && os.markOpen({
			name: this.stateKey,
			connection: this
		}), await ro({
			store: this,
			isRunning: (e) => e.writeId !== void 0 && this.readState().runningImports.has(e.writeId)
		});
	}
	async close() {
		if (this.closed = !0, this.closings += 1, os.markClosed({
			name: this.stateKey,
			connection: this
		}), this.operations.count === 0) return;
		let e = this.operations.whenIdle();
		ss.markClosing({
			name: this.stateKey,
			until: e
		}), await e;
	}
	async destroy() {
		if (!this.writable) return;
		for (; this.destroying;) await this.destroying.catch(kt);
		let e = this.destroyOnceIdle();
		this.destroying = e;
		try {
			await e;
		} finally {
			this.destroying === e && (this.destroying = void 0);
		}
	}
	async destroyOnceIdle() {
		await this.operations.whenIdle(), await ss.settled({ name: this.stateKey });
		let e = os.others({
			name: this.stateKey,
			connection: this
		});
		e > 0 && Ut({
			storeName: this.name,
			connections: e
		}), gs({ key: this.stateKey }), os.markClosed({
			name: this.stateKey,
			connection: this
		});
	}
	async reconcile() {
		await this.guardOpen(), e.reconcileWarned || (e.reconcileWarned = !0, console.warn("[dialecte] InMemoryStore.reconcile() is a no-op: in-memory documents are not shared across realms/tabs. Use a store shared across realms (the local store, or a registered kind) for cross-realm sync."));
	}
	async isDocumentReadable(e) {
		return await this.guardOpen(), this.readState().documents.has(e);
	}
	async registerDocument(e) {
		await this.guardOpen(), await this.registerDocumentUnguarded(e), this.announce({
			type: "init-empty-document",
			documentId: e.id
		});
	}
	async getDocument(e) {
		return await this.guardOpen(), this.getDocumentUnguarded(e);
	}
	async getDocuments() {
		return await this.guardOpen(), structuredClone([...this.readState().documents.values()].sort(Za));
	}
	async updateDocument(e, t) {
		await this.guardOpen();
		let n = this.readState().documents.get(e);
		await this.updateDocumentUnguarded(e, t), Qa({
			first: n,
			second: this.readState().documents.get(e)
		}) || this.announce({
			type: "document-updated",
			documentId: e
		});
	}
	async removeDocument(e) {
		await this.guardOpen();
		let t = this.readState().documents.has(e);
		await this.removeDocumentUnguarded(e), t && this.announce({
			type: "document-removed",
			documentId: e
		});
	}
	async get(e, t) {
		return await this.guardOpen(), this.getUnguarded(e, t);
	}
	async getByDocumentId(e) {
		return await this.guardOpen(), this.getByDocumentIdUnguarded(e);
	}
	async count(e) {
		return await this.guardOpen(), this.countUnguarded(e);
	}
	async getByTagNameInDocument(e, t) {
		return await this.guardOpen(), this.getByTagNameInDocumentUnguarded(e, t);
	}
	async getMany(e, t) {
		return await this.guardOpen(), this.getManyUnguarded(e, t);
	}
	async getByAttributes(e) {
		return await this.guardOpen(), this.getByAttributesUnguarded(e);
	}
	async readVersioned(e) {
		return await this.guardOpen(), mi({
			reads: this.unguardedReads(),
			read: e.read,
			versionOf: () => this.versionOf(e.documentId)
		});
	}
	async readVersion(e) {
		return await this.guardOpen(), this.versionOf(e.documentId);
	}
	unguardedReads() {
		return {
			get: (e, t) => this.getUnguarded(e, t),
			getMany: (e, t) => this.getManyUnguarded(e, t),
			getByTagNameInDocument: (e, t) => this.getByTagNameInDocumentUnguarded(e, t),
			getByAttributes: (e) => this.getByAttributesUnguarded(e),
			getByDocumentId: (e) => this.getByDocumentIdUnguarded(e)
		};
	}
	versionOf(e) {
		return ys({
			state: this.readState(),
			documentId: e
		});
	}
	async getUnguarded(e, t) {
		let n = this.readTable(t).get(e);
		return n && ns({ record: n });
	}
	async getByDocumentIdUnguarded(e) {
		return [...this.readTable(e).records()].sort(Za).map((e) => ns({ record: e }));
	}
	async getByAttributesUnguarded(e) {
		let { documentId: t, ...n } = e, r = this.readTable(t);
		return r.idsOfAttributes(n).flatMap(function(e) {
			let t = r.get(e);
			return t ? [ns({ record: t })] : [];
		});
	}
	async importFile(e) {
		let t = this.guardOpen();
		t && await t, this.guardWritable();
		let { file: n, options: r, writeId: i = crypto.randomUUID(), onProgress: a, signal: o } = e, s = Xa({
			runtime: this.runtime,
			storeName: this.name,
			operation: "import"
		}), { runningImports: c } = hs({ key: this.stateKey });
		c.add(i), this.operations.start();
		try {
			let e = await Ga({
				store: this.ownImportTarget(),
				runtime: s,
				file: n,
				options: r,
				writeId: i
			}, {
				onProgress: a,
				signal: o
			});
			return this.announce({
				type: "document-imported",
				documentId: e.record.id
			}), e;
		} finally {
			c.delete(i), this.operations.end();
		}
	}
	async exportFile(e) {
		let t = this.guardOpen();
		t && await t;
		let { documentId: n, options: r, onProgress: i, signal: a } = e, o = Xa({
			runtime: this.runtime,
			storeName: this.name,
			operation: "export"
		});
		this.operations.start();
		try {
			return await ei({
				source: this.ownExportSource(),
				runtime: o,
				documentId: n,
				options: r
			}, {
				onProgress: i,
				signal: a
			});
		} finally {
			this.operations.end();
		}
	}
	async getWriteOutcome(e) {
		await this.guardOpen();
		let { writeId: t } = e, { documents: n, changelog: r, discardedCommits: i, runningImports: a } = this.readState(), o = [...r.values()].some((e) => e.some((e) => e.writeId === t)) || [...i.values()].some((e) => e.has(t));
		return vi({
			documents: [...n.values()],
			writeId: t,
			committed: o,
			isRunning: (e) => a.has(e.writeId)
		});
	}
	async bulkWrite(e, t) {
		await this.guardOpen();
		let n = this.readTable(e), r = (t.deletes ?? []).filter(function(e) {
			return n.has(e);
		});
		await this.bulkWriteUnguarded(e, t), (t.creates?.length ?? 0) + (t.updates?.length ?? 0) + r.length > 0 && this.announce({
			type: "commit",
			documentId: e,
			changeId: U(),
			changes: { unknown: !0 }
		});
	}
	async commit(e) {
		await this.guardOpen(), this.guardWritable();
		let { documentId: t, writeId: n, deletes: r, onProgress: i } = e, { state: a, table: o } = this.writeTarget(t);
		a.documents.get(t)?.status === "importing" && Bt({
			documentId: t,
			what: "a commit"
		}), W({
			field: "writeId",
			value: n
		});
		let s = e.updates.map((e) => {
			let n = o.get(e.id);
			return n || Vt({
				documentId: t,
				recordId: e.id
			}), n;
		}), c = zi({ records: e.creates });
		Es({
			table: o,
			creates: c,
			documentId: t
		});
		let l = zi({ records: e.updates }), u = vs({
			state: a,
			documentId: t
		});
		for (let e of c) o.put(e);
		for (let e of l) o.put(e);
		let d = r.flatMap(({ id: e }) => {
			let t = o.get(e);
			return t ? [t] : [];
		});
		for (let { id: e } of r) o.drop(e);
		return ks({
			state: a,
			documentId: t,
			writeId: n,
			operations: {
				creates: c,
				updates: l.map((e, t) => ({
					before: s[t],
					after: e
				})),
				deletes: d
			}
		}), Hi({
			onProgress: i,
			parts: [
				c.length,
				l.length,
				r.length
			]
		}), this.announce({
			type: "commit",
			documentId: t,
			changeId: n,
			changes: bi({
				creates: e.creates,
				updates: e.updates,
				deletes: r
			}),
			version: u
		}), { version: u };
	}
	async undo(e) {
		await this.guardOpen(), this.guardWritable();
		let { documentId: t, changeId: n } = e;
		W({
			field: "changeId",
			value: n
		});
		let r = this.writeState(), i = r?.heads.get(t) ?? 0;
		if (!r || i === 0) return !1;
		let a = (r.changelog.get(t) ?? []).find((e) => e.sequenceNumber === i);
		if (!a) return !1;
		let { table: o } = this.writeTarget(t), { creates: s, updates: c, deletes: l } = a.operations;
		for (let e of l) o.put(e);
		for (let e of c) o.put(e.before);
		for (let e of s) o.drop(e.id);
		r.heads.set(t, i - 1);
		let u = vs({
			state: r,
			documentId: t
		}), d = wi({
			operations: a.operations,
			direction: "back"
		});
		return this.announce({
			type: "commit",
			documentId: t,
			changeId: n,
			changes: d,
			version: u
		}), {
			changeId: n,
			changes: d,
			version: u
		};
	}
	async redo(e) {
		await this.guardOpen(), this.guardWritable();
		let { documentId: t, changeId: n } = e;
		W({
			field: "changeId",
			value: n
		});
		let r = this.writeState();
		if (!r) return !1;
		let i = (r.heads.get(t) ?? 0) + 1, a = (r.changelog.get(t) ?? []).find((e) => e.sequenceNumber === i);
		if (!a) return !1;
		let { table: o } = this.writeTarget(t), { creates: s, updates: c, deletes: l } = a.operations;
		for (let e of s) o.put(e);
		for (let e of c) o.put(e.after);
		for (let e of l) o.drop(e.id);
		r.heads.set(t, i);
		let u = vs({
			state: r,
			documentId: t
		}), d = wi({
			operations: a.operations,
			direction: "forward"
		});
		return this.announce({
			type: "commit",
			documentId: t,
			changeId: n,
			changes: d,
			version: u
		}), {
			changeId: n,
			changes: d,
			version: u
		};
	}
	async getHistoryStatus(e) {
		return await this.guardOpen(), {
			...this.historyStatusOf(e),
			version: this.versionOf(e)
		};
	}
	historyStatusOf(e) {
		let { heads: t, changelog: n } = this.readState(), r = t.get(e) ?? 0, i = n.get(e) ?? [];
		return {
			canUndo: r > 0,
			canRedo: i.some((e) => e.sequenceNumber === r + 1)
		};
	}
	async getChangeLog(e) {
		return await this.guardOpen(), structuredClone([...this.readState().changelog.get(e) ?? []]);
	}
	getDatabaseInstance() {
		return null;
	}
	async addBlob(e, t) {
		await this.guardOpen(), this.guardWritable();
		let n = this.writeState();
		n?.documents.has(e.documentId) || Bt({
			documentId: e.documentId,
			what: "a blob"
		}), n.blobs.set(e.id, G({ value: e }));
		let r = n.blobData.get(e.documentId) ?? /* @__PURE__ */ new Map();
		n.blobData.set(e.documentId, r.set(e.id, t)), this.announce({
			type: "blob-added",
			blobId: e.id,
			documentId: e.documentId
		});
	}
	async getBlob(e) {
		await this.guardOpen();
		let { blobs: t, blobData: n } = this.readState(), r = t.get(e);
		if (!r) return;
		let i = n.get(r.documentId)?.get(e);
		if (i) return {
			entry: structuredClone(r),
			data: i
		};
	}
	async getBlobsByDocument(e) {
		return await this.guardOpen(), structuredClone([...this.readState().blobs.values()].filter((t) => t.attachedTo.some((t) => t.documentId === e)).sort(Za));
	}
	async getBlobsByRecord(e, t) {
		return await this.guardOpen(), structuredClone([...this.readState().blobs.values()].filter((n) => n.attachedTo.some((n) => n.documentId === e && n.recordRef === t)).sort(Za));
	}
	async getStandaloneBlobs() {
		return await this.guardOpen(), structuredClone([...this.readState().blobs.values()].filter((e) => e.attachedTo.length === 0).sort(Za));
	}
	async attachBlob(e, t) {
		await this.guardOpen(), this.guardWritable();
		let n = this.writeState(), r = n?.blobs.get(e);
		n && r || d("STORE_BLOB_NOT_FOUND", { detail: `Blob "${e}" not found` });
		let i = G({ value: t });
		r.attachedTo.some((e) => e.documentId === t.documentId && e.recordRef === t.recordRef && e.attribute === t.attribute) || (n.blobs.set(e, {
			...r,
			attachedTo: [...r.attachedTo, i]
		}), this.announce({
			type: "blob-attached",
			blobId: e,
			ref: i
		}));
	}
	async detachBlob(e, t) {
		await this.guardOpen(), this.guardWritable();
		let n = this.writeState(), r = n?.blobs.get(e);
		n && r || d("STORE_BLOB_NOT_FOUND", { detail: `Blob "${e}" not found` });
		let i = r.attachedTo.filter((e) => e.documentId !== t.documentId || e.recordRef !== t.recordRef);
		i.length !== r.attachedTo.length && (n.blobs.set(e, {
			...r,
			attachedTo: i
		}), this.announce({
			type: "blob-detached",
			blobId: e,
			ref: {
				documentId: t.documentId,
				recordRef: t.recordRef
			}
		}));
	}
	async removeBlob(e) {
		await this.guardOpen(), this.guardWritable();
		let t = this.writeState(), n = t?.blobs.get(e);
		t && n && (t.blobs.delete(e), t.blobData.get(n.documentId)?.delete(e), this.announce({
			type: "blob-removed",
			blobId: e
		}));
	}
	subscribe(e) {
		return this.writable ? ds({
			key: this.stateKey,
			connection: this,
			listener: (t) => {
				this.closed || e(t);
			}
		}) : Os;
	}
	announce(e) {
		fs({
			key: this.stateKey,
			name: this.name,
			connection: this,
			change: e
		});
	}
	async registerDocumentUnguarded(e) {
		this.guardWritable();
		let t = hs({ key: this.stateKey });
		t.documents.has(e.id) && Rt({ documentId: e.id });
		let n = G({ value: e });
		Pi({
			document: n,
			documents: [...t.documents.values()]
		}), t.documents.set(e.id, n), t.records.set(mn(e.id), Cs()), t.blobData.set(e.id, /* @__PURE__ */ new Map());
	}
	async getDocumentUnguarded(e) {
		return structuredClone(this.readState().documents.get(e));
	}
	async updateDocumentUnguarded(e, t) {
		this.guardWritable();
		let n = G({ value: t }), r = this.writeState(), i = r?.documents.get(e);
		if (!r || !i) return;
		let a = Ni({
			document: i,
			updates: n
		});
		a.path !== i.path && Pi({
			document: a,
			documents: [...r.documents.values()]
		}), r.documents.set(e, a);
	}
	async markReadyUnguarded(e) {
		let { documentId: t, registered: n } = e;
		this.guardWritable();
		let r = this.writeState(), i = r?.documents.get(t);
		r && i && io({
			held: i,
			registered: n
		}) || Bt({
			documentId: t,
			what: "its ready state"
		}), r.documents.set(t, {
			...i,
			status: "ready"
		});
	}
	async bulkWriteOwnImport(e) {
		let { documentId: t, ops: n, registered: r } = e, i = this.writeState()?.documents.get(t);
		io({
			held: i,
			registered: r
		}) || Bt({
			documentId: t,
			what: "records"
		}), await this.bulkWriteUnguarded(t, n);
	}
	async removeOwnImport(e) {
		let { documentId: t, registered: n } = e, r = this.writeState()?.documents.get(t);
		io({
			held: r,
			registered: n
		}) && await this.removeDocumentUnguarded(t);
	}
	async removeDocumentUnguarded(e) {
		this.guardWritable();
		let t = this.writeState();
		if (t) {
			t.documents.delete(e), t.records.delete(mn(e)), t.changelog.delete(e), t.heads.delete(e), t.discardedCommits.delete(e), vs({
				state: t,
				documentId: e
			}), t.blobData.delete(e);
			for (let [n, r] of t.blobs) r.documentId === e && t.blobs.delete(n);
		}
	}
	async bulkWriteUnguarded(e, t) {
		this.guardWritable();
		let { state: n, table: r } = this.writeTarget(e), i = zi({ records: t.creates ?? [] });
		Es({
			table: r,
			creates: i,
			documentId: e
		});
		let a = new Set(i.map((e) => e.id)), o = G({ value: (t.updates ?? []).filter((e) => r.has(e.recordId) || a.has(e.recordId)) });
		for (let e of i) r.put(e);
		for (let e of o) {
			let t = r.get(e.recordId);
			t && r.put(Bi({
				record: t,
				patch: e
			}));
		}
		if (t.deletes) for (let e of t.deletes) r.drop(e);
		vs({
			state: n,
			documentId: e
		});
	}
	readState() {
		return this.writable ? ms({ key: this.stateKey }) ?? Ts : Ts;
	}
	writeState() {
		return ms({ key: this.stateKey });
	}
	readTable(e) {
		return this.readState().records.get(mn(e)) ?? ws;
	}
	writeTarget(e) {
		let t = this.writeState(), n = t?.records.get(mn(e));
		return t && n || Bt({
			documentId: e,
			what: "records"
		}), {
			state: t,
			table: n
		};
	}
	guardOpen() {
		if (this.closed && Wt({ storeName: this.name }), this.destroying) return this.guardOpenAfterOwnDestroy({ destroying: this.destroying });
		this.writable && os.markOpen({
			name: this.stateKey,
			connection: this
		});
	}
	async guardOpenAfterOwnDestroy(e) {
		await e.destroying.catch(kt), await this.guardOpen();
	}
	async writeOwnSession(e) {
		let { documentId: t, ops: n, control: r, registered: i } = e;
		await this.bulkWriteOwnImport({
			documentId: t,
			ops: n,
			registered: i
		}), Xi({
			ops: n,
			control: r
		});
	}
	ownImportTarget() {
		let e;
		return {
			registerDocument: (t) => (e = t, this.registerDocumentUnguarded(t)),
			getDocument: (e) => this.getDocumentUnguarded(e),
			markReady: (t) => this.markReadyUnguarded({
				documentId: t,
				registered: e
			}),
			removeDocument: (t) => this.removeOwnImport({
				documentId: t,
				registered: e
			}),
			bulkWrite: (t, n) => this.bulkWriteOwnImport({
				documentId: t,
				ops: n,
				registered: e
			}),
			writeSession: (t, n, r) => this.writeOwnSession({
				documentId: t,
				ops: n,
				control: r,
				registered: e
			})
		};
	}
	ownExportSource() {
		return {
			getDocument: (e) => this.getDocumentUnguarded(e),
			count: (e) => this.countUnguarded(e),
			getByTagNameInDocument: (e, t) => this.getByTagNameInDocumentUnguarded(e, t),
			getMany: (e, t) => this.getManyUnguarded(e, t),
			getExportVersion: (e) => this.getExportVersion(e)
		};
	}
	async getExportVersion(e) {
		let { documentId: t } = e, { documents: n, versions: r } = this.readState();
		if (n.get(t)?.status === "ready") return r.get(t) ?? 0;
	}
	async countUnguarded(e) {
		return this.readTable(e).size();
	}
	async getByTagNameInDocumentUnguarded(e, t) {
		let n = this.readTable(t);
		return n.idsOfTag(e).flatMap(function(e) {
			let t = n.get(e);
			return t ? [ns({ record: t })] : [];
		});
	}
	async getManyUnguarded(e, t) {
		let n = this.readTable(t);
		return e.map(function(e) {
			let t = n.get(e);
			return t && ns({ record: t });
		});
	}
	guardWritable() {
		this.writable || d("STORE_NOT_WRITABLE", { detail: "In-memory store is read-only. Hydrate with a real document before writing." });
	}
};
function Os() {}
function ks(e) {
	let { state: t, documentId: n, writeId: r, operations: i } = e, { heads: a, changelog: o, discardedCommits: s } = t, c = a.get(n) ?? 0, l = o.get(n) ?? [], u = l.filter((e) => e.sequenceNumber <= c), d = s.get(n) ?? /* @__PURE__ */ new Set();
	for (let e of l) e.sequenceNumber > c && d.add(e.writeId);
	s.set(n, d);
	let f = c + 1;
	u.push({
		id: u.length + 1,
		documentId: n,
		sequenceNumber: f,
		timestamp: Date.now(),
		writeId: r,
		operations: i
	}), o.set(n, u), a.set(n, f);
}
function As(e) {
	let { name: t, storage: n, runtime: r, perf: i, dialecteId: a } = e, { type: o } = n;
	if (n.type === "local") {
		let e = r.configs[r.defaultConfigKey];
		return new Fo(t, {
			recordSchema: e.database.recordSchema,
			perf: i,
			runtime: r
		});
	}
	return n.type === "inMemory" ? new Ds(t, {
		writable: n.writable ?? !0,
		runtime: r,
		dialecteId: a
	}) : n.type === "custom" ? n.store : B({
		project: t,
		type: o
	}).storeOf({
		name: t,
		storage: n,
		runtime: r,
		dialecteId: a,
		perf: i
	});
}
async function js(e) {
	let { store: t, state: n, projectName: r, perf: i, request: a } = e, { documentId: o, indent: s = !0, withDatabaseIds: c, xmlDocument: l, download: u } = a, d = n.documents.get(o);
	N(d, {
		key: "DOCUMENT_NOT_REGISTERED",
		detail: `Document "${o}" not registered in project "${r}"`
	});
	let { record: f } = d, p = await Ms({
		download: u,
		record: f
	});
	return g({
		target: typeof u == "object" && "target" in u ? void 0 : p,
		work: async () => {
			let e = await Ps({
				store: t,
				documentId: o,
				indent: s,
				withDatabaseIds: c,
				perf: i
			}), n = p && await Ns({
				saveTarget: p,
				exported: e,
				store: t,
				documentId: o,
				indent: s,
				withDatabaseIds: c,
				perf: i
			}), r = n && { saved: n };
			if (!l) return {
				...e,
				...r
			};
			let a = await Zi({ file: s ? (await Ps({
				store: t,
				documentId: o,
				indent: !1,
				withDatabaseIds: c,
				perf: i
			})).file : e.file });
			return {
				...e,
				...r,
				xmlDocument: a
			};
		}
	});
}
async function Ms(e) {
	let { download: t, record: n } = e;
	if (t) return typeof t == "object" && "target" in t ? t.target : A({
		filename: t === !0 ? `${n.name}${n.extension}` : t.filename,
		pickerType: Fs({ extension: n.extension })
	});
}
async function Ns(e) {
	let { saveTarget: t, exported: n, indent: r, ...i } = e;
	return r || t.outcome === "cancelled" ? S({
		target: t,
		data: n.file
	}) : S({
		target: t,
		data: (await Ps({
			...i,
			indent: !0
		})).file
	});
}
async function Ps(e) {
	let { store: t, documentId: n, indent: r, withDatabaseIds: i, perf: a } = e, o = await t.exportFile({
		documentId: n,
		options: {
			indent: r,
			withDatabaseIds: i
		}
	});
	return o.perf && a?.merge({
		report: o.perf,
		prefix: "store"
	}), {
		file: o.file,
		filename: o.filename
	};
}
function Fs(e) {
	let { extension: t } = e;
	return {
		description: `${t.replace(/^\./, "").toUpperCase()} Files`,
		accept: { "application/xml": [t] }
	};
}
async function Is(e) {
	let { store: t, request: n } = e, { blobId: r, download: i } = n, a = typeof i == "object" && !("target" in i) ? await A({ filename: i.filename }) : void 0, o = await g({
		target: a,
		work: async () => {
			let e = await t.getBlob(r);
			return N(e, {
				key: "BLOB_NOT_FOUND",
				detail: `Blob "${r}" not found in store`
			}), e;
		}
	}), s = o.entry.name, c = {
		entry: o.entry,
		data: o.data,
		filename: s
	}, l = i === !0 ? await A({ filename: s }) : void 0, u = l ?? a ?? (typeof i == "object" ? i.target : void 0);
	if (!u) return c;
	let d = await g({
		target: l ?? a,
		work: () => S({
			target: u,
			data: o.data
		})
	});
	return {
		...c,
		saved: d
	};
}
function Ls(e) {
	return {
		record: e,
		loading: !1,
		error: null,
		progress: null,
		history: [],
		lastUpdate: null,
		canUndo: !1,
		canRedo: !1
	};
}
function Rs(e, t) {
	let n = new Set(t.map((e) => e.id));
	for (let n of t) e.has(n.id) || e.set(n.id, Ls(n));
	for (let t of e.keys()) n.has(t) || e.delete(t);
	return e;
}
async function zs(e) {
	let { store: t, configs: n, defaultConfigKey: r, options: i, hooks: a } = e, { configKey: o, config: s } = An({
		configs: n,
		defaultConfigKey: r,
		configKey: i?.configKey
	}), c = crypto.randomUUID(), l = {
		id: c,
		...Vs({
			options: i,
			config: s
		}),
		configKey: o,
		createdAt: Date.now(),
		status: "ready",
		metadata: i?.metadata,
		...i?.path !== void 0 && { path: i.path }
	};
	await t.registerDocument(l);
	let u = L({
		dialecteConfig: s,
		hooks: a,
		record: {
			id: crypto.randomUUID(),
			tagName: s.rootElementName,
			namespace: s.namespaces.default,
			attributes: Bs({ config: s }),
			parent: null,
			children: []
		}
	});
	return await t.bulkWrite(c, { creates: [u] }), {
		documentId: c,
		record: l,
		documentState: Ls(l)
	};
}
function Bs(e) {
	let { config: t } = e, n = O({
		dialecteConfig: t,
		record: {
			tagName: t.rootElementName,
			parent: null,
			attributes: [],
			namespace: t.namespaces.default
		}
	})?.attributes.details ?? {};
	return Object.entries(n).flatMap(([e, t]) => t.required && t.fixed !== void 0 ? [{
		name: e,
		value: t.fixed,
		...t.namespace && { namespace: t.namespace }
	}] : []);
}
function Vs(e) {
	let { options: t, config: n } = e, { path: r, name: i, extension: a } = t ?? {}, o = Ai({ extensions: n.io.supportedFileExtensions });
	if (r === void 0) return {
		name: i ?? "untitled",
		extension: a ?? o[0]
	};
	if (a === void 0) {
		let e = ji({
			path: r,
			extensions: o
		});
		return {
			name: i ?? e.name,
			extension: e.extension
		};
	}
	let { fileName: s } = ki({ path: r }), c = s.endsWith(a) ? s.slice(0, s.length - a.length) : s;
	return {
		name: i ?? c,
		extension: a
	};
}
function Hs(e) {
	let { name: t, instance: n } = e;
	return n === void 0 ? `dialecte::project::${t}` : `dialecte::project::${t}::${n}`;
}
function Us(e) {
	return e.status === "importing";
}
function Ws(e) {
	return e.filter((e) => !Us(e));
}
function Gs(e) {
	let { documentId: t, epochOf: n } = e;
	return {
		documentId: t,
		epoch: n(),
		version: void 0,
		records: /* @__PURE__ */ new Map(),
		tagAnswers: /* @__PURE__ */ new Map(),
		attributeAnswers: /* @__PURE__ */ new Map(),
		documentAnswer: void 0,
		closed: !1,
		epochOf: n
	};
}
function Ks(e) {
	let { run: t, close: n } = e, r;
	try {
		r = t();
	} catch (e) {
		throw n(), e;
	}
	return qs(r) ? r.then(function(e) {
		return n(), e;
	}, function(e) {
		throw n(), e;
	}) : (n(), r);
}
function qs(e) {
	return typeof e == "object" && !!e && typeof e.then == "function";
}
function Js(e) {
	let { query: t } = e;
	return t.readScoped.bind(t);
}
function Ys(e) {
	let { modules: t, target: n } = e;
	return t ? Xs({
		group: t,
		readScoped: Js({ query: n })
	}) : {};
}
function Xs(e) {
	let { group: t, readScoped: n } = e, r = {};
	for (let e of Object.keys(t)) {
		let i = t[e];
		if (typeof i == "function") {
			let t = i;
			r[e] = function(...e) {
				return n((n) => t(n, ...e));
			};
		} else r[e] = Xs({
			group: i,
			readScoped: n
		});
	}
	return r;
}
function Zs() {
	let e = new md({
		store: Qs(),
		dialecteConfig: Qs(),
		documentId: ""
	}), t = new Qd({
		store: Qs(),
		dialecteConfig: Qs(),
		documentId: "",
		documentActivity: Qs()
	});
	e.any, e.validate, t.any;
	let n = /* @__PURE__ */ new Set();
	for (let r of [e, t]) {
		for (let e of Object.keys(r)) n.add(e);
		for (let e of $s(r)) n.add(e);
	}
	return n;
}
function Qs() {
	return {};
}
function $s(e) {
	let t = [], n = Object.getPrototypeOf(e);
	for (; n;) t.push(...Object.getOwnPropertyNames(n)), n = Object.getPrototypeOf(n);
	return t;
}
function ec(e) {
	let t = Zs();
	for (let n of [...Object.keys(e.base ?? {}), ...Object.keys(e.custom ?? {})]) N(!t.has(n), {
		key: "EXTENSION_NAME_RESERVED",
		detail: `Module key "${n}" names a Query or Transaction member`
	});
	return nt({
		base: e.base,
		custom: e.custom
	});
}
function tc(e) {
	let { base: t, modules: n } = e, r = {};
	for (let [e, n] of Object.entries(t?.query ?? {})) r[e] = {
		...r[e],
		query: n
	};
	for (let [e, n] of Object.entries(t?.transaction ?? {})) r[e] = {
		...r[e],
		transaction: n
	};
	return ec({
		base: r,
		custom: n
	});
}
function nc(e, t = () => {}) {
	let n = [];
	function r() {
		e.progress = rc(n);
	}
	function i(e) {
		let { depth: i, keepShare: a } = e;
		n.length <= i || (a && ic({
			stack: n,
			depth: i
		}), n.length = i, r(), t(i === 0));
	}
	let a = {
		plan(e) {
			n.push(sc({ plan: e })), r(), t(!1);
		},
		nextStep(e) {
			let i = n.at(-1);
			i && (i.open && (i.current++, i.filled = 0), i.open = !0, e !== void 0 && (i.label = e), r(), t(!1));
		},
		endPlan() {
			if (n.length === 0) return;
			ic({
				stack: n,
				depth: n.length - 1
			}), n.pop();
			let e = n.length === 0;
			r(), t(e);
		},
		async runInPlan(e) {
			let t = n.length;
			a.plan(e.plan);
			let r = !1;
			try {
				let t = await e.run();
				return r = !0, t;
			} finally {
				i({
					depth: t,
					keepShare: r
				});
			}
		},
		forceClear() {
			n.length = 0, e.progress = null, t(!0);
		}
	};
	return a;
}
function rc(e) {
	if (e.length === 0) return null;
	let t = e[0], n = e[e.length - 1];
	return {
		current: t.current,
		total: t.total,
		label: n.label || t.label,
		step: e.length > 1 ? {
			current: n.current,
			total: n.total
		} : null,
		fraction: ac({ frames: e })
	};
}
function ic(e) {
	let { stack: t, depth: n } = e;
	if (n === 0 || t.length <= n) return;
	let r = t[n - 1];
	r.filled = Math.max(r.filled, ac({ frames: t.slice(n) }));
}
function ac(e) {
	return e.frames.reduceRight(function(e, t) {
		return oc({
			frame: t,
			childShare: e
		});
	}, 0);
}
function oc(e) {
	let { frame: t, childShare: n } = e, r = Math.max(t.filled, n);
	if (!t.weights) return t.total > 0 ? cc((Math.min(t.current, t.total) + r) / t.total) : 0;
	let { weights: i } = t, a = 0, o = 0;
	for (let e = 0; e < i.length; e++) e < t.current && (a += i[e]), o += i[e];
	let s = t.current < i.length ? i[t.current] : 0;
	return cc((a + s * r) / o);
}
function sc(e) {
	let { steps: t, label: n, weights: r } = e.plan;
	return {
		current: 0,
		total: t,
		label: n ?? "",
		open: !1,
		filled: 0,
		weights: r ? lc({
			steps: t,
			weights: r
		}) : null
	};
}
function cc(e) {
	return Number.isNaN(e) ? 0 : Math.min(1, Math.max(0, e));
}
function lc(e) {
	let { steps: t, weights: n } = e, r = n.reduce(function(e, t) {
		return e + t;
	}, 0);
	if (!(n.length === t && n.every(function(e) {
		return Number.isFinite(e) && e >= 0;
	}) && r > 0 && Number.isFinite(r))) throw Error(`progress plan weights [${n.join(", ")}] for ${t} steps: one finite weight >= 0 per step, with a finite sum above 0`);
	return [...n];
}
var uc = Object.freeze({
	plan() {},
	nextStep() {},
	endPlan() {},
	async runInPlan(e) {
		return await e.run();
	},
	forceClear() {}
});
function dc() {
	return {
		log: [],
		byId: /* @__PURE__ */ new Map(),
		byAttribute: /* @__PURE__ */ new Map(),
		appended: /* @__PURE__ */ new Map()
	};
}
function fc(e) {
	let { stagedOperations: t, operation: n } = e, { log: r, byId: i, byAttribute: a, appended: o } = t, s = n.status === "deleted" ? n.oldRecord.id : n.newRecord.id, c = i.get(s);
	c && c.status !== "deleted" && pc({
		record: c.newRecord,
		index: a,
		act: "remove"
	}), n.status === "deleted" ? o.delete(s) : (pc({
		record: n.newRecord,
		index: a,
		act: "add"
	}), (c === void 0 ? n.status === "created" : c.status === "deleted") && !o.has(s) && o.set(s, r.length)), r.push(n), i.set(s, n);
}
function pc(e) {
	let { record: t, index: n, act: r } = e, i = n.get(t.tagName) ?? /* @__PURE__ */ new Map();
	n.set(t.tagName, i);
	for (let { name: e, value: n } of t.attributes) {
		let a = i.get(e) ?? /* @__PURE__ */ new Map();
		i.set(e, a);
		let o = a.get(n) ?? /* @__PURE__ */ new Set();
		a.set(n, o), r === "add" ? o.add(t.id) : o.delete(t.id), o.size === 0 && a.delete(n), a.size === 0 && i.delete(e);
	}
	i.size === 0 && n.delete(t.tagName);
}
function mc(e) {
	let { perf: t, member: n, records: r } = e;
	if (t === Cn) return;
	let i = `core::store::records.${n}`;
	for (let e of r) e !== void 0 && t.count(i);
}
var hc = {
	get: "get",
	getMany: "getMany",
	getByTagNameInDocument: "getByTagName",
	getByAttributes: "getByAttributes",
	getByDocumentId: "getByDocumentId"
}, gc = /* @__PURE__ */ new Set([
	"commit",
	"init-empty-document",
	"document-removed",
	"document-imported"
]);
async function _c(e) {
	let { context: t, read: n } = e, r = t.kind === "query" ? t.readScope : void 0, i = t.store;
	if (!r || r.closed || typeof i.readVersioned != "function") return vc({
		context: t,
		read: n
	});
	yc({ scope: r });
	let a = bc({
		scope: r,
		read: n
	});
	return a.complete ? (t.perf.count("core::query::readScope.hit"), a.value) : Cc({
		context: t,
		scope: r,
		store: i,
		read: n,
		heldIds: a.heldIds
	});
}
async function vc(e) {
	let { context: t, read: n } = e, r = t.store[n.member];
	t.perf.count(`core::store::${hc[n.member]}`);
	let i = await r.apply(t.store, n.args);
	return jc({
		context: t,
		read: n,
		value: i
	}), i;
}
function yc(e) {
	let { scope: t } = e, n = t.epochOf();
	n !== t.epoch && (Dc({ scope: t }), t.epoch = n, t.version = void 0);
}
function bc(e) {
	let { scope: t, read: n } = e, r = {
		complete: !1,
		heldIds: /* @__PURE__ */ new Set()
	};
	switch (n.member) {
		case "get": {
			let [e] = n.args;
			return t.records.has(e) ? {
				complete: !0,
				value: Ac(t.records.get(e)),
				heldIds: r.heldIds
			} : r;
		}
		case "getMany": {
			let [e] = n.args, r = new Set(e.filter((e) => t.records.has(e)));
			return r.size < new Set(e).size ? {
				complete: !1,
				heldIds: r
			} : {
				complete: !0,
				value: e.map((e) => Ac(t.records.get(e))),
				heldIds: r
			};
		}
		case "getByTagNameInDocument": {
			let [e] = n.args, i = t.tagAnswers.get(e) ?? xc({
				scope: t,
				tagName: e
			});
			return i ? Sc({
				scope: t,
				ids: i
			}) : r;
		}
		case "getByAttributes": {
			let e = t.attributeAnswers.get(Oc({ read: n }));
			return e ? Sc({
				scope: t,
				ids: e
			}) : r;
		}
		case "getByDocumentId": return t.documentAnswer ? Sc({
			scope: t,
			ids: t.documentAnswer
		}) : r;
	}
}
function xc(e) {
	let { scope: t, tagName: n } = e;
	return t.documentAnswer?.filter((e) => t.records.get(e)?.tagName === n);
}
function Sc(e) {
	let { scope: t, ids: n } = e;
	return {
		complete: !0,
		value: n.map((e) => Ac(t.records.get(e))),
		heldIds: /* @__PURE__ */ new Set()
	};
}
async function Cc(e) {
	let { context: t, scope: n, store: r, read: i, heldIds: a } = e, o = n.epoch, s = n.version, c = Tc({
		read: i,
		heldIds: a
	}), l = c !== i, u = await wc({
		context: t,
		scope: n,
		store: r,
		read: c
	}), d = n.closed || n.epochOf() !== o, f = kc({
		held: n.version,
		answered: u.version
	});
	if (d || f === "older") return l ? (await wc({
		context: t,
		scope: n,
		store: r,
		read: i
	})).value : u.value;
	if (f === "newer") {
		if (Dc({ scope: n }), n.version = u.version, l) return Cc({
			...e,
			heldIds: /* @__PURE__ */ new Set()
		});
	} else if (l && n.version !== s) return Cc({
		...e,
		heldIds: /* @__PURE__ */ new Set()
	});
	return Ec({
		scope: n,
		read: c,
		value: u.value
	}), bc({
		scope: n,
		read: i
	}).value;
}
async function wc(e) {
	let { context: t, scope: n, store: r, read: i } = e;
	t.perf.count(`core::store::${hc[i.member]}`);
	let a = await r.readVersioned({
		documentId: n.documentId,
		read: i
	});
	return jc({
		context: t,
		read: i,
		value: a.value
	}), a;
}
function Tc(e) {
	let { read: t, heldIds: n } = e;
	if (t.member !== "getMany" || n.size === 0) return t;
	let [r, i] = t.args;
	return {
		member: "getMany",
		args: [[...new Set(r.filter((e) => !n.has(e)))], i]
	};
}
function Ec(e) {
	let { scope: t, read: n, value: r } = e;
	if (n.member === "get") {
		t.records.set(n.args[0], r);
		return;
	}
	if (n.member === "getMany") {
		let e = r;
		n.args[0].forEach((n, r) => t.records.set(n, e[r]));
		return;
	}
	let i = r;
	for (let e of i) t.records.set(e.id, e);
	let a = i.map((e) => e.id);
	n.member === "getByTagNameInDocument" ? t.tagAnswers.set(n.args[0], a) : n.member === "getByAttributes" ? t.attributeAnswers.set(Oc({ read: n }), a) : t.documentAnswer = a;
}
function Dc(e) {
	let { scope: t } = e;
	t.records.clear(), t.tagAnswers.clear(), t.attributeAnswers.clear(), t.documentAnswer = void 0;
}
function Oc(e) {
	let [{ tagName: t, attributes: n }] = e.read.args;
	return JSON.stringify([t, n]);
}
function kc(e) {
	let { held: t, answered: n } = e;
	return t === void 0 || t.engineId !== n.engineId ? "newer" : n.count === t.count ? "same" : n.count > t.count ? "newer" : "older";
}
function Ac(e) {
	return e && ns({ record: e });
}
function jc(e) {
	let { context: t, read: n, value: r } = e, i = Array.isArray(r) ? r : [r];
	mc({
		perf: t.perf,
		member: hc[n.member],
		records: i
	});
}
function Mc(e) {
	let { stagedOperations: t, tagName: n, id: r } = e, { log: i, byId: a } = t;
	if (r !== void 0) {
		let e = a.get(r);
		return e ? Nc({
			operation: e,
			tagName: n,
			id: r
		}) : void 0;
	}
	for (let e = i.length - 1; e >= 0; e--) {
		let t = i[e];
		if ((t.status === "created" || t.status === "updated") && P(t.newRecord, n)) return {
			...t.newRecord,
			status: t.status
		};
		if (t.status === "deleted" && P(t.oldRecord, n)) return {
			...t.oldRecord,
			status: "deleted"
		};
	}
}
function Nc(e) {
	let { operation: t, tagName: n, id: r } = e;
	if ((t.status === "created" || t.status === "updated") && t.newRecord.id === r) return Pc(t.newRecord.tagName, n, r), {
		...t.newRecord,
		status: t.status
	};
	if (t.status === "deleted" && t.oldRecord.id === r) return Pc(t.oldRecord.tagName, n, r), {
		...t.oldRecord,
		status: "deleted"
	};
}
function Pc(e, t, n) {
	e !== t && d("ELEMENT_TAGNAME_MISMATCH", {
		detail: `Expected tagName '${t}', got '${e}' for id '${n}'`,
		ref: {
			tagName: t,
			id: n
		},
		meta: {
			id: n,
			expectedTagName: t,
			actualTagName: e
		}
	});
}
function Fc(e) {
	let { rawRecords: t, stagedOperations: n, tagName: r } = e, i = new Map(t.map((e) => [e.id, {
		...e,
		status: "unchanged"
	}]));
	for (let e of n) {
		if (e.status === "created" || e.status === "updated") {
			if (!P(e.newRecord, r)) continue;
			i.set(e.newRecord.id, {
				...e.newRecord,
				status: e.status
			});
		}
		e.status === "deleted" && e.oldRecord.tagName === r && i.delete(e.oldRecord.id);
	}
	return Array.from(i.values());
}
function Ic(e) {
	let { rawRecords: t, stagedOperations: n, includeDeleted: r = !1 } = e, { log: i, byId: a } = n, o = new Map(t.map((e) => [e.id, {
		...e,
		status: "unchanged"
	}]));
	for (let e of a.values()) e.status === "created" || e.status === "updated" ? o.set(e.newRecord.id, {
		...e.newRecord,
		status: e.status
	}) : o.delete(e.oldRecord.id);
	if (!r) return {
		live: o,
		deleted: []
	};
	let s = /* @__PURE__ */ new Set();
	for (let e of i) e.status === "created" && s.add(e.newRecord.id);
	let c = [];
	for (let e of i) e.status === "deleted" && !s.has(e.oldRecord.id) && c.push({
		...e.oldRecord,
		status: "deleted"
	});
	return {
		live: o,
		deleted: c
	};
}
function Lc(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) n.status === "created" && t.add(n.newRecord.id);
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (r.status !== "deleted") continue;
		let { oldRecord: e } = r;
		if (t.has(e.id)) continue;
		let i = e.parent?.id;
		if (!i) continue;
		let a = n.get(i) ?? [];
		a.push({
			...e,
			status: "deleted"
		}), n.set(i, a);
	}
	return n;
}
var Rc = 2e3, zc = {
	hit: "core::transaction::readCache.hit",
	complete: "core::transaction::readCache.complete",
	dropped: "core::transaction::readCache.dropped",
	storeCount: "core::store::count"
};
function Bc() {
	return {
		records: /* @__PURE__ */ new Map(),
		tags: /* @__PURE__ */ new Map(),
		epoch: void 0,
		documentCount: void 0,
		generation: 0,
		completions: /* @__PURE__ */ new Map(),
		documentCountRead: void 0
	};
}
function Vc(e) {
	let { cache: t } = e;
	t.records.clear(), t.tags.clear(), t.documentCount = void 0, t.completions.clear(), t.documentCountRead = void 0, t.generation += 1;
}
function Hc(e) {
	let { cache: t, readEpoch: n } = e;
	if (!n) return !1;
	let r = n(), i = t.epoch !== void 0 && t.epoch !== r;
	return i && Vc({ cache: t }), t.epoch = r, i;
}
function Uc(e) {
	let { cache: t, records: n, completes: r } = e;
	for (let e of n) {
		let n = t.records.get(e.id);
		t.records.set(e.id, e);
		let r = Jc({
			cache: t,
			tagName: e.tagName
		});
		r.ids.has(e.id) || (r.ids.add(e.id), r.sorted = void 0), n && !tl({
			left: n.attributes,
			right: e.attributes
		}) && r.byAttribute.clear();
	}
	r !== void 0 && (Jc({
		cache: t,
		tagName: r
	}).complete = !0);
}
function Wc(e) {
	let t = Jc(e);
	return t.lookups += 1, t.lookups;
}
function Gc(e) {
	let { documentCount: t } = e;
	return t <= 25e4 ? 8 : Math.max(8, Math.ceil(t / Rc));
}
function Kc(e) {
	let { cache: t, tagName: n } = e, r = t.tags.get(n);
	if (r?.complete) return r.sorted ??= [...r.ids].sort(), Yc({
		cache: t,
		ids: r.sorted
	});
}
function qc(e) {
	let { cache: t, tagName: n, attributes: r } = e, i = t.tags.get(n);
	if (i?.complete) return Yc({
		cache: t,
		ids: Ss({
			attributes: r,
			byValueOf: function(e) {
				let n = i.byAttribute.get(e) ?? xs({
					ids: i.ids,
					byId: t.records,
					name: e
				});
				return i.byAttribute.set(e, n), n;
			}
		})
	});
}
function Jc(e) {
	let { cache: t, tagName: n } = e, r = t.tags.get(n);
	if (r) return r;
	let i = {
		ids: /* @__PURE__ */ new Set(),
		complete: !1,
		sorted: void 0,
		lookups: 0,
		byAttribute: /* @__PURE__ */ new Map()
	};
	return t.tags.set(n, i), i;
}
function Yc(e) {
	let { cache: t, ids: n } = e;
	return n.flatMap(function(e) {
		let n = t.records.get(e);
		return n ? [n] : [];
	});
}
function Xc(e) {
	let { context: t } = e;
	return t.kind === "transaction" ? t.readCache?.generation : void 0;
}
function Zc(e) {
	let { context: t, records: n, readAt: r, completes: i, singletonKey: a } = e;
	if (t.kind !== "transaction") return;
	let o = t.readCache;
	if (!(o && o.generation !== r)) {
		if (o) Uc({
			cache: o,
			records: n,
			completes: i
		});
		else for (let e of n) t.recordCache.set(e.id, e);
		a && n[0] && t.recordCache.set(a, n[0]);
	}
}
async function Qc(e) {
	let { context: t, cache: n } = e;
	return n.documentCount === void 0 ? (n.documentCountRead ??= $c({
		context: t,
		cache: n
	}), n.documentCountRead) : n.documentCount;
}
async function $c(e) {
	let { context: t, cache: n } = e, r = n.generation;
	t.perf.count(zc.storeCount);
	let i = await t.store.count(t.documentId);
	return n.generation === r && (n.documentCount = i), i;
}
async function el(e) {
	let { cache: t, tagName: n, read: r } = e, i = t.completions.get(n);
	if (i) return i;
	let a = r().then(function() {
		t.completions.get(n) === a && t.completions.delete(n);
	});
	return t.completions.set(n, a), a;
}
function tl(e) {
	let { left: t, right: n } = e;
	return t === n || t.length === n.length && t.every(function(e, t) {
		let r = n[t];
		return e.name === r.name && e.value === r.value && e.namespace?.uri === r.namespace?.uri && e.namespace?.prefix === r.namespace?.prefix;
	});
}
async function nl(e) {
	let { context: t, tagName: n } = e;
	return Fc({
		rawRecords: await rl({
			context: t,
			tagName: n
		}),
		stagedOperations: t.stagedOperations.log,
		tagName: n
	});
}
async function rl(e) {
	let { context: t, tagName: n } = e, r = t.kind === "transaction" ? t.readCache : void 0, i = r && Kc({
		cache: r,
		tagName: n
	});
	if (i) return t.perf.count(zc.hit), i;
	let a = Xc({ context: t }), o = await _c({
		context: t,
		read: {
			member: "getByTagNameInDocument",
			args: [n, t.documentId]
		}
	});
	return Zc({
		context: t,
		records: o,
		readAt: a,
		completes: n
	}), o;
}
async function Z(e) {
	let { context: t, ref: n } = e;
	if (t.stagedOperations.log.length > 0) {
		let e = Mc({
			stagedOperations: t.stagedOperations,
			tagName: n.tagName,
			id: n.id
		});
		if (e?.status === "deleted") return;
		if (e) return e;
	}
	let r;
	if (n.id === void 0) {
		let e = `__singleton_${n.tagName}`, i = $d(t) ? t.recordCache.get(e) : void 0;
		if (i) t.perf.count("core::query::getRecord.cacheHit"), r = i;
		else {
			t.perf.count("core::query::getRecord.miss");
			let i = Xc({ context: t });
			r = (await rl({
				context: t,
				tagName: n.tagName
			}))[0], r && Zc({
				context: t,
				records: [r],
				readAt: i,
				singletonKey: e
			});
		}
	} else {
		let e = $d(t) ? t.recordCache.get(n.id) : void 0;
		if (e) t.perf.count("core::query::getRecord.cacheHit"), r = e;
		else {
			t.perf.count("core::query::getRecord.miss");
			let e = Xc({ context: t });
			r = await _c({
				context: t,
				read: {
					member: "get",
					args: [n.id, t.documentId]
				}
			}), r && Zc({
				context: t,
				records: [r],
				readAt: e
			});
		}
	}
	if (r) return il({
		raw: r,
		ref: n
	});
}
function il(e) {
	let { raw: t, ref: n } = e;
	return t.tagName !== n.tagName && d("ELEMENT_TAGNAME_MISMATCH", {
		detail: `Expected tagName '${n.tagName}', got '${t.tagName}' for id '${n.id}'`,
		ref: n,
		meta: {
			id: n.id,
			expectedTagName: n.tagName,
			actualTagName: t.tagName
		}
	}), {
		...t,
		status: "unchanged"
	};
}
async function al(e) {
	let { context: t, ref: n } = e;
	if (N(n, { detail: "The record or ref is undefined" }), !("attributes" in n) || !Array.isArray(n.attributes)) return Z({
		context: t,
		ref: n
	});
	if (t.stagedOperations.log.length > 0) {
		let e = Mc({
			stagedOperations: t.stagedOperations,
			tagName: n.tagName,
			id: n.id
		});
		if (e?.status === "deleted") return;
		if (e) return e;
	}
	return t.perf.count("core::query::getRecord.fromRecord"), "status" in n ? n : {
		...n,
		status: "unchanged"
	};
}
async function ol(e) {
	let { context: t, refs: n } = e, r = n.map(() => void 0), i = [], a = [];
	for (let [e, o] of n.entries()) {
		if (o.id === void 0) {
			i.push(e);
			continue;
		}
		let n = cl({
			context: t,
			ref: o,
			id: o.id
		});
		n ? r[e] = n.record : a.push({
			position: e,
			id: o.id
		});
	}
	let o = i.map(function(e) {
		return sl({
			context: t,
			refs: n,
			position: e,
			results: r
		});
	});
	return await Promise.all([...o, ll({
		context: t,
		refs: n,
		storePositions: a,
		results: r
	})]), r;
}
async function sl(e) {
	let { context: t, refs: n, position: r, results: i } = e;
	i[r] = await Z({
		context: t,
		ref: n[r]
	});
}
function cl(e) {
	let { context: t, ref: n, id: r } = e;
	if (t.stagedOperations.log.length > 0) {
		let e = Mc({
			stagedOperations: t.stagedOperations,
			tagName: n.tagName,
			id: r
		});
		if (e) return { record: e.status === "deleted" ? void 0 : e };
	}
	let i = $d(t) ? t.recordCache.get(r) : void 0;
	if (i) return t.perf.count("core::query::getRecord.cacheHit"), { record: il({
		raw: i,
		ref: n
	}) };
}
async function ll(e) {
	let { context: t, refs: n, storePositions: r, results: i } = e, a = [...new Set(r.map(({ id: e }) => e))];
	if (a.length === 0) return;
	a.forEach(function() {
		t.perf.count("core::query::getRecord.miss");
	});
	let o = Xc({ context: t }), s = await _c({
		context: t,
		read: {
			member: "getMany",
			args: [a, t.documentId]
		}
	}), c = /* @__PURE__ */ new Map();
	for (let [e, t] of a.entries()) {
		let n = s[e];
		n && c.set(t, n);
	}
	Zc({
		context: t,
		records: [...c.values()],
		readAt: o
	});
	for (let { position: e, id: t } of r) {
		let r = c.get(t);
		i[e] = r ? il({
			raw: r,
			ref: n[e]
		}) : void 0;
	}
}
function ul(e) {
	let { dialecteConfig: t, tagNames: n } = e;
	return new Map(n.map((e) => [e, pl({
		dialecteConfig: t,
		tagName: e
	})]));
}
function dl(e) {
	let { record: t, unwrapSet: n } = e;
	return n.get(t.tagName)?.has(t.namespace.uri) ?? !1;
}
function fl(e) {
	let { tree: t, unwrapSet: n } = e;
	function r(e) {
		return e.flatMap((e) => dl({
			record: e,
			unwrapSet: n
		}) ? r(e.tree) : [{
			...e,
			tree: r(e.tree)
		}]);
	}
	return {
		...t,
		tree: r(t.tree)
	};
}
function pl(e) {
	let { dialecteConfig: t, tagName: n } = e, r = ne({
		dialecteConfig: t,
		tagName: n
	});
	return r.length === 0 ? /* @__PURE__ */ new Set([t.namespaces.default.uri]) : new Set(r.map((e) => e.uri));
}
async function ml(e) {
	let { context: t, ref: n, tagName: r } = e, i = await Z({
		context: t,
		ref: n
	});
	if (!i) return;
	let a = i.children.find((e) => e.tagName === r);
	if (a) return Z({
		context: t,
		ref: a
	});
	let o = t.dialecteConfig.transparentElements;
	if (!o?.length) return;
	let s = ul({
		dialecteConfig: t.dialecteConfig,
		tagNames: o
	}), c = i.children.filter((e) => o.includes(e.tagName));
	for (let e of c) {
		let n = await Z({
			context: t,
			ref: e
		});
		if (!n || !dl({
			record: n,
			unwrapSet: s
		})) continue;
		let i = n.children.find((e) => e.tagName === r);
		if (i) return Z({
			context: t,
			ref: i
		});
	}
}
function hl(e) {
	return "parent" in e;
}
async function gl(e) {
	let { context: t, links: n, known: r } = e, i = new Map(n.filter((e) => !r.has(e.id)).map((e) => [e.id, e]));
	if (i.size === 0) return /* @__PURE__ */ new Map();
	let a = await ol({
		context: t,
		refs: [...i.values()]
	});
	return new Map(a.flatMap((e) => e ? [[e.id, e]] : []));
}
async function _l(e) {
	let { context: t, refsOrRecords: n, tagName: r } = e, i = t.dialecteConfig.transparentElements ?? [], a = ul({
		dialecteConfig: t.dialecteConfig,
		tagNames: i
	}), { parents: o, read: s } = await Sl({
		context: t,
		refsOrRecords: n
	}), c = o.map((e) => vl({
		parent: e,
		tagName: r,
		transparentElements: i
	})), l = await gl({
		context: t,
		known: s,
		links: c.flatMap(({ direct: e, wrappers: t }) => [...e, ...t])
	}), u = new Map([...s, ...l]), d = c.map(({ direct: e, wrappers: t }) => e.length > 0 ? e : t.flatMap((e) => bl({
		record: yl({
			record: xl({
				known: u,
				link: e
			}),
			transparent: a
		}),
		tagName: r
	}))), f = await gl({
		context: t,
		known: u,
		links: d.flat()
	}), p = new Map([...u, ...f]), m = /* @__PURE__ */ new Set();
	return d.map((e) => e.flatMap((e) => {
		let t = xl({
			known: p,
			link: e
		});
		if (!t) return [];
		let n = m.has(t.id) ? { ...t } : t;
		return m.add(t.id), [n];
	}));
}
function vl(e) {
	let { parent: t, tagName: n, transparentElements: r } = e;
	if (!t) return {
		direct: [],
		wrappers: []
	};
	let i = t.children.filter((e) => e.tagName === n);
	return i.length > 0 ? {
		direct: i,
		wrappers: []
	} : {
		direct: [],
		wrappers: t.children.filter((e) => r.includes(e.tagName))
	};
}
function yl(e) {
	let { record: t, transparent: n } = e;
	return t && dl({
		record: t,
		unwrapSet: n
	}) ? t : void 0;
}
function bl(e) {
	let { record: t, tagName: n } = e;
	return t ? t.children.filter((e) => e.tagName === n) : [];
}
function xl(e) {
	let { known: t, link: n } = e, r = t.get(n.id);
	return r && r.tagName !== n.tagName && d("ELEMENT_TAGNAME_MISMATCH", {
		detail: `Expected tagName '${n.tagName}', got '${r.tagName}' for id '${n.id}'`,
		ref: n,
		meta: {
			id: n.id,
			expectedTagName: n.tagName,
			actualTagName: r.tagName
		}
	}), r;
}
async function Sl(e) {
	let { context: t, refsOrRecords: n } = e, r = n.map((e) => hl(e) ? { children: e.children } : void 0), i = [...n.keys()].filter((e) => !hl(n[e]));
	if (i.length === 0) return {
		parents: r,
		read: /* @__PURE__ */ new Map()
	};
	let a = await ol({
		context: t,
		refs: i.map((e) => I(n[e]))
	});
	for (let [e, t] of a.entries()) t && (r[i[e]] = { children: t.children });
	return {
		parents: r,
		read: new Map(a.flatMap((e) => e ? [[e.id, e]] : []))
	};
}
async function Cl(e) {
	let { context: t, ref: n, tagName: r } = e, [i] = await _l({
		context: t,
		refsOrRecords: [I(n)],
		tagName: r
	});
	return i ?? [];
}
async function wl(e) {
	let { live: t } = Ic({
		rawRecords: await _c({
			context: e,
			read: {
				member: "getByDocumentId",
				args: [e.documentId]
			}
		}),
		stagedOperations: e.stagedOperations
	});
	return t;
}
function Tl(e) {
	let { omit: t, dialecteConfig: n } = e, r = /* @__PURE__ */ new Set(), i = [];
	if (!t) return {
		dialecteConfig: n,
		unconditional: r,
		conditional: i
	};
	for (let e of t) {
		if (typeof e == "string") {
			r.add(e);
			continue;
		}
		let t = Object.keys(e)[0], n = e[t];
		n?.where ? i.push({
			tagName: t,
			where: n.where,
			scope: n.scope ?? "self"
		}) : r.add(t);
	}
	return {
		dialecteConfig: n,
		unconditional: r,
		conditional: i
	};
}
function El(e) {
	let { record: t, compiledOmit: n } = e;
	return n.unconditional.has(t.tagName) ? !0 : n.conditional.some((e) => e.scope === "self" && e.tagName === t.tagName && Hl({
		dialecteConfig: n.dialecteConfig,
		record: t,
		attributeFilter: e.where
	}));
}
function Dl(e) {
	let { record: t, compiledOmit: n } = e;
	return n.conditional.some((e) => e.scope === "children" && e.tagName === t.tagName && Hl({
		dialecteConfig: n.dialecteConfig,
		record: t,
		attributeFilter: e.where
	}));
}
function Ol(e) {
	let { tree: t, omit: n, dialecteConfig: r } = e;
	if (!n?.length) return t;
	let i = Tl({
		omit: n,
		dialecteConfig: r
	});
	function a(e) {
		if (Dl({
			record: e,
			compiledOmit: i
		})) return {
			...e,
			tree: []
		};
		let t = e.tree.filter((e) => !El({
			record: e,
			compiledOmit: i
		})).map((e) => a(e));
		return {
			...e,
			tree: t
		};
	}
	return a(t);
}
function kl(e) {
	let { tree: t, childrenConfig: n, definition: r } = e;
	function i(e) {
		if (e.tree.length === 0) return e;
		let t = Ce({
			parentTagName: e.tagName,
			parentNamespaceUri: e.namespace.uri,
			children: e.tree.map(i),
			childrenConfig: n,
			definition: r
		});
		return {
			...e,
			tree: t
		};
	}
	return i(t);
}
async function Al(e) {
	let { context: t, refsOrRecords: n, options: r } = e, i = r?.depth ?? Infinity, a = r?.stopAtTagName, o = ul({
		dialecteConfig: t.dialecteConfig,
		tagNames: r?.unwrap ?? t.dialecteConfig.transparentElements ?? []
	}), s = n.map(() => []), { starts: c, read: l } = await jl({
		context: t,
		refsOrRecords: n
	}), u = new Map(l), d = [];
	if (i > 0) for (let [e, t] of c.entries()) t?.parent && d.push({
		position: e,
		parent: t.parent
	});
	let f = /* @__PURE__ */ new Set(), p = n.map(() => 0);
	for (; d.length > 0;) {
		let e = await gl({
			context: t,
			links: d.map(({ parent: e }) => e),
			known: u
		});
		for (let [t, n] of e) u.set(t, n);
		let n = [];
		for (let { position: e, parent: t } of d) {
			let r = u.get(t.id);
			!r || p[e] >= u.size || (p[e] += 1, dl({
				record: r,
				unwrapSet: o
			}) ? r.parent && n.push({
				position: e,
				parent: r.parent
			}) : (s[e].push(f.has(r.id) ? { ...r } : r), f.add(r.id), !(s[e].length >= i || a !== void 0 && r.tagName === a) && r.parent && n.push({
				position: e,
				parent: r.parent
			})));
		}
		d = n;
	}
	return r?.order === "top-down" ? s.map((e) => [...e].reverse()) : s;
}
async function jl(e) {
	let { context: t, refsOrRecords: n } = e, r = /* @__PURE__ */ new Map(), i = n.map(() => void 0), a = [], o = [];
	for (let [e, t] of n.entries()) hl(t) ? i[e] = { parent: t.parent } : (a.push(e), o.push(I(t)));
	if (o.length === 0) return {
		starts: i,
		read: r
	};
	let s = await ol({
		context: t,
		refs: o
	});
	for (let [e, t] of s.entries()) t && (i[a[e]] = { parent: t.parent }, r.set(t.id, t));
	return {
		starts: i,
		read: r
	};
}
async function Ml(e) {
	let { context: t, ref: n, options: r } = e, [i] = await Al({
		context: t,
		refsOrRecords: [n],
		options: r
	});
	return i;
}
function Nl(e) {
	let { dialecteConfig: t, tagName: n, attributes: r = {} } = e, a = i({
		dialecteConfig: t,
		tagName: n
	}), o = [];
	for (let [e, t] of Object.entries(r)) {
		if (t === void 0 || e === "xsi:type" || a.has(e)) continue;
		let n = (Array.isArray(t) ? t : [t]).filter(Pl);
		if (n.length === 0) return { kind: "unmatchable" };
		o.push({
			name: e,
			values: n
		});
	}
	return o.length === 0 ? { kind: "kept" } : {
		kind: "pushed",
		attributes: o
	};
}
function Pl(e) {
	return typeof e == "string" && e !== "";
}
function Fl(e) {
	let { stagedOperations: t, tagName: n, attributes: r } = e, i = t.byAttribute.get(n);
	if (!i || r.length === 0) return /* @__PURE__ */ new Set();
	let a = r.map(function({ name: e, values: t }) {
		let n = i.get(e);
		return new Set(t.flatMap((e) => [...n?.get(e) ?? []]));
	});
	return new Set(bs(a));
}
function Il(e) {
	let { stagedOperations: t, tagName: n, matches: r, pushed: i, stored: a } = e, { byId: o, appended: s } = t, c = new Map(a.map((e) => [e.id, e])), l = /* @__PURE__ */ new Set([...c.keys(), ...Fl({
		stagedOperations: t,
		tagName: n,
		attributes: i
	})]), u = [], d = [];
	for (let e of l) {
		let t = Ll({
			id: e,
			tagName: n,
			byId: o,
			storedById: c
		});
		if (!t || !r(t)) continue;
		let i = s.get(e);
		i === void 0 ? u.push(t) : d.push({
			place: i,
			record: t
		});
	}
	return u.sort(Za), d.sort((e, t) => e.place - t.place), [...u, ...d.map(({ record: e }) => e)];
}
function Ll(e) {
	let { id: t, tagName: n, byId: r, storedById: i } = e, a = r.get(t);
	if (!a) {
		let e = i.get(t);
		return e && {
			...e,
			status: "unchanged"
		};
	}
	if (a.status !== "deleted" && P(a.newRecord, n)) return {
		...a.newRecord,
		status: a.status
	};
}
async function Rl(e) {
	let { context: t, tagName: n, attributes: r } = e, i = Nl({
		dialecteConfig: t.dialecteConfig,
		tagName: n,
		attributes: r
	});
	if (i.kind === "unmatchable") return [];
	let a = Ul({
		dialecteConfig: t.dialecteConfig,
		tagName: n,
		attributes: r
	});
	if (i.kind === "pushed" && t.store.getByAttributes) return zl({
		context: t,
		tagName: n,
		attributes: a,
		pushed: i.attributes
	});
	let o = await nl({
		context: t,
		tagName: n
	}), s = [];
	for (let e of o) Hl({
		dialecteConfig: t.dialecteConfig,
		record: e,
		attributeFilter: a
	}) && s.push(e);
	return s;
}
async function zl(e) {
	let { context: t, tagName: n, attributes: r, pushed: i } = e, a = await Bl({
		context: t,
		tagName: n,
		pushed: i
	});
	return Il({
		stagedOperations: t.stagedOperations,
		tagName: n,
		matches: function(e) {
			return Hl({
				dialecteConfig: t.dialecteConfig,
				record: e,
				attributeFilter: r
			});
		},
		pushed: i,
		stored: a
	});
}
async function Bl(e) {
	let { context: t, tagName: n, pushed: r } = e, i = t.kind === "transaction" ? t.readCache : void 0;
	if (i) {
		let e = qc({
			cache: i,
			tagName: n,
			attributes: r
		});
		if (e) return t.perf.count(zc.hit), e;
		if (await Vl({
			context: t,
			cache: i,
			lookups: Wc({
				cache: i,
				tagName: n
			})
		})) {
			await el({
				cache: i,
				tagName: n,
				read: function() {
					return t.perf.count(zc.complete), rl({
						context: t,
						tagName: n
					});
				}
			});
			let e = qc({
				cache: i,
				tagName: n,
				attributes: r
			});
			if (e) return e;
		}
	}
	let a = Xc({ context: t }), o = await _c({
		context: t,
		read: {
			member: "getByAttributes",
			args: [{
				documentId: t.documentId,
				tagName: n,
				attributes: r
			}]
		}
	});
	return Zc({
		context: t,
		records: o,
		readAt: a
	}), o;
}
async function Vl(e) {
	let { context: t, cache: n, lookups: r } = e;
	return r < 8 ? !1 : r >= Gc({ documentCount: await Qc({
		context: t,
		cache: n
	}) });
}
function Hl(e) {
	let { dialecteConfig: t, record: n, attributeFilter: r } = e;
	if (!r || Object.keys(r).length === 0) return !0;
	let i = Gl({
		dialecteConfig: t,
		record: n
	});
	for (let [e, a] of Object.entries(r)) {
		if (a === void 0) continue;
		let r = i(e, a);
		if (e === "xsi:type") {
			if (!Wl({
				dialecteConfig: t,
				record: n,
				expected: r
			})) return !1;
			continue;
		}
		let o = n.attributes.find((t) => t.name === e)?.value ?? "";
		if (o === "") return !1;
		if (r instanceof Set) {
			if (!r.has(o)) return !1;
		} else if (Array.isArray(r)) {
			if (!r.some((e) => o === e)) return !1;
		} else if (o !== r) return !1;
	}
	return !0;
}
function Ul(e) {
	let { dialecteConfig: t, tagName: n, attributes: r } = e;
	if (!r) return r;
	let a = i({
		dialecteConfig: t,
		tagName: n
	}), o = Object.entries(r).map(function([e, t]) {
		return [e, e !== "xsi:type" && !a.has(e) && Array.isArray(t) ? new Set(t) : t];
	});
	return Object.fromEntries(o);
}
function Wl(t) {
	let { dialecteConfig: n, record: r, expected: i } = t, a = r.attributes.find(e);
	if (a === void 0 || a.value === "") return !1;
	let s = le({
		dialecteConfig: n,
		value: a.value,
		namespaceOf: o({ dialecteConfig: n })
	}), c = o({ dialecteConfig: n });
	return (Array.isArray(i) ? i : [i]).filter((e) => typeof e == "string").some((e) => le({
		dialecteConfig: n,
		value: e,
		namespaceOf: c
	}) === s);
}
function Gl(e) {
	let { dialecteConfig: t, record: n } = e, r = i({
		dialecteConfig: t,
		tagName: n.tagName
	});
	if (r.size === 0) return Kl;
	let a, s = !1;
	function c() {
		return s || (a = Ne({
			dialecteConfig: t,
			record: n
		})), s = !0, a;
	}
	let l = o({ dialecteConfig: t });
	return function(e, i) {
		if (!r.has(e)) return i;
		let a = c();
		if (a === void 0) return i;
		let o = n.attributes.find((t) => t.name === e), s = o === void 0 ? void 0 : Pe({
			definition: a,
			attribute: o
		});
		if (s === void 0 || !te(s)) return i;
		let u = s;
		function d(e) {
			return typeof e == "string" ? ae({
				dialecteConfig: t,
				type: u,
				value: e,
				namespaceOf: l
			}) : e;
		}
		return Array.isArray(i) ? i.map(d) : d(i);
	};
}
function Kl(e, t) {
	return t;
}
function ql(e) {
	let { omit: t, dialecteConfig: n } = e, r = /* @__PURE__ */ new Set(), i = [];
	if (!t) return {
		dialecteConfig: n,
		unconditional: r,
		conditional: i
	};
	for (let e of t) if (typeof e == "string") r.add(e);
	else {
		let t = Object.keys(e)[0], n = e[t];
		n?.where ? i.push({
			tagName: t,
			where: n.where
		}) : r.add(t);
	}
	return {
		dialecteConfig: n,
		unconditional: r,
		conditional: i
	};
}
function Jl(e) {
	return e.unconditional.size > 0 || e.conditional.length > 0;
}
function Yl(e) {
	let { record: t, omitSpec: n } = e;
	if (n.unconditional.has(t.tagName)) return !0;
	for (let e of n.conditional) if (e.tagName === t.tagName && Hl({
		dialecteConfig: n.dialecteConfig,
		record: t,
		attributeFilter: e.where
	})) return !0;
	return !1;
}
function Xl(e) {
	if (typeof e == "string") return {
		mode: "flat",
		targets: [{ tagName: e }],
		allTags: /* @__PURE__ */ new Set([e])
	};
	if (Array.isArray(e)) {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) if (typeof r == "string") t.push({ tagName: r }), n.add(r);
		else for (let [e, i] of Object.entries(r)) t.push({
			tagName: e,
			where: i?.where
		}), n.add(e);
		return {
			mode: "flat",
			targets: t,
			allTags: n
		};
	}
	let t = e;
	return {
		mode: "path",
		paths: Zl({ entries: t }),
		allTags: new Set($l({ entries: t }))
	};
}
function Zl(e) {
	let t = [];
	for (let [n, r] of Object.entries(e.entries)) {
		if (n === "where") continue;
		let e = Ql({
			tagName: n,
			value: r
		});
		e && t.push(e);
	}
	return t;
}
function Ql(e) {
	let { tagName: t, value: n } = e;
	if (n === !0) return {
		tagName: t,
		where: void 0,
		children: [],
		isLeaf: !0
	};
	if (typeof n != "object" || !n) return;
	let r = n, i = r.where, a = Object.keys(r).filter((e) => e !== "where");
	return a.length === 0 ? {
		tagName: t,
		where: i,
		children: [],
		isLeaf: !0
	} : {
		tagName: t,
		where: i,
		children: Zl({ entries: Object.fromEntries(a.map((e) => [e, r[e]])) }),
		isLeaf: !1
	};
}
function $l(e) {
	return Object.entries(e.entries).flatMap(function([e, t]) {
		return e === "where" ? [] : [e, ...typeof t == "object" && t ? $l({ entries: t }) : []];
	});
}
function eu(e) {
	let { dialecteConfig: t, record: n, where: r } = e;
	return !r || Hl({
		dialecteConfig: t,
		record: n,
		attributeFilter: r
	});
}
function tu(e) {
	return new Map([...e.allTags].map((e) => [e, /* @__PURE__ */ new Map()]));
}
function nu(e) {
	let t = {};
	for (let [n, r] of e.entries()) t[n] = Array.from(r.values());
	return t;
}
var ru = 1 / 17;
function iu(e) {
	let { context: t } = e, n = /* @__PURE__ */ new Map(), r, i, a = 0, o;
	function s(e) {
		return !t.stagedOperations.byId.has(e) && !($d(t) && t.recordCache.has(e));
	}
	async function c(e) {
		if (r) return r;
		if (!(e === 0 || a + e <= 128)) {
			if (o === void 0) {
				t.perf.count("core::store::count");
				let e = await t.store.count(t.documentId);
				o = Math.max(128, Math.ceil(e * ru));
			}
			if (!(a + e <= o)) return r = await wl(t), r;
		}
	}
	function l(e, t) {
		return t && t.tagName !== e.tagName && d("ELEMENT_TAGNAME_MISMATCH", {
			detail: `Expected tagName '${e.tagName}', got '${t.tagName}' for id '${e.id}'`,
			ref: e
		}), t;
	}
	async function u(e) {
		if (e.id === void 0) return Z({
			context: t,
			ref: e
		});
		let i = e;
		if (r) return l(i, r.get(i.id));
		if (n.has(i.id)) return l(i, n.get(i.id));
		let o = s(i.id), u = o ? await c(1) : void 0;
		if (u) return l(i, u.get(i.id));
		o && a++;
		let d = await Z({
			context: t,
			ref: i
		});
		return n.set(i.id, d), d;
	}
	async function f(e) {
		if (!r) {
			let r = /* @__PURE__ */ new Map();
			for (let t of e) t.id === void 0 || n.has(t.id) || r.has(t.id) || r.set(t.id, t);
			let i = [...r.keys()].filter(s).length;
			if (!await c(i)) {
				a += i;
				let e = [...r.values()], o = await Promise.all(e.map((e) => Z({
					context: t,
					ref: e
				})));
				e.forEach((e, t) => n.set(e.id, o[t]));
			}
		}
		return Promise.all(e.map((e) => u(e)));
	}
	function p(e, t) {
		if (!i) {
			i = /* @__PURE__ */ new Map();
			for (let t of e.values()) {
				let e = i.get(t.tagName);
				e ? e.push(t) : i.set(t.tagName, [t]);
			}
		}
		return i.get(t) ?? [];
	}
	async function m(e) {
		let n = r ?? await c(1);
		return n ? p(n, e) : (a++, nl({
			context: t,
			tagName: e
		}));
	}
	return {
		get: u,
		getMany: f,
		byTag: m
	};
}
async function au(e) {
	let { context: t, root: n, collectSpec: r, omitSpec: i, collected: a } = e, o = iu({ context: t });
	r.mode === "flat" ? await ou({
		context: t,
		source: o,
		root: n,
		collectSpec: r,
		omitSpec: i,
		collected: a
	}) : await cu({
		context: t,
		source: o,
		record: n,
		pathNodes: r.paths,
		omitSpec: i,
		collected: a
	});
}
async function ou(e) {
	let { context: t, source: n, root: r, collectSpec: i, omitSpec: a, collected: o } = e, s = !r.parent && !Jl(a), c = su({
		source: n,
		rootId: r.id,
		omitSpec: a
	});
	for (let e of i.targets) {
		if (a.unconditional.has(e.tagName)) continue;
		let r = await n.byTag(e.tagName);
		for (let n of r) eu({
			dialecteConfig: t.dialecteConfig,
			record: n,
			where: e.where
		}) && (s ? !Yl({
			record: n,
			omitSpec: a
		}) : await c.isUnderRoot(n)) && o.get(e.tagName).set(n.id, n);
	}
}
function su(e) {
	let { source: t, rootId: n, omitSpec: r } = e, i = /* @__PURE__ */ new Map();
	async function a(e) {
		if (Yl({
			record: e,
			omitSpec: r
		})) return !1;
		if (e.id === n) return !0;
		let a = [e.id], o = e, s;
		for (;;) {
			let e = o.parent;
			if (!e || r.unconditional.has(e.tagName)) {
				s = !1;
				break;
			}
			if (e.id === n) {
				s = !0;
				break;
			}
			let c = i.get(e.id);
			if (c !== void 0) {
				s = c;
				break;
			}
			let l = await t.get(I(e));
			if (!l || Yl({
				record: l,
				omitSpec: r
			})) {
				i.set(e.id, !1), s = !1;
				break;
			}
			a.push(l.id), o = l;
		}
		for (let e of a) i.set(e, s);
		return s;
	}
	return { isUnderRoot: a };
}
async function cu(e) {
	let { context: t, source: n, record: r, pathNodes: i, omitSpec: a, collected: o } = e;
	if (!r.children?.length) return;
	let s = new Set(i.map((e) => e.tagName));
	for (let e of i) {
		let i = await lu({
			context: t,
			source: n,
			record: r,
			tagName: e.tagName,
			where: e.where,
			omitSpec: a,
			stopAtTagNames: s
		});
		for (let r of i) o.get(e.tagName).set(r.id, r), !e.isLeaf && e.children.length > 0 && await cu({
			context: t,
			source: n,
			record: r,
			pathNodes: e.children,
			omitSpec: a,
			collected: o
		});
	}
}
async function lu(e) {
	let { context: t, source: n, record: r, tagName: i, where: a, omitSpec: o, stopAtTagNames: s } = e, c = [];
	if (!r.children?.length) return c;
	let l = [], u = await uu({
		source: n,
		record: r,
		omitSpec: o
	});
	for (l.push(...u); l.length > 0;) {
		let e = l.shift();
		if (e.tagName === i) eu({
			dialecteConfig: t.dialecteConfig,
			record: e,
			where: a
		}) && c.push(e);
		else if (!(s.has(e.tagName) && e.tagName !== i) && e.children?.length) {
			let t = await uu({
				source: n,
				record: e,
				omitSpec: o
			});
			l.push(...t);
		}
	}
	return c;
}
async function uu(e) {
	let { source: t, record: n, omitSpec: r } = e;
	if (!n.children?.length) return [];
	let i = n.children.filter((e) => !r.unconditional.has(e.tagName));
	return i.length ? (await t.getMany(i.map((e) => I(e)))).filter((e) => e !== void 0 && !Yl({
		record: e,
		omitSpec: r
	})) : [];
}
function du(e) {
	let { dialecteConfig: t, record: n } = e;
	return k({
		dialecteConfig: t,
		tagName: n.tagName,
		namespaceUri: n.namespace.uri
	});
}
function fu(e) {
	let { dialecteConfig: t, parent: n } = e, r = m({
		dialecteConfig: t,
		record: n
	});
	return r !== void 0 && r.children.any !== !0 ? pu : function(e) {
		return Object.hasOwn(t.definition, e) ? r === void 0 || !Object.hasOwn(r.children.details, e) : !1;
	};
}
function pu() {
	return !1;
}
async function mu(e) {
	let { context: t, refsOrRecords: n, options: r } = e;
	if (!r) return await gu({
		context: t,
		refsOrRecords: n
	});
	let i = Xl(r.collect), a = ql({
		omit: r.omit,
		dialecteConfig: t.dialecteConfig
	}), o = await hu({
		context: t,
		refsOrRecords: n
	}), s = o.map(() => tu(i)), c = [], l = [];
	for (let [e, n] of o.entries()) n && (i.mode === "flat" && n.parent ? c.push({
		position: e,
		record: n
	}) : l.push(au({
		context: t,
		root: n,
		collectSpec: i,
		omitSpec: a,
		collected: s[e]
	})));
	let u = i.mode === "flat" ? _u({ scopes: c }).map((e) => vu({
		context: t,
		scopes: e,
		collectSpec: i,
		omitSpec: a,
		answers: s
	})) : [];
	return await Promise.all([...u, ...l]), s.map((e) => nu(e));
}
async function hu(e) {
	let { context: t, refsOrRecords: n } = e, r = n.map((e) => hl(e) ? e : void 0), i = [...n.keys()].filter((e) => !hl(n[e]));
	if (i.length === 0) return r;
	let a = await ol({
		context: t,
		refs: i.map((e) => I(n[e]))
	});
	for (let [e, t] of a.entries()) r[i[e]] = t;
	return r;
}
async function gu(e) {
	let { context: t, refsOrRecords: n } = e, r = /* @__PURE__ */ new Map();
	for (let [e, t] of n.entries()) {
		let n = r.get(t.tagName);
		n ? n.push(e) : r.set(t.tagName, [e]);
	}
	let i = n.map(() => ({})), a = t.dialecteConfig.descendants;
	return await Promise.all([...r].map(async function([e, r]) {
		let o = [...a[e] ?? []], s = await mu({
			context: t,
			refsOrRecords: r.map((e) => n[e]),
			options: { collect: o }
		});
		for (let [e, t] of r.entries()) i[t] = s[e];
	})), i;
}
function _u(e) {
	let t = [];
	for (let n of e.scopes) {
		let { id: e } = n.record, r = JSON.stringify([n.record.attributes, n.record.children]), i = t.find(({ contentById: t }) => {
			let n = t.get(e);
			return n === void 0 || n === r;
		});
		i ? (i.scopes.push(n), i.contentById.set(e, r)) : t.push({
			scopes: [n],
			contentById: /* @__PURE__ */ new Map([[e, r]])
		});
	}
	return t.map(({ scopes: e }) => e);
}
async function vu(e) {
	let { context: t, scopes: n, collectSpec: r, omitSpec: i, answers: a } = e, o = xu({
		targets: r.targets,
		omitSpec: i
	});
	if (o.size === 0) return;
	let { dialecteConfig: s } = t, c = Su({
		dialecteConfig: s,
		collected: new Set(o.keys())
	}), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), d = [];
	for (let { position: e, record: t } of n) {
		let n = l.get(t.id);
		if (n) {
			n.scopeOf.push(e);
			continue;
		}
		let r = {
			record: t,
			scopeOf: [e]
		};
		l.set(t.id, r), u.set(t.id, t), i.unconditional.has(t.tagName) || d.push(r);
	}
	for (; d.length > 0;) {
		let e = [], n = /* @__PURE__ */ new Map();
		for (let t of d) {
			let r = fu({
				dialecteConfig: s,
				parent: t.record
			});
			for (let a of t.record.children ?? []) {
				if (i.unconditional.has(a.tagName) || !o.has(a.tagName) && !c(a.tagName) && !r(a.tagName)) continue;
				let s = l.get(a.id);
				s ? Yl({
					record: s.record,
					omitSpec: i
				}) || (s.parentId = t.record.id) : (e.push(a), n.set(a.id, t.record.id));
			}
		}
		if (e.length === 0) break;
		let r = await gl({
			context: t,
			links: e,
			known: u
		});
		for (let [e, t] of r) u.set(e, t);
		let a = [];
		for (let e of r.values()) {
			if (Yl({
				record: e,
				omitSpec: i
			})) continue;
			let t = {
				record: e,
				scopeOf: [],
				parentId: n.get(e.id)
			};
			l.set(e.id, t), (c(e.tagName) || !du({
				dialecteConfig: s,
				record: e
			})) && a.push(t);
		}
		d = a;
	}
	yu({
		context: t,
		nodes: l,
		targets: o,
		omitSpec: i,
		answers: a
	});
}
function yu(e) {
	let { context: t, nodes: n, targets: r, omitSpec: i, answers: a } = e, o = bu({ nodes: n }), s = /* @__PURE__ */ new Set(), c = [...n.values()].map(({ record: e }) => e).sort(Za);
	for (let e of c) {
		let n = r.get(e.tagName);
		if (n && !Yl({
			record: e,
			omitSpec: i
		}) && (!Object.hasOwn(t.dialecteConfig.definition, e.tagName) || du({
			dialecteConfig: t.dialecteConfig,
			record: e
		})) && n.some((n) => eu({
			dialecteConfig: t.dialecteConfig,
			record: e,
			where: n
		}))) for (let t of o(e.id)) a[t].get(e.tagName).set(e.id, s.has(e.id) ? { ...e } : e), s.add(e.id);
	}
}
function bu(e) {
	let { nodes: t } = e, n = /* @__PURE__ */ new Map();
	function r(e) {
		let i = n.get(e);
		if (i) return i;
		let a = t.get(e);
		if (!a) return [];
		let o = [...a.scopeOf];
		if (n.set(e, o), a.parentId !== void 0) for (let e of r(a.parentId)) o.includes(e) || o.push(e);
		return o;
	}
	return r;
}
function xu(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { tagName: n, where: r } of e.targets) {
		if (e.omitSpec.unconditional.has(n)) continue;
		let i = t.get(n);
		i ? i.push(r) : t.set(n, [r]);
	}
	return t;
}
function Su(e) {
	let { dialecteConfig: t, collected: n } = e, r = t.descendants, i = new Set(t.transparentElements ?? []), a = [...n].some((e) => r[e] === void 0), o = /* @__PURE__ */ new Map();
	function s(e) {
		return r[e] === void 0 || i.has(e) || t.definition[e]?.children.any === !0;
	}
	return function(e) {
		if (a) return !0;
		let t = o.get(e);
		if (t !== void 0) return t;
		let i = r[e], c = s(e) || (i ?? []).some((e) => n.has(e) || s(e));
		return o.set(e, c), c;
	};
}
async function Cu(e) {
	let { context: t, ref: n, options: r } = e, [i] = await mu({
		context: t,
		refsOrRecords: [n],
		options: r
	});
	return i;
}
async function wu(e) {
	let { context: t, ref: n, name: r, namespace: i, defaults: a } = e, o = await al({
		context: t,
		ref: n
	});
	if (!o) return "";
	let { dialecteConfig: s } = t;
	return it({
		record: o,
		dialecteConfig: s,
		name: r,
		namespace: i,
		defaults: a
	});
}
async function Tu(e) {
	let { context: t, ref: n, name: r, namespace: i, defaults: a } = e, o = await al({
		context: t,
		ref: n
	});
	if (!o) return;
	let { dialecteConfig: s } = t;
	return it({
		record: o,
		dialecteConfig: s,
		name: r,
		namespace: i,
		defaults: a,
		fullObject: !0
	});
}
async function Eu(e) {
	let { context: t, ref: n, namespace: r, defaults: i } = e, a = await al({
		context: t,
		ref: n
	});
	if (!a) return {};
	let { dialecteConfig: o } = t;
	return ot({
		record: a,
		dialecteConfig: o,
		namespace: r,
		defaults: i
	});
}
async function Du(e) {
	let { context: t, ref: n, defaults: r } = e, i = await al({
		context: t,
		ref: n
	});
	if (!i) return [];
	let { dialecteConfig: a } = t;
	return ot({
		record: i,
		dialecteConfig: a,
		defaults: r,
		fullObject: !0
	});
}
async function Ou(e) {
	let { context: t, ref: n } = e, r = await Z({
		context: t,
		ref: n
	});
	if (!r) return;
	let { dialecteConfig: i } = t;
	return O({
		dialecteConfig: i,
		record: r,
		parentRecord: r.parent && h({
			dialecteConfig: i,
			tagName: r.tagName
		}) ? await Z({
			context: t,
			ref: I(r.parent)
		}) : void 0
	});
}
var ku = /* @__PURE__ */ new Set(["where", "recursive"]);
function Au(e) {
	let { record: t, reach: n, shaping: r } = e, { compiledOmit: i, expanded: a } = r, o = n.hoisted || a === void 0 || a.has(t.id);
	return n.remainingDepth > 0 && o && !Dl({
		record: t,
		compiledOmit: i
	});
}
function ju(e) {
	let { record: t, reach: n, shaping: r } = e, i = dl({
		record: t,
		unwrapSet: r.unwrapSet
	});
	return {
		remainingDepth: i ? n.remainingDepth : n.remainingDepth - 1,
		hoisted: i
	};
}
function Mu(e) {
	let { record: t, select: n, shaping: r } = e;
	if (!t.children?.length) return [];
	let i = n ? Pu({
		record: t,
		select: n,
		shaping: r
	}) : void 0;
	return t.children.filter((e) => Fu({
		tagName: e.tagName,
		selectKeys: i,
		shaping: r
	}));
}
function Nu(e) {
	let { record: t, children: n, select: r, shaping: i } = e, a = n.filter((e) => !El({
		record: e,
		compiledOmit: i.compiledOmit
	}));
	return Iu({
		filterConfig: i.compiledOmit.dialecteConfig,
		children: a,
		select: r,
		record: t,
		dialecteConfig: i.dialecteConfig,
		transparent: i.transparent
	});
}
function Pu(e) {
	let { record: t, select: n, shaping: r } = e, i = new Set(Object.keys(n).filter((e) => !ku.has(e))), { dialecteConfig: a } = r;
	if (!a || n.recursive === !1) return i;
	let o = t.tagName, s = a.children[o], c = n[o] !== void 0;
	return s?.includes(o) && !c && i.add(o), i;
}
function Fu(e) {
	let { tagName: t, selectKeys: n, shaping: r } = e;
	return r.compiledOmit.unconditional.has(t) ? !1 : !n || n.has(t) ? !0 : r.transparent.has(t);
}
function Iu(e) {
	let { children: t, select: n, record: r, dialecteConfig: i, filterConfig: a, transparent: o } = e;
	return n ? t.flatMap((e) => {
		let t = n[e.tagName];
		if (t === void 0 && dl({
			record: e,
			unwrapSet: o
		})) return [{
			record: e,
			select: n
		}];
		if (t === void 0 && e.tagName === r.tagName) {
			let t = Lu({
				child: e,
				select: n,
				dialecteConfig: i,
				filterConfig: a
			});
			if (t) return [t];
		}
		if (t === void 0 || t === !1) return [];
		if (t === !0) return [{
			record: e,
			select: void 0
		}];
		let s = Ru({
			child: e,
			entry: t,
			parentRecord: r,
			filterConfig: a
		});
		return s ? [s] : [];
	}) : t.map((e) => ({
		record: e,
		select: void 0
	}));
}
function Lu(e) {
	let { child: t, select: n, dialecteConfig: r, filterConfig: i } = e;
	if (r && n.recursive !== !1 && r.children[t.tagName]?.includes(t.tagName) && (!n.where || Hl({
		dialecteConfig: i,
		record: t,
		attributeFilter: n.where
	}))) return {
		record: t,
		select: n
	};
}
function Ru(e) {
	let { child: t, entry: n, parentRecord: r, filterConfig: i } = e, a = n;
	if (!a.where || Hl({
		dialecteConfig: i,
		record: t,
		attributeFilter: a.where
	})) {
		if (a.recursive && t.tagName === r.tagName) {
			let e = a.recursive === !0 || a.recursive - 1;
			return e === 0 ? void 0 : {
				record: t,
				select: {
					...a,
					recursive: e
				}
			};
		}
		return a.recursive ? {
			record: t,
			select: a
		} : t.tagName === r.tagName ? {
			record: t,
			select: {
				...a,
				recursive: !1
			}
		} : {
			record: t,
			select: a
		};
	}
}
async function zu(e) {
	let { context: t, ref: n, select: r, depth: i, shaping: a } = e;
	if (!(r !== void 0 || i !== void 0 || a.expanded !== void 0 || a.compiledOmit.unconditional.size > 0 || Bu({
		context: t,
		ref: n
	}))) {
		let e = await wl(t);
		return {
			root: Uu({
				recordsById: e,
				ref: n
			}),
			recordsById: e
		};
	}
	let o = await Vu({
		context: t,
		ref: n
	});
	if (!o) return {
		root: void 0,
		recordsById: /* @__PURE__ */ new Map()
	};
	let s = {
		record: o,
		select: r,
		reach: {
			remainingDepth: i ?? Infinity,
			hoisted: !1
		}
	}, c = await Hu({
		context: t,
		frontier: [s],
		shaping: a
	});
	return {
		root: o,
		recordsById: new Map([[o.id, s.record], ...c.flatMap((e) => [...e])])
	};
}
function Bu(e) {
	let { context: t, ref: n } = e;
	return n.id !== void 0 && n.tagName !== t.dialecteConfig.rootElementName;
}
async function Vu(e) {
	try {
		return await Z(e);
	} catch (e) {
		if (ye(e)?.key === "ELEMENT_TAGNAME_MISMATCH") return;
		throw e;
	}
}
async function Hu(e) {
	let { context: t, frontier: n, shaping: r } = e, i = n.filter((e) => Au({
		record: e.record,
		reach: e.reach,
		shaping: r
	})).map((e) => ({
		node: e,
		links: Mu({
			record: e.record,
			select: e.select,
			shaping: r
		})
	})), a = i.flatMap((e) => e.links);
	if (a.length === 0) return [];
	let o = await gl({
		context: t,
		links: a,
		known: /* @__PURE__ */ new Map()
	});
	return [o, ...await Hu({
		context: t,
		frontier: i.flatMap(({ node: e, links: t }) => Nu({
			record: e.record,
			children: t.flatMap((e) => {
				let t = o.get(e.id);
				return t ? [t] : [];
			}),
			select: e.select,
			shaping: r
		}).map((t) => ({
			...t,
			reach: ju({
				record: t.record,
				reach: e.reach,
				shaping: r
			})
		}))),
		shaping: r
	})];
}
function Uu(e) {
	let { recordsById: t, ref: n } = e, r = n.id === void 0 ? [...t.values()].find((e) => e.tagName === n.tagName) : t.get(n.id);
	return r?.tagName === n.tagName ? r : void 0;
}
async function Wu(e) {
	let { context: t, ref: n, options: r = {}, dialecteConfig: i } = e, { omit: a, unwrap: o, depth: s, expanded: c } = r, l = r.select, u = t.dialecteConfig.transparentElements ?? [], d = ul({
		dialecteConfig: t.dialecteConfig,
		tagNames: u
	}), f = o ? ul({
		dialecteConfig: t.dialecteConfig,
		tagNames: o
	}) : d, p = {
		compiledOmit: Tl({
			omit: a,
			dialecteConfig: t.dialecteConfig
		}),
		dialecteConfig: i,
		transparent: d,
		unwrapSet: f,
		expanded: c
	}, { root: m, recordsById: h } = await zu({
		context: t,
		ref: n,
		select: l,
		depth: s,
		shaping: p
	});
	N(m, {
		detail: "No record found for provided ref",
		key: "ELEMENT_NOT_FOUND"
	});
	let g = Gu({
		recordsById: h,
		record: m,
		select: l,
		shaping: p,
		reach: {
			remainingDepth: s ?? Infinity,
			hoisted: !1
		}
	});
	return kl({
		tree: f.size > 0 ? fl({
			tree: g,
			unwrapSet: f
		}) : g,
		childrenConfig: t.dialecteConfig.children,
		definition: t.dialecteConfig.definition
	});
}
function Gu(e) {
	let { recordsById: t, record: n, select: r, shaping: i, reach: a } = e;
	return Au({
		record: n,
		reach: a,
		shaping: i
	}) ? qe({
		record: n,
		tree: Nu({
			record: n,
			children: Mu({
				record: n,
				select: r,
				shaping: i
			}).flatMap((e) => {
				let n = t.get(e.id);
				return n ? [n] : [];
			}),
			select: r,
			shaping: i
		}).map((e) => Gu({
			recordsById: t,
			record: e.record,
			select: e.select,
			shaping: i,
			reach: ju({
				record: e.record,
				reach: a,
				shaping: i
			})
		}))
	}) : qe({ record: n });
}
async function Ku(e) {
	let { context: t, ref: n, ancestors: r = 0, depth: i, includeDeleted: a = !1 } = e;
	if (!n && i === void 0) return qu({
		context: t,
		includeDeleted: a
	});
	let o = e.siblings ?? !1, s = o === !0 || typeof o == "object" && !!o, c = typeof o == "object" && !!o && o.expand === !0, l = n ?? { tagName: t.dialecteConfig.rootElementName }, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), f = a ? Lc(t.stagedOperations.log) : void 0;
	function p(e) {
		if (f) for (let t of f.get(e) ?? []) d.has(t.id) || (d.set(t.id, t), p(t.id));
	}
	async function m(e, n) {
		if (u.set(e.id, e), p(e.id), !(i !== void 0 && n >= i)) for (let r of e.children) {
			let e = await Z({
				context: t,
				ref: I(r)
			});
			e && await m(e, n + 1);
		}
	}
	let h = await Z({
		context: t,
		ref: l
	});
	N(h, {
		key: "ELEMENT_NOT_FOUND",
		detail: "No record found for the provided ref"
	});
	let g = h.id;
	await m(h, 0);
	let _ = Math.max(r, +!!s);
	if (_ > 0) {
		let e = await Ml({
			context: t,
			ref: l,
			options: {
				depth: _,
				order: "bottom-up",
				unwrap: []
			}
		});
		for (let t of e) u.set(t.id, t), g = t.id;
		if (s) {
			let n = [h, ...e];
			for (let e = 0; e < n.length - 1; e++) {
				let r = n[e], i = n[e + 1];
				for (let e of i.children) {
					if (e.id === r.id) continue;
					let n = await Z({
						context: t,
						ref: I(e)
					});
					n && (c ? await m(n, 0) : u.set(n.id, n));
				}
			}
		}
	}
	return Ju({
		live: u,
		deletedById: d,
		rootId: g
	});
}
async function qu(e) {
	let { context: t, includeDeleted: n = !1 } = e, { live: r, deleted: i } = Ic({
		rawRecords: await _c({
			context: t,
			read: {
				member: "getByDocumentId",
				args: [t.documentId]
			}
		}),
		stagedOperations: t.stagedOperations,
		includeDeleted: n
	}), a;
	for (let e of r.values()) if (e.tagName === t.dialecteConfig.rootElementName) {
		a = e.id;
		break;
	}
	return N(a, {
		key: "ROOT_NOT_FOUND",
		detail: `No ${t.dialecteConfig.rootElementName} root element found in document`
	}), Ju({
		live: r,
		deletedById: new Map(i.map((e) => [e.id, e])),
		rootId: a
	});
}
function Ju(e) {
	let { live: t, deletedById: n, rootId: r } = e, i = new Set(t.keys()), a = Array.from(t.values()).map((e) => ({
		...e,
		children: e.children.filter((e) => i.has(e.id))
	})), o = new Set(n.keys());
	return {
		liveRecords: a,
		deletedRecords: Array.from(n.values()).map((e) => ({
			...e,
			children: e.children.filter((e) => o.has(e.id))
		})),
		rootId: r
	};
}
function Yu(e) {
	let { liveRecords: t, deletedRecords: n, rootId: r } = e, i = new Map(t.map((e) => [e.id, e])), a = new Map(n.map((e) => [e.id, e])), o = /* @__PURE__ */ new Map();
	for (let e of n) {
		let t = e.parent?.id;
		if (!t) continue;
		let n = o.get(t) ?? [];
		n.push(e), o.set(t, n);
	}
	let s = i.get(r);
	N(s, {
		key: "ROOT_NOT_FOUND",
		detail: `No record found for rootId "${r}"`
	});
	function c(e, t) {
		let n = t === "live" ? i : a, r = e.children.filter((e) => n.has(e.id)).map((e) => c(n.get(e.id), t)), s = t === "live" ? (o.get(e.id) ?? []).map((e) => c(e, "deleted")) : [];
		return qe({
			record: e,
			tree: [...r, ...s]
		});
	}
	return c(s, "live");
}
function Xu(e) {
	let { records: t, config: n, rootId: r, indent: i, declareNamespaces: a, includeXmlDeclaration: o, withDatabaseIds: s } = e, c = /* @__PURE__ */ new Map();
	for (let e of t) c.set(e.id, e);
	let l = r ? c.get(r) : Zu({
		records: t,
		config: n
	});
	N(l, {
		detail: r ? `No record found for rootId "${r}"` : `No ${n.rootElementName} root element found in records`,
		key: "EXPORT_ROOT_NOT_FOUND"
	});
	let u = Gr({
		config: n,
		documentRoot: l.tagName === n.rootElementName ? l : void 0,
		indent: i,
		declareNamespaces: a,
		includeXmlDeclaration: o,
		withDatabaseIds: s
	});
	Qu({
		writer: u,
		record: l,
		index: c,
		config: n
	});
	let d = u.take();
	return u.head() + d;
}
function Zu(e) {
	let { records: t, config: n } = e;
	return t.find((e) => jn({
		record: e,
		config: n
	}));
}
function Qu(e) {
	let { writer: t, record: n, index: r, config: i } = e;
	t.openElement({ record: n });
	let a = n.children.map(function(e) {
		let t = r.get(e.id);
		return N(t, {
			detail: `Parent '${n.tagName}' references non-existent child '${e.tagName}' (id: ${e.id})`,
			key: "EXPORT_ORPHAN_CHILD_REF",
			ref: {
				tagName: n.tagName,
				id: n.id
			}
		}), t;
	}), o = Ce({
		parentTagName: n.tagName,
		parentNamespaceUri: n.namespace.uri,
		children: a,
		childrenConfig: i.children,
		definition: i.definition
	});
	for (let e of o) Qu({
		writer: t,
		record: e,
		index: r,
		config: i
	});
	t.closeElement();
}
async function $u(e) {
	let { context: t, options: n = {} } = e, { ref: r, ancestors: i, siblings: a, depth: o, includeDeleted: s, omit: c, unwrap: l, as: u = "tree" } = n, d = await Ku({
		context: t,
		ref: r ? I(r) : void 0,
		ancestors: i,
		siblings: a,
		depth: o,
		includeDeleted: s
	});
	if (u === "xml") return td(t, d, n.declareNamespaces, n.includeXmlDeclaration);
	let f = ed(t, d, {
		omit: c,
		unwrap: l
	});
	return u === "tree" ? f : {
		tree: f,
		xmlString: td(t, d, n.declareNamespaces, n.includeXmlDeclaration)
	};
}
function ed(e, t, n) {
	let r = Yu(t);
	r = Ol({
		tree: r,
		omit: n.omit,
		dialecteConfig: e.dialecteConfig
	});
	let i = e.dialecteConfig.transparentElements, a = n.unwrap ?? (i?.length ? [...i] : void 0);
	return a?.length && (r = fl({
		tree: r,
		unwrapSet: ul({
			dialecteConfig: e.dialecteConfig,
			tagNames: a
		})
	})), r = kl({
		tree: r,
		childrenConfig: e.dialecteConfig.children,
		definition: e.dialecteConfig.definition
	}), r;
}
function td(e, t, n, r) {
	return Xu({
		records: t.liveRecords,
		config: e.dialecteConfig,
		rootId: t.rootId,
		declareNamespaces: n,
		includeXmlDeclaration: r
	});
}
var nd = class {
	constructor(e, t) {
		this.getContext = e, this.dialecteConfig = t;
	}
	async getRecord(e) {
		return Z({
			context: this.getContext(),
			ref: e
		});
	}
	async getDefinition(e) {
		return Ou({
			context: this.getContext(),
			ref: I(e)
		});
	}
	async getRecords(e) {
		return ol({
			context: this.getContext(),
			refs: e
		});
	}
	async getChild(e, t) {
		return ml({
			context: this.getContext(),
			ref: I(e),
			tagName: t
		});
	}
	async getChildren(e, t) {
		return Cl({
			context: this.getContext(),
			ref: I(e),
			tagName: t
		});
	}
	async getChildrenOfEach(e, t) {
		return _l({
			context: this.getContext(),
			refsOrRecords: e,
			tagName: t.tagName
		});
	}
	async getRecordsByTagName(e) {
		return nl({
			context: this.getContext(),
			tagName: e
		});
	}
	async getAttribute(e, t) {
		let n = e, { fullObject: r } = t;
		return r ? Tu({
			context: this.getContext(),
			ref: n,
			...t
		}) : wu({
			context: this.getContext(),
			ref: n,
			...t
		});
	}
	async getAttributes(e, t) {
		let n = e, { fullObject: r } = t || {};
		return r ? Du({
			context: this.getContext(),
			ref: n,
			...t
		}) : Eu({
			context: this.getContext(),
			ref: n,
			...t
		});
	}
	async getTree(e, t) {
		return Wu({
			context: this.getContext(),
			ref: I(e),
			options: t,
			dialecteConfig: this.dialecteConfig
		});
	}
	async getSnapshot(e) {
		return $u({
			context: this.getContext(),
			options: e
		});
	}
	async findDescendants(e) {
		let t = I(e), n = this.dialecteConfig.descendants[t.tagName] ?? [];
		return Cu({
			context: this.getContext(),
			ref: t,
			options: { collect: n }
		});
	}
	async findDescendantsOfEach(e) {
		return mu({
			context: this.getContext(),
			refsOrRecords: e
		});
	}
	async findAncestors(e) {
		return e ? Ml({
			context: this.getContext(),
			ref: I(e)
		}) : [];
	}
	async findAncestorsOfEach(e) {
		return Al({
			context: this.getContext(),
			refsOrRecords: e
		});
	}
	async findByAttributes(e) {
		return Rl({
			context: this.getContext(),
			tagName: e.tagName,
			attributes: e.attributes
		});
	}
};
function rd(e) {
	let { dialecteConfig: t, parent: n, tagName: r, xsiType: i, attribute: a } = e, { child: o, parentDefinition: s, definition: c } = ad(e), l = a === void 0 ? void 0 : fd({
		dialecteConfig: t,
		tagName: r,
		attribute: a
	});
	if (i !== void 0 && ud({
		dialecteConfig: t,
		value: i
	}) === void 0) return {
		kind: "refused",
		issue: dd(i)
	};
	if (c === void 0) return y;
	if (l === void 0) return sd(od({
		dialecteConfig: t,
		child: o,
		parent: n,
		parentDefinition: s,
		xsiType: i
	}) ?? c.textContent?.type);
	let { name: u, namespaceUri: f } = l;
	if (u === _e) return {
		kind: "xsiType",
		child: o,
		parentDefinition: s,
		parentRecord: n
	};
	if (f === T.uri) return y;
	let p = c.attributes.details[u];
	return p === void 0 ? re({
		wildcard: c.attributes.any,
		namespaceUri: f
	}) ? y : d("INVALID_ATTRIBUTE", {
		detail: `'${r}' under '${n.tagName}' declares no attribute '${u}'.`,
		ref: { tagName: r },
		meta: {
			parent: n.tagName,
			tagName: r,
			attribute: u
		}
	}) : sd(p.type);
}
function id(e) {
	let { dialecteConfig: t, target: n, value: r } = e;
	if (n.kind === "refused") return n.issue;
	if (n.kind === "xsiType") return ld({
		dialecteConfig: t,
		child: n.child,
		parentDefinition: n.parentDefinition,
		parentRecord: n.parentRecord,
		value: r
	});
	if (n.kind !== "datatype") return;
	let i = o({ dialecteConfig: t });
	return ve({
		value: r,
		type: n.type,
		namespaces: i,
		clarkNames: !0
	}).issue;
}
function ad(e) {
	let { dialecteConfig: t, parent: n, tagName: r, namespace: i, xsiType: a } = e, o = O({
		dialecteConfig: t,
		record: n
	}), s = {
		tagName: r,
		...i === void 0 ? {} : { namespace: i },
		parent: {
			id: n.id,
			tagName: n.tagName
		},
		attributes: a === void 0 ? [] : [{
			name: _e,
			value: a,
			namespace: T
		}]
	};
	return cd({
		dialecteConfig: t,
		parent: n,
		parentDefinition: o,
		tagName: r
	}), {
		child: s,
		parentDefinition: o,
		definition: O({
			dialecteConfig: t,
			record: s,
			parentDefinition: o,
			parentRecord: n
		})
	};
}
function od(e) {
	let { dialecteConfig: t, child: n, parent: r, parentDefinition: i, xsiType: a } = e;
	if (a === void 0) return;
	let o = ud({
		dialecteConfig: t,
		value: a
	});
	if (!(o === void 0 || o.namespace !== "http://www.w3.org/2001/XMLSchema") && _({
		dialecteConfig: t,
		record: {
			...n,
			attributes: []
		},
		parentDefinition: i,
		parentRecord: r,
		typeName: o.clark
	})) return { builtin: o.local };
}
function sd(e) {
	return e === void 0 ? y : {
		kind: "datatype",
		type: e
	};
}
function cd(e) {
	let { dialecteConfig: t, parent: n, parentDefinition: r, tagName: i } = e;
	r !== void 0 && (x({
		definition: r,
		parent: n,
		tagName: i,
		dialecteConfig: t
	}) || d("INVALID_PARENT_CHILD", {
		detail: `'${n.tagName}' cannot hold '${i}'.`,
		ref: {
			tagName: n.tagName,
			id: n.id
		},
		meta: {
			parent: n.tagName,
			tagName: i
		}
	}));
}
function ld(e) {
	let { dialecteConfig: t, child: n, parentDefinition: r, parentRecord: i, value: a } = e, o = ud({
		dialecteConfig: t,
		value: a
	})?.clark;
	if (o === void 0) return dd(a);
	let s = {
		...n,
		attributes: []
	};
	if (!_({
		dialecteConfig: t,
		record: s,
		parentDefinition: r,
		parentRecord: i,
		typeName: o
	})) return {
		reason: "datatype",
		actual: de({
			value: a,
			whiteSpace: "collapse"
		}),
		expected: ce({
			dialecteConfig: t,
			record: s,
			parentDefinition: r,
			parentRecord: i
		})
	};
}
function ud(e) {
	let { dialecteConfig: t, value: n } = e;
	return ie({
		value: n,
		namespaceOf: o({ dialecteConfig: t })
	});
}
function dd(e) {
	return {
		reason: "datatype",
		actual: de({
			value: e,
			whiteSpace: "collapse"
		}),
		expected: "QName"
	};
}
function fd(e) {
	let { dialecteConfig: t, tagName: n, attribute: r } = e, i = typeof r != "string", { name: a, namespace: o } = Be({
		dialecteConfig: t,
		attribute: i ? r : { name: r },
		tagName: n,
		authored: i
	});
	return {
		name: a,
		namespaceUri: o?.prefix ? o.uri : ""
	};
}
var pd = class {
	constructor(e, t) {
		this.getContext = e, this.dialecteConfig = t;
	}
	async value(e) {
		let { tagName: t, xsiType: n, attribute: r, value: i } = e, a = this.getContext(), o = this.dialecteConfig, s = I(e.parent), c = await Z({
			context: a,
			ref: s
		});
		return N(c, {
			key: "ELEMENT_NOT_FOUND",
			detail: `validate.value: parent '${s.tagName}' not found`,
			ref: s
		}), id({
			dialecteConfig: o,
			target: rd({
				dialecteConfig: o,
				parent: c,
				tagName: t,
				xsiType: n,
				attribute: r
			}),
			value: i
		});
	}
}, md = class {
	constructor(e) {
		this.kind = "query";
		let { store: t, dialecteConfig: n, documentId: r, perf: i = Cn, reads: a = { kind: "none" } } = e;
		this.store = t, this.dialecteConfig = n, this.documentId = r, this._perf = i, this.reads = a;
	}
	get perf() {
		return this._perf;
	}
	get any() {
		return this._any ??= new nd(() => this.context, this.dialecteConfig);
	}
	get validate() {
		return this._validate ??= new pd(() => this.context, this.dialecteConfig);
	}
	getOperations() {
		return dc();
	}
	get context() {
		let { reads: e } = this;
		return {
			kind: "query",
			readScope: e.kind === "scoped" && !e.scope.closed ? e.scope : void 0,
			store: this.store,
			dialecteConfig: this.dialecteConfig,
			documentId: this.documentId,
			recordCache: void 0,
			stagedOperations: this.getOperations(),
			progress: uc,
			perf: this.perf
		};
	}
	readScoped(e) {
		let { reads: t } = this;
		if (t.kind === "none" || t.kind === "scoped" && !t.scope.closed) return e(this);
		let n = t.open(), r = n.reads;
		return Ks({
			run: () => e(n),
			close: function() {
				r.kind === "scoped" && (r.scope.closed = !0);
			}
		});
	}
	async getDocumentInfo() {
		let e = await this.store.getDocument(this.documentId);
		return N(e, {
			key: "DOCUMENT_NOT_REGISTERED",
			detail: `Expected document id: ${this.documentId}`
		}), e;
	}
	async getRoot() {
		return this.readScoped(async (e) => {
			let t = await Z({
				context: e.context,
				ref: { tagName: this.dialecteConfig.rootElementName }
			});
			return N(t, {
				key: "ROOT_NOT_FOUND",
				detail: `Expected tag name: ${this.dialecteConfig.rootElementName}`
			}), t;
		});
	}
	async getRecord(e) {
		return this.readScoped((t) => Z({
			context: t.context,
			ref: I(e)
		}));
	}
	async getDefinition(e) {
		return this.readScoped((t) => Ou({
			context: t.context,
			ref: I(e)
		}));
	}
	async getRecords(e) {
		let t = e.map((e) => I(e));
		return this.readScoped((e) => ol({
			context: e.context,
			refs: t
		}));
	}
	async getChild(e, t) {
		if (e) return this.readScoped((n) => ml({
			context: n.context,
			ref: I(e),
			tagName: t
		}));
	}
	async getChildren(e, t) {
		return e ? this.readScoped((n) => Cl({
			context: n.context,
			ref: I(e),
			tagName: t
		})) : [];
	}
	async getChildrenOfEach(e, t) {
		return this.readScoped((n) => _l({
			context: n.context,
			refsOrRecords: e,
			tagName: t.tagName
		}));
	}
	async getRecordsByTagName(e) {
		return this.readScoped((t) => nl({
			context: t.context,
			tagName: e
		}));
	}
	async findDescendants(e, t) {
		let n = I(e), r = t ?? { collect: this.dialecteConfig.descendants[n.tagName] ?? [] };
		return this.readScoped((e) => Cu({
			context: e.context,
			ref: n,
			options: r
		}));
	}
	async findDescendantsOfEach(e, t) {
		return this.readScoped((n) => mu({
			context: n.context,
			refsOrRecords: e,
			options: t
		}));
	}
	async findAncestors(e, t) {
		return e ? this.readScoped((n) => Ml({
			context: n.context,
			ref: I(e),
			options: t
		})) : [];
	}
	async findAncestorsOfEach(e, t) {
		return this.readScoped((n) => Al({
			context: n.context,
			refsOrRecords: e,
			options: t
		}));
	}
	async getTree(e, t) {
		return this.readScoped((n) => Wu({
			context: n.context,
			ref: I(e),
			options: t,
			dialecteConfig: this.dialecteConfig
		}));
	}
	async getSnapshot(e) {
		return this.readScoped((t) => $u({
			context: t.context,
			options: e
		}));
	}
	async getAttribute(e, t) {
		let { fullObject: n } = t;
		return this.readScoped((r) => n ? Tu({
			context: r.context,
			ref: e,
			...t
		}) : wu({
			context: r.context,
			ref: e,
			...t
		}));
	}
	async getAttributes(e, t) {
		let { fullObject: n } = t || {};
		return this.readScoped((r) => n ? Du({
			context: r.context,
			ref: e,
			...t
		}) : Eu({
			context: r.context,
			ref: e,
			...t
		}));
	}
	async findByAttributes(e) {
		return this.readScoped((t) => Rl({
			context: t.context,
			...e
		}));
	}
};
async function hd(e) {
	let { context: t, definition: n, parent: r, child: i } = e, { dialecteConfig: a } = t, { tagName: o, namespaceUri: s } = i;
	if (n === void 0 || !ee({
		dialecteConfig: a,
		definition: n,
		tagName: o,
		namespaceUri: s
	})) return;
	let c = v({ definition: n })[o]?.max;
	if (c === void 0) return;
	let l = r.children.filter(function(e) {
		return e.tagName === o && e.id !== i.id;
	});
	if (l.length < c) return;
	let u = (await ol({
		context: t,
		refs: l
	})).filter(function(e) {
		return e !== void 0 && ee({
			dialecteConfig: a,
			definition: n,
			tagName: o,
			namespaceUri: e.namespace.uri
		});
	}).length;
	N(u < c, {
		detail: `${r.tagName} may hold at most ${c} ${o} and already holds ${u}`,
		key: "MAX_OCCURRENCES_REACHED",
		ref: {
			tagName: r.tagName,
			id: r.id
		}
	});
}
function gd(e) {
	let { dialecteConfig: t, parent: n, tagName: r, namespaceUri: i } = e, a = O({
		dialecteConfig: t,
		record: n
	});
	return N(a === void 0 ? !k({
		dialecteConfig: t,
		tagName: r,
		namespaceUri: i
	}) : be({
		dialecteConfig: t,
		definition: a,
		parent: n,
		tagName: r,
		namespaceUri: i
	}), {
		detail: `${n.tagName} may not hold ${r}`,
		key: "INVALID_PARENT_CHILD",
		ref: {
			tagName: n.tagName,
			id: n.id
		}
	}), a;
}
function _d(e) {
	let { context: t, status: n, record: r, oldRecord: i, newRecord: a } = e, o, s, c;
	if (r && (o = We(r)), i && (s = We(i)), a && (c = We(a)), n === "created") {
		N(o, {
			detail: "Record is required for created",
			key: "ELEMENT_NOT_FOUND"
		}), Br({ record: o });
		let e = {
			status: n,
			oldRecord: void 0,
			newRecord: o
		};
		fc({
			stagedOperations: t.stagedOperations,
			operation: e
		});
	} else if (n === "updated") {
		N(s && c, {
			detail: "Old record and new record are required for updated",
			key: "ELEMENT_NOT_FOUND"
		}), Br({ record: c });
		let e = {
			status: n,
			oldRecord: s,
			newRecord: c
		};
		fc({
			stagedOperations: t.stagedOperations,
			operation: e
		});
	} else if (n === "deleted" && o) {
		N(o, {
			detail: "Record is required for deleted",
			key: "ELEMENT_NOT_FOUND"
		});
		let e = {
			status: n,
			oldRecord: o,
			newRecord: void 0
		};
		fc({
			stagedOperations: t.stagedOperations,
			operation: e
		});
	}
}
function vd(e) {
	let { context: t, operations: n } = e;
	for (let e of n) switch (e.status) {
		case "created":
			_d({
				context: t,
				status: "created",
				record: e.newRecord
			});
			break;
		case "updated":
			_d({
				context: t,
				status: "updated",
				oldRecord: e.oldRecord,
				newRecord: e.newRecord
			});
			break;
		case "deleted": _d({
			context: t,
			status: "deleted",
			record: e.oldRecord
		});
	}
}
async function yd(e) {
	let { dialecteConfig: t, hooks: n, context: r, query: i, parentRef: a, params: o, copiesStoredValues: s = !1 } = e, { id: c, tagName: l, attributes: u, namespace: d, value: f } = o;
	xd({
		dialecteConfig: t,
		attributes: u,
		tagName: l
	});
	let p = await Z({
		context: r,
		ref: a
	});
	N(p, {
		detail: "Parent record not found",
		key: "ELEMENT_NOT_FOUND",
		ref: a
	});
	let m = L({
		dialecteConfig: t,
		hooks: n,
		record: {
			id: c ?? crypto.randomUUID(),
			tagName: l,
			attributes: u,
			namespace: d,
			value: f,
			parent: {
				id: p.id,
				tagName: p.tagName
			},
			children: []
		}
	});
	if (bd({
		dialecteConfig: t,
		record: m,
		copiesStoredValues: s
	}), !s) {
		let e = {
			tagName: m.tagName,
			namespaceUri: m.namespace.uri
		};
		await hd({
			context: r,
			definition: gd({
				dialecteConfig: t,
				parent: p,
				...e
			}),
			parent: p,
			child: e
		});
	}
	_d({
		context: r,
		status: "created",
		record: m
	});
	let h = {
		...p,
		children: [...p.children, {
			id: m.id,
			tagName: m.tagName
		}]
	};
	return _d({
		context: r,
		status: "updated",
		oldRecord: p,
		newRecord: h
	}), n?.afterCreated && vd({
		context: r,
		operations: await n.afterCreated({
			childRecord: m,
			parentRecord: h,
			query: i
		})
	}), m;
}
function bd(e) {
	let { dialecteConfig: t, record: n, copiesStoredValues: r } = e;
	Qe({
		dialecteConfig: t,
		record: n,
		attributes: n.attributes
	}), r || (we({
		dialecteConfig: t,
		record: n
	}), Ie({
		dialecteConfig: t,
		record: n
	})), $e({
		dialecteConfig: t,
		record: n
	});
}
function xd(e) {
	let { dialecteConfig: t, attributes: n, tagName: r } = e;
	if (n && Array.isArray(n)) for (let e of n) Be({
		dialecteConfig: t,
		attribute: e,
		tagName: r,
		authored: !0
	});
}
async function Sd(e) {
	let { dialecteConfig: t, hooks: n, context: r, query: i, parentRef: a, record: o } = e, s = [];
	r.perf.start("core::deepClone"), r.perf.start("core::deepClone::countNodes");
	let c = Cd(o);
	r.perf.stop("core::deepClone::countNodes");
	let l = await r.progress.runInPlan({
		plan: { steps: c },
		run: () => wd({
			dialecteConfig: t,
			hooks: n,
			context: r,
			query: i,
			parentRef: a,
			record: o,
			mappings: s
		})
	});
	return r.perf.stop("core::deepClone"), {
		record: l,
		mappings: s
	};
}
function Cd(e) {
	let t = 1;
	for (let n of e.tree) t += Cd(n);
	return t;
}
async function wd(e) {
	let { dialecteConfig: t, hooks: n, context: r, query: i, parentRef: a, record: o, mappings: s } = e, c = !0, l = o;
	if (n?.beforeClone) {
		let e = n.beforeClone({ record: o });
		c = e.shouldBeCloned, l = e.transformedRecord;
	}
	if (!c) return l;
	let u = await yd({
		dialecteConfig: t,
		hooks: n,
		context: r,
		query: i,
		parentRef: a,
		params: {
			tagName: l.tagName,
			namespace: l.namespace,
			attributes: l.attributes,
			value: l.value
		},
		copiesStoredValues: !0
	}), d = I(o);
	s.push({
		source: Object.assign(d, { attributes: [...o.attributes] }),
		target: I(u)
	}), r.progress.nextStep();
	for (let e of l.tree) await wd({
		dialecteConfig: t,
		hooks: n,
		context: r,
		query: i,
		parentRef: I(u),
		record: e,
		mappings: s
	});
	return u;
}
async function Td(e) {
	let { hooks: t, context: n, query: r, ref: i } = e, a = await Z({
		context: n,
		ref: i
	});
	N(a, {
		detail: `Record not found (tagName=${i.tagName}, id=${i.id})`,
		key: "ELEMENT_NOT_FOUND",
		ref: i
	}), N(a.parent, {
		detail: "Cannot delete root element",
		key: "PROTECTED_ROOT"
	}), t?.beforeDelete && vd({
		context: n,
		operations: await t.beforeDelete({
			record: a,
			query: r
		})
	}), await Ed({
		context: n,
		record: a
	}), _d({
		context: n,
		status: "deleted",
		record: a
	});
	let o = await Z({
		context: n,
		ref: I(a.parent)
	});
	N(o, {
		detail: `Parent record not found (tagName=${a.parent.tagName}, id=${a.parent.id})`,
		key: "ELEMENT_NOT_FOUND"
	});
	let s = {
		...o,
		children: o.children.filter((e) => e.id !== a.id)
	};
	return _d({
		context: n,
		status: "updated",
		oldRecord: o,
		newRecord: s
	}), t?.afterDelete && vd({
		context: n,
		operations: await t.afterDelete({
			record: a,
			parentRecord: s,
			query: r
		})
	}), s;
}
async function Ed(e) {
	let { context: t, record: n } = e;
	for (let e of n.children) {
		let n = await Z({
			context: t,
			ref: I(e)
		});
		n && (n.children.length > 0 && await Ed({
			context: t,
			record: n
		}), _d({
			context: t,
			status: "deleted",
			record: n
		}));
	}
}
async function Dd(e) {
	let { dialecteConfig: t, hooks: n, context: r, query: i, parentRef: a, params: o } = e, s = Od(o.attributes), c = await Cl({
		context: r,
		ref: a,
		tagName: o.tagName
	});
	if (c.length === 0) return yd({
		dialecteConfig: t,
		hooks: n,
		context: r,
		query: i,
		parentRef: a,
		params: o
	});
	let l = await kd({
		dialecteConfig: t,
		context: r,
		parentRef: a,
		childParams: o
	});
	if (s === void 0 && o.id !== void 0) {
		let e = c.find((e) => e.id === o.id);
		if (N(e === void 0 || l === void 0 || e.namespace.uri === l, {
			detail: `${o.tagName} '${o.id}' is held in ${e?.namespace.uri}, not ${l}`,
			key: "INVALID_PARENT_CHILD",
			ref: a
		}), e) return e;
	}
	let u = l === void 0 ? c : c.filter((e) => e.namespace.uri === l);
	return (s ? u.find((e) => Hl({
		dialecteConfig: t,
		record: e,
		attributeFilter: s
	})) : o.id === void 0 ? u[0] : void 0) || yd({
		dialecteConfig: t,
		hooks: n,
		context: r,
		query: i,
		parentRef: a,
		params: o
	});
}
function Od(e) {
	if (!e) return;
	let t = Array.isArray(e) ? Object.fromEntries(e.map((e) => [e.name, e.value])) : e;
	return Object.values(t).some((e) => e !== void 0 && e !== "") ? t : void 0;
}
async function kd(e) {
	let { dialecteConfig: t, context: n, parentRef: r, childParams: i } = e, { tagName: a, namespace: o } = i;
	if (!Object.hasOwn(t.definition, a)) return o?.uri;
	let s = await Z({
		context: n,
		ref: r
	});
	return w({
		dialecteConfig: t,
		tagName: a,
		namespace: o,
		definition: s === void 0 ? void 0 : O({
			dialecteConfig: t,
			record: {
				tagName: a,
				parent: {
					id: s.id,
					tagName: s.tagName
				},
				attributes: []
			}
		})
	})?.uri;
}
async function Ad(e) {
	let { context: t, ref: n, parentRef: r, beforeRef: i } = e, [a, o] = await ol({
		context: t,
		refs: [n, r]
	});
	N(a, {
		detail: `Record to move not found (tagName=${n.tagName}, id=${n.id})`,
		key: "ELEMENT_NOT_FOUND",
		ref: n
	}), N(a.parent, {
		detail: "Cannot move the root element",
		key: "PROTECTED_ROOT"
	}), N(o, {
		detail: `New parent not found (tagName=${r.tagName}, id=${r.id})`,
		key: "ELEMENT_NOT_FOUND",
		ref: r
	});
	let s = await jd({
		context: t,
		record: a,
		newParent: o
	});
	await Nd({
		context: t,
		record: a,
		newParent: o
	});
	let c = s ? await Md({
		context: t,
		record: a,
		newParent: o
	}) : void 0;
	Pd({
		record: a,
		newParent: o,
		beforeRef: i,
		kind: c
	});
	let l = We(a), u = o.id === a.parent.id;
	if (u && i?.id === a.id) return l;
	let d = Fd({
		record: a,
		newParent: o,
		beforeRef: i,
		kind: c
	});
	if (u) return Id({
		kind: c,
		left: d,
		right: o.children
	}) || vd({
		context: t,
		operations: [Rd({
			record: o,
			change: { children: d }
		})]
	}), l;
	let f = await Z({
		context: t,
		ref: I(a.parent)
	});
	N(f, {
		detail: `Parent of the moved record not found (tagName=${a.parent.tagName}, id=${a.parent.id})`,
		key: "ELEMENT_NOT_FOUND"
	});
	let p = {
		id: o.id,
		tagName: o.tagName
	};
	return vd({
		context: t,
		operations: [
			Rd({
				record: a,
				change: { parent: p }
			}),
			Rd({
				record: f,
				change: { children: f.children.filter((e) => e.id !== a.id) }
			}),
			Rd({
				record: o,
				change: { children: d }
			})
		]
	}), {
		...l,
		parent: p
	};
}
async function jd(e) {
	let { context: t, record: n, newParent: r } = e, i = gd({
		dialecteConfig: t.dialecteConfig,
		parent: r,
		tagName: n.tagName,
		namespaceUri: n.namespace.uri
	});
	return await hd({
		context: t,
		definition: i,
		parent: r,
		child: {
			id: n.id,
			tagName: n.tagName,
			namespaceUri: n.namespace.uri
		}
	}), i !== void 0 && ee({
		dialecteConfig: t.dialecteConfig,
		definition: i,
		tagName: n.tagName,
		namespaceUri: n.namespace.uri
	});
}
async function Md(e) {
	let { context: t, record: n, newParent: r } = e, i = r.children.filter(function(e) {
		return e.tagName === n.tagName && e.id !== n.id;
	});
	if (i.length === 0) return /* @__PURE__ */ new Set([n.id]);
	let a = await ol({
		context: t,
		refs: i
	}), o = [];
	for (let e of a) e !== void 0 && ze({
		left: e,
		right: n
	}) && o.push(e.id);
	return /* @__PURE__ */ new Set([n.id, ...o]);
}
async function Nd(e) {
	let { context: t, record: n, newParent: r } = e;
	r.id !== n.parent?.id && N(!(r.id === n.id || (await Ml({
		context: t,
		ref: I(r),
		options: { unwrap: [] }
	})).some((e) => e.id === n.id)), {
		detail: `Cannot move ${n.tagName} under itself or one of its descendants (${r.tagName} ${r.id})`,
		key: "MOVE_INTO_OWN_SUBTREE",
		ref: {
			tagName: n.tagName,
			id: n.id
		}
	});
}
function Pd(e) {
	let { record: t, newParent: n, beforeRef: r, kind: i } = e;
	r !== void 0 && N(n.children.some((e) => e.id === r.id && e.tagName === r.tagName) && (i === void 0 || r.tagName === t.tagName && r.id !== void 0 && i.has(r.id)), {
		detail: `${r.tagName} ${r.id} is no ${t.tagName} child of ${n.tagName} ${n.id}`,
		key: "MOVE_BEFORE_NOT_SIBLING",
		ref: {
			tagName: r.tagName,
			id: r.id
		}
	});
}
function Fd(e) {
	let { record: t, newParent: n, beforeRef: r, kind: i } = e, a = n.children.filter((e) => e.id !== t.id), o = a.findLastIndex((e) => i === void 0 ? e.tagName === t.tagName : i.has(e.id)), s = o === -1 ? a.length : o + 1, c = r === void 0 ? s : a.findIndex((e) => e.id === r.id), l = {
		id: t.id,
		tagName: t.tagName
	};
	return [
		...a.slice(0, c),
		l,
		...a.slice(c)
	];
}
function Id(e) {
	let { kind: t, left: n, right: r } = e, i = Ld({
		kind: t,
		children: n
	}), a = Ld({
		kind: t,
		children: r
	});
	return i.length === a.length && i.every((e, t) => e === a[t]);
}
function Ld(e) {
	let { kind: t, children: n } = e;
	return n.filter((e) => t === void 0 || t.has(e.id)).map((e) => e.id);
}
function Rd(e) {
	let { record: t, change: n } = e;
	return {
		status: "updated",
		oldRecord: t,
		newRecord: {
			...t,
			...n
		}
	};
}
async function zd(t) {
	let { dialecteConfig: n, hooks: r, context: i, query: a, ref: o, params: s } = t, { attributes: c, value: l } = s, u = await Z({
		context: i,
		ref: o
	});
	N(u, {
		detail: `Record not found (tagName=${o.tagName}, id=${o.id})`,
		key: "ELEMENT_NOT_FOUND",
		ref: o
	});
	let d = c ? Je({
		dialecteConfig: n,
		tagName: u.tagName,
		attributes: c,
		stored: u.attributes
	}) : [], f = u.attributes;
	c && (f = [...u.attributes.filter((e) => !d.some((t) => t.name === e.name)), ...d].filter((e) => e.value !== void 0 && e.value !== null), Qe({
		dialecteConfig: n,
		record: {
			...u,
			attributes: f
		},
		attributes: d
	}));
	let p = d.some(e), m = L({
		dialecteConfig: n,
		hooks: r,
		record: {
			...u,
			attributes: f,
			value: l === void 0 ? u.value : l
		}
	});
	return Ie({
		dialecteConfig: n,
		record: m,
		authored: {
			attributes: new Set(d.map((e) => e.name)),
			text: l !== void 0
		}
	}), p && (we({
		dialecteConfig: n,
		record: m
	}), $e({
		dialecteConfig: n,
		record: m
	}), et({
		dialecteConfig: n,
		merged: f,
		record: m
	})), Bd(u, m) || (_d({
		context: i,
		status: "updated",
		oldRecord: u,
		newRecord: m
	}), r?.afterUpdated && vd({
		context: i,
		operations: await r.afterUpdated({
			oldRecord: u,
			newRecord: m,
			query: a
		})
	})), m;
}
function Bd(e, t) {
	return e.value !== t.value || e.attributes.length !== t.attributes.length ? !1 : e.attributes.every((e, n) => Vd(e, t.attributes[n]));
}
function Vd(e, t) {
	return e.name === t.name && e.value === t.value && e.namespace?.uri === t.namespace?.uri && e.namespace?.prefix === t.namespace?.prefix;
}
var Hd = class extends nd {
	constructor(e, t, n, r) {
		super(e, t), this.hooks = n, this.query = r;
	}
	async addChild(e, t) {
		return yd({
			context: this.getContext(),
			parentRef: I(e),
			params: {
				id: t.id,
				tagName: t.tagName,
				attributes: t.attributes,
				namespace: t.namespace,
				value: t.value
			},
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			query: this.query
		});
	}
	async ensureChild(e, t) {
		return Dd({
			context: this.getContext(),
			parentRef: I(e),
			params: {
				id: t.id,
				tagName: t.tagName,
				attributes: t.attributes,
				namespace: t.namespace,
				value: t.value
			},
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			query: this.query
		});
	}
	async update(e, t) {
		return zd({
			context: this.getContext(),
			ref: I(e),
			params: {
				attributes: t.attributes,
				value: t.value
			},
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			query: this.query
		});
	}
	async delete(e) {
		return Td({
			context: this.getContext(),
			ref: I(e),
			hooks: this.hooks,
			query: this.query
		});
	}
	async move(e, t) {
		return Ad({
			context: this.getContext(),
			ref: I(e),
			parentRef: I(t.parent),
			beforeRef: t.before === void 0 ? void 0 : I(t.before)
		});
	}
	async deepClone(e, t) {
		return await Sd({
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			context: this.getContext(),
			query: this.query,
			parentRef: I(e),
			record: t
		});
	}
};
async function Ud(e) {
	let { hooks: t, context: n, query: r, reporting: i } = e, a = /* @__PURE__ */ new Map();
	if (!t?.beforeCommit) return a;
	let o = !0;
	function s(e) {
		let { key: t, value: n } = e;
		o || d("ASSERTION_FAILED", { detail: `beforeCommit reported "${t.name}" after it settled` }), a.has(t) && d("ASSERTION_FAILED", { detail: `beforeCommit reported "${t.name}" twice` }), a.set(t, n);
	}
	try {
		vd({
			context: n,
			operations: await t.beforeCommit({
				operations: n.stagedOperations.log,
				query: r,
				...i ? { reportToCaller: s } : {}
			})
		});
	} finally {
		o = !1;
	}
	return a;
}
function Wd(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = (n.status === "deleted" ? n.oldRecord : n.newRecord).id, r = t.get(e);
		r ? r.status === "created" ? n.status === "updated" ? t.set(e, {
			status: "created",
			oldRecord: void 0,
			newRecord: n.newRecord
		}) : n.status === "deleted" && t.delete(e) : r.status === "updated" && (n.status === "updated" ? t.set(e, {
			status: "updated",
			oldRecord: r.oldRecord,
			newRecord: n.newRecord
		}) : n.status === "deleted" && t.set(e, {
			status: "deleted",
			oldRecord: r.oldRecord,
			newRecord: void 0
		})) : t.set(e, n);
	}
	let n = Array.from(t.values());
	return {
		creates: n.filter((e) => e.status === "created"),
		updates: n.filter((e) => e.status === "updated"),
		deletes: n.filter((e) => e.status === "deleted")
	};
}
function Gd(e) {
	return ye(e.thrown)?.key === "STORE_CONNECTION_LOST";
}
function Kd(e) {
	let t = ye(e.thrown);
	return t?.key === "STORE_CONNECTION_LOST" && t.meta?.outcome === "not-applied";
}
function qd() {}
async function Jd(e) {
	let { store: t, writeId: n } = e;
	try {
		return await t.getWriteOutcome({ writeId: n });
	} catch {
		return "unknown";
	}
}
function Yd(e) {
	let { thrown: t, writeId: n, outcome: r, meta: i } = e, a = ye(t);
	return f("STORE_CONNECTION_LOST", {
		detail: `${a?.detail ?? "The connection was lost"} - the write's outcome: ${r}`,
		meta: {
			...a?.meta,
			...i,
			writeId: n,
			outcome: r
		},
		cause: t instanceof Error ? t : void 0
	});
}
async function Xd(e) {
	let { writeId: t, stagedOperations: n, store: r, documentId: i, documentState: a, progress: o, perf: s = Cn } = e;
	s.start("core::commit"), s.start("core::commit::merge");
	let { creates: c, updates: l, deletes: u } = Wd(n);
	s.stop("core::commit::merge");
	let d = {
		creates: c.map((e) => e.newRecord),
		updates: l.map((e) => e.newRecord),
		deletes: u.map((e) => Si(e.oldRecord))
	}, f = c.length + l.length + u.length;
	a.loading = !0;
	let p;
	try {
		p = await o.runInPlan({
			plan: { steps: f },
			run: () => Zd({
				writeId: t,
				store: r,
				documentId: i,
				documentState: a,
				progress: o,
				perf: s,
				writes: d
			})
		});
	} finally {
		s.stop("core::commit");
	}
	return {
		changes: bi(d),
		version: p?.version
	};
}
async function Zd(e) {
	let { writeId: t, store: n, documentId: r, documentState: i, progress: a, perf: o, writes: s } = e, c = 0;
	function l(e) {
		for (; c < e;) a.nextStep(), c++;
	}
	let u;
	try {
		o.count("core::store::commit"), o.start("core::store::commit");
		try {
			u = await n.commit({
				documentId: r,
				writeId: t,
				creates: s.creates,
				updates: s.updates,
				deletes: s.deletes,
				onProgress: (e) => {
					l(e);
				}
			});
		} catch (e) {
			if (!Gd({ thrown: e })) throw e;
			let r = await Jd({
				store: n,
				writeId: t
			});
			if (r !== "applied") throw Yd({
				thrown: e,
				writeId: t,
				outcome: r
			});
		}
		o.stop("core::store::commit");
	} catch (e) {
		throw i.loading = !1, e;
	}
	return i.lastUpdate = Date.now(), u;
}
var Qd = class extends md {
	constructor(e) {
		let { store: t, dialecteConfig: n, documentId: r, documentActivity: i, hooks: a, perf: o, signalStateChange: s } = e;
		super({
			store: t,
			dialecteConfig: n,
			documentId: r,
			perf: o ?? Cn,
			reads: { kind: "none" }
		}), this.stagedOperations = dc(), this.readCache = Bc(), this.stagingFinished = !1, this.kind = "transaction", this.documentActivity = i, this.hooks = a, this.readEpoch = e.readEpoch, this.progressReporter = nc(i, s ?? function() {});
	}
	get progress() {
		return this.progressReporter;
	}
	get any() {
		return this._anyTx ??= new Hd(() => this.context, this.dialecteConfig, this.hooks, this);
	}
	getOperations() {
		return this.stagedOperations;
	}
	get context() {
		return Hc({
			cache: this.readCache,
			readEpoch: this.readEpoch
		}) && this.perf.count(zc.dropped), {
			kind: "transaction",
			store: this.store,
			dialecteConfig: this.dialecteConfig,
			documentId: this.documentId,
			recordCache: this.readCache.records,
			readCache: this.readCache,
			stagedOperations: this.stagedOperations,
			progress: this.progressReporter,
			perf: this.perf
		};
	}
	async addChild(e, t) {
		return yd({
			context: this.context,
			parentRef: I(e),
			params: t,
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			query: this
		});
	}
	async ensureChild(e, t) {
		return Dd({
			context: this.context,
			parentRef: I(e),
			params: t,
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			query: this
		});
	}
	async update(e, t) {
		return zd({
			context: this.context,
			ref: I(e),
			params: t,
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			query: this
		});
	}
	async delete(e) {
		return Td({
			context: this.context,
			ref: I(e),
			hooks: this.hooks,
			query: this
		});
	}
	async move(e, t) {
		return Ad({
			context: this.context,
			ref: I(e),
			parentRef: I(t.parent),
			beforeRef: t.before === void 0 ? void 0 : I(t.before)
		});
	}
	async deepClone(e, t) {
		return Sd({
			dialecteConfig: this.dialecteConfig,
			hooks: this.hooks,
			context: this.context,
			parentRef: I(e),
			record: t,
			query: this
		});
	}
	async finishStaging(e) {
		return this.stagingFinished ? /* @__PURE__ */ new Map() : (this.stagingFinished = !0, Ud({
			hooks: this.hooks,
			context: this.context,
			query: this,
			reporting: e.reporting
		}));
	}
	getStagedOperations() {
		return this.stagedOperations.log;
	}
	clearStagedOperations() {
		this.stagedOperations = dc();
	}
	clearRecordCache() {
		Vc({ cache: this.readCache });
	}
	async commit(e) {
		return Xd({
			writeId: e.writeId,
			stagedOperations: this.stagedOperations.log,
			store: this.store,
			documentId: this.documentId,
			documentState: this.documentActivity,
			progress: this.progressReporter,
			perf: this.perf
		});
	}
};
function $d(e) {
	return e.kind === "transaction";
}
function ef(e) {
	let { creates: t, updates: n, deletes: r } = Wd(e), i = /* @__PURE__ */ new Map();
	for (let e of [
		...t,
		...n,
		...r
	]) {
		let { tagName: t } = e.status === "deleted" ? e.oldRecord : e.newRecord, n = i.get(t) ?? {
			created: 0,
			updated: 0,
			deleted: 0
		};
		n[e.status] += 1, i.set(t, n);
	}
	return {
		creates: t.length,
		updates: n.length,
		deletes: r.length,
		byTag: Object.fromEntries([...i].sort(([e], [t]) => e.localeCompare(t)))
	};
}
var tf = class e {
	constructor(e) {
		this.runtime = { activeTransactions: 0 };
		let { store: t, config: n, documentId: r, extensions: i, hooks: a, project: o } = e;
		this.projectWiring = o, this.store = t, this.config = n, this.documentId = r, this.hooks = a, this.extensionsRegistry = i, this.state = o.state, this.channelName = o.channelName, this.broadcast = o.broadcast, this.refreshHistoryStatus = o.refreshHistoryStatus, this.perf = o.perf, this.subscribe = o.subscribeState, this.signalStateChange = o.signalStateChange, this.startWrite = o.startWrite, this.voidReadScopes = o.voidReadScopes, this.readEpoch = o.readEpoch;
	}
	extend(t) {
		let n = tc({
			base: this.extensionsRegistry,
			modules: t
		}), r = new e({
			store: this.store,
			config: this.config,
			documentId: this.documentId,
			extensions: n,
			hooks: this.hooks,
			project: this.projectWiring
		});
		return r.runtime = this.runtime, r;
	}
	buildQuery(e) {
		let t = new md({
			store: this.store,
			dialecteConfig: this.config,
			documentId: this.documentId,
			perf: this.perf,
			reads: e.reads
		}), n = Ys({
			modules: this.extensionsRegistry?.query,
			target: t
		});
		return Object.assign(t, n);
	}
	scopedQuery() {
		let e = Gs({
			documentId: this.documentId,
			epochOf: this.readEpoch
		});
		return this.buildQuery({ reads: {
			kind: "scoped",
			scope: e,
			open: () => this.scopedQuery()
		} });
	}
	get query() {
		return typeof this.store.readVersioned == "function" ? this.buildQuery({ reads: {
			kind: "opens",
			open: () => this.scopedQuery()
		} }) : this.buildQuery({ reads: { kind: "none" } });
	}
	makeTransaction() {
		let e = new Qd({
			store: this.store,
			dialecteConfig: this.config,
			documentId: this.documentId,
			documentActivity: this.state,
			hooks: this.hooks,
			perf: this.perf,
			signalStateChange: this.signalStateChange,
			readEpoch: this.readEpoch
		}), t = Ys({
			modules: this.extensionsRegistry?.query,
			target: e
		}), n = Ys({
			modules: this.extensionsRegistry?.transaction,
			target: e
		}), r = {};
		for (let [e, n] of Object.entries(t)) r[e] = {
			...r[e],
			...n
		};
		for (let [e, t] of Object.entries(n)) r[e] = {
			...r[e],
			...t
		};
		return Object.assign(e, r);
	}
	async transaction(e, t) {
		this.assertNoActiveTransaction();
		let n = this.startWrite(), r, i = U(), a = !1;
		try {
			this.runtime.activeTransactions++, this.state.loading = !0, this.state.error = null, this.signalStateChange(!1);
			let n = this.makeTransaction();
			r = n;
			let o = await e(n);
			await n.finishStaging({ reporting: !1 });
			let { changes: s, version: c } = await n.commit({ writeId: i });
			return a = !0, this.voidReadScopes(), this.broadcast({
				type: "commit",
				documentId: this.documentId,
				timestamp: this.state.lastUpdate ?? Date.now(),
				changeId: i,
				changes: s,
				version: c
			}), await this.refreshHistoryStatus(), n.clearStagedOperations(), n.clearRecordCache(), this.state.history.push({
				method: "commit",
				message: t?.label ?? "Changes committed",
				timestamp: Date.now()
			}), o;
		} catch (e) {
			throw a || await this.readAgainAfterLoss({
				thrown: e,
				changeId: i
			}), this.reportFailure(e);
		} finally {
			n(), this.runtime.activeTransactions--, this.state.loading = !1, r?.progress.forceClear(), this.signalStateChange(!0);
		}
	}
	async readAgainAfterLoss(e) {
		Gd(e) && !Kd(e) && (this.voidReadScopes(), await this.refreshHistoryStatus().catch(qd), this.broadcast({
			type: "commit",
			documentId: this.documentId,
			timestamp: Date.now(),
			changeId: e.changeId,
			changes: { unknown: !0 }
		}));
	}
	async prepare(e, t) {
		this.assertNoActiveTransaction();
		let n = this.makeTransaction();
		this.runtime.activeTransactions++, this.state.loading = !0, this.state.error = null;
		let r;
		try {
			await e(n), r = await n.finishStaging({ reporting: t?.reports ?? !1 });
		} catch (e) {
			this.runtime.activeTransactions--, this.state.loading = !1;
			let t = this.reportFailure(e);
			throw n.progress.forceClear(), t;
		}
		this.runtime.activeTransactions--, this.state.loading = !1;
		let i = n.getStagedOperations(), a = ef(i), o = !1;
		return {
			operations: i,
			summary: a,
			query: n,
			reports: r,
			commit: async () => {
				if (o) return;
				this.assertNoActiveTransaction();
				let e = this.startWrite();
				o = !0, this.runtime.activeTransactions++, this.state.loading = !0;
				let r = U(), i = !1;
				try {
					let { changes: e, version: a } = await n.commit({ writeId: r });
					i = !0, this.voidReadScopes(), this.broadcast({
						type: "commit",
						documentId: this.documentId,
						timestamp: this.state.lastUpdate ?? Date.now(),
						changeId: r,
						changes: e,
						version: a
					}), await this.refreshHistoryStatus(), n.clearStagedOperations(), n.clearRecordCache(), this.state.history.push({
						method: "commit",
						message: t?.label ?? "Changes committed",
						timestamp: Date.now()
					});
				} catch (e) {
					throw i || (Kd({ thrown: e }) && (o = !1), await this.readAgainAfterLoss({
						thrown: e,
						changeId: r
					})), this.reportFailure(e);
				} finally {
					this.runtime.activeTransactions--, this.state.loading = !1, e(), n.progress.forceClear();
				}
			},
			discard: () => {
				o || (o = !0, n.clearStagedOperations(), n.clearRecordCache(), this.runtime.activeTransactions === 0 && n.progress.forceClear());
			}
		};
	}
	reportFailure(e) {
		let t = ye(e);
		if (e instanceof Error && t) return this.state.error = t, e;
		let n = f("UNKNOWN", {
			detail: e instanceof Error ? e.message : String(e),
			cause: e instanceof Error ? e : void 0
		});
		return this.state.error = ye(n) ?? null, n;
	}
	assertNoActiveTransaction() {
		this.runtime.activeTransactions > 0 && d("CONCURRENT_TRANSACTION", { detail: `${this.runtime.activeTransactions} transaction(s) already active. Concurrent transactions risk lost updates — serialize them or implement a transaction queue.` });
	}
	close() {
		return this.store.close();
	}
	async destroy() {
		await this.store.destroy();
	}
}, nf = class {
	get name() {
		return N(this._name !== void 0, {
			key: "PROJECT_NOT_OPENED",
			detail: "Call project.open(name) before accessing project properties."
		}), this._name;
	}
	get store() {
		return N(this._store !== void 0 && !this.closing && this.openSettled, {
			key: "PROJECT_NOT_OPENED",
			detail: this.closing ? "The project is closed: open it again before using it." : "Call project.open(name), and await it, before accessing project properties."
		}), this._store;
	}
	enqueueImport(e) {
		let { fileName: t, work: n, onWait: r } = e;
		this.importsInFlight.size > 0 && r?.();
		let i = this.importChain.then(n, n);
		this.importChain = i;
		let a = { fileName: t };
		this.importsInFlight.add(a);
		let o = this.importsInFlight, s = this.drainWhenIdle.bind(this);
		function c() {
			o.delete(a), s();
		}
		return i.then(c, c), i;
	}
	inLifecycleTurn(e) {
		this.lifecycleTurns += 1;
		let t = this.lifecycle.then(e, e).finally(() => {
			--this.lifecycleTurns;
		});
		return this.lifecycle = t, t;
	}
	startCountedWrite() {
		let e = this.writes, t = this.drainWhenIdle.bind(this);
		e.start();
		let n = !1;
		return function() {
			n || (n = !0, e.end(), t());
		};
	}
	async counted(e) {
		this.writes.start();
		try {
			return await e();
		} finally {
			this.writes.end(), this.drainWhenIdle();
		}
	}
	settledImports() {
		function e() {}
		return this.importChain.then(e, e);
	}
	get channel() {
		return N(this._channel !== void 0, {
			key: "PROJECT_NOT_OPENED",
			detail: "Call project.open(name) before accessing project properties."
		}), this._channel;
	}
	get channelName() {
		return N(this._channelName !== void 0, {
			key: "PROJECT_NOT_OPENED",
			detail: "Call project.open(name) before accessing project properties."
		}), this._channelName;
	}
	createChannel() {
		return new BroadcastChannel(this.channelName);
	}
	broadcast(e) {
		this.announcing ? this.postToldChanges({ own: e }) : this.channel.postMessage(e);
	}
	postToldChanges(e) {
		let { own: t } = e, n = this.ownChangesTold.splice(0), r = t ? n.findIndex(function(e) {
			return cf({
				first: e,
				second: t
			});
		}) : -1;
		for (let [e, i] of n.entries()) if (t && e === r) this.channel.postMessage(t);
		else {
			this.channel.postMessage(i);
			try {
				this.onChannelMessage(i);
			} catch (e) {
				this.reportFoldFailure({
					told: i.type,
					thrown: e
				});
			}
		}
	}
	onStoreNotice(e) {
		this.openSettled ? e.type === "change" && e.own ? (this.ownChangesTold.push(e.message), this.ownChangesTold.length > 256 && this.canPost() ? this.postToldChanges({}) : this.drainWhenIdle()) : this.closing || (e.type === "resync" ? this.trackBroadcastWork({
			work: this.resync(),
			told: "resync"
		}) : this.foldTold(e.message)) : this.holdWhileOpening({ notice: e });
	}
	onChannelHeard(e) {
		this.openSettled ? this.foldTold(e) : this.holdWhileOpening({ notice: {
			type: "change",
			message: e,
			own: !1
		} });
	}
	holdWhileOpening(e) {
		let { notice: t } = e;
		this.resyncWhenSettled || (t.type === "resync" || this.toldWhileOpening.length >= 256 ? (this.resyncWhenSettled = !0, this.toldWhileOpening = []) : this.toldWhileOpening.push(t.message));
	}
	foldTold(e) {
		this.announcing && this._channel?.postMessage(e);
		try {
			this.onChannelMessage(e);
		} catch (t) {
			this.reportFoldFailure({
				told: e.type,
				thrown: t
			});
		}
	}
	callsRunning() {
		return this.writes.count > 0 || this.importsInFlight.size > 0;
	}
	drainWhenIdle() {
		this.ownChangesTold.length === 0 || this.callsRunning() || queueMicrotask(() => this.postUnclaimedChanges());
	}
	postUnclaimedChanges() {
		!this.callsRunning() && this.canPost() && this.postToldChanges({});
	}
	canPost() {
		return !this.closing && this.openSettled;
	}
	async resync() {
		if (this.closing) return;
		this.historyEpoch += 1, this.voidReadScopes();
		let e = [];
		try {
			await this.refreshState(), e = Array.from(this.state.documents.keys());
			let t = e.map((e) => this.refreshHistoryAndSignal({
				documentId: e,
				told: "resync"
			})), n = Promise.withResolvers();
			for (let e of t) this.trackBroadcastWork({
				work: e,
				told: "resync"
			}), e.then(void 0, function() {
				n.resolve();
			});
			await Promise.race([Promise.allSettled(t), n.promise]);
		} finally {
			if (this.announcing && !this.closing) {
				let e = {
					type: "resync",
					timestamp: Date.now()
				};
				this._channel?.postMessage(e);
			}
		}
	}
	subscribeState(e, t) {
		let n = this.stateSubscribers.get(e) ?? this.stateSubscribers.set(e, /* @__PURE__ */ new Set()).get(e);
		return n.add(t), () => n.delete(t);
	}
	signalStateChange(e, t) {
		let n = this.stateSubscribers.get(e);
		if (!n) return;
		let r = [];
		for (let e of Array.from(n)) try {
			e(t);
		} catch (e) {
			r.push(e);
		}
		if (r.length > 0) throw r[0];
	}
	constructor(e) {
		this.closing = !1, this.announcing = !1, this.stopStoreNotices = uf, this.ownChangesTold = [], this.openSettled = !1, this.toldWhileOpening = [], this.resyncWhenSettled = !1, this.pendingBroadcastWork = /* @__PURE__ */ new Set(), this.historyReads = /* @__PURE__ */ new WeakMap(), this.historyEpoch = 0, this.importChain = Promise.resolve(), this.importsInFlight = /* @__PURE__ */ new Set(), this.readEpochs = /* @__PURE__ */ new Map(), this.lifecycle = Promise.resolve(), this.opens = 0, this.lifecycleTurns = 0, this.writes = At(), this.state = {
			documents: /* @__PURE__ */ new Map(),
			activeTransactions: 0
		}, this.stateSubscribers = /* @__PURE__ */ new Map();
		let t = Object.keys(e.configs);
		this.dialecteId = e.dialecteId, this.dialecteVersion = e.dialecteVersion, this.storage = e.storage, this.configs = e.configs, this.defaultConfigKey = e.defaultConfigKey ?? t[0], this.hooks = e.hooks, this.perfEnabled = e.dev?.perf ?? !1, this.perf = Tn({ enabled: this.perfEnabled }), this.mergedExtensions = e.extensions ? ec({
			base: e.extensions.base,
			custom: e.extensions.custom
		}) : void 0;
	}
	async open(e) {
		return this._channel !== void 0 && (this.closing = !0), this.inLifecycleTurn(() => this.openNow({ name: e }));
	}
	async openNow(e) {
		let { name: t } = e;
		await this.closeNow(), this._store = void 0, this.refusedStore = void 0, this._name = t;
		let n, r;
		try {
			n = this.resolveProjectStore({ name: t }), this.announcing = typeof n.subscribe == "function", this.ownChangesTold = [], this.openSettled = !1, this.toldWhileOpening = [], this.resyncWhenSettled = !1, this._channelName = Hs({
				name: t,
				instance: this.announcing ? crypto.randomUUID() : void 0
			}), n.subscribe && (this.stopStoreNotices = n.subscribe((e) => this.onStoreNotice(e))), r = new BroadcastChannel(this._channelName), this.announcing || r.addEventListener("message", (e) => {
				this.onChannelHeard(e.data);
			}), await n.open();
		} catch (e) {
			throw this.stopListeningToStore(), r?.close(), this.refusedStore = n, await af({ store: n }), e;
		}
		this._channel = r, this._store = n, this.opens += 1, this.closing = this.lifecycleTurns > 1;
		try {
			let e = Ws(await n.getDocuments());
			for (let t of e) this.state.documents.set(t.id, Ls(t));
			await Promise.all(e.map((e) => this.readHistoryStatus({
				store: n,
				documentId: e.id
			})));
		} catch (e) {
			throw this.closing = !0, this.stopListeningToStore(), r.close(), this._channel = void 0, this._store = void 0, this.state.documents.clear(), this.refusedStore = n, await af({ store: n }), e;
		}
		this.openSettled = !0;
		let i = this.toldWhileOpening.splice(0), a = this.resyncWhenSettled;
		if (this.resyncWhenSettled = !1, this.closing) return this;
		if (a) this.trackBroadcastWork({
			work: this.resync(),
			told: "resync"
		});
		else for (let e of i) this.foldTold(e);
		return this;
	}
	resolveProjectStore(e) {
		return As({
			name: e.name,
			dialecteId: this.dialecteId,
			storage: this.storage,
			runtime: {
				configs: this.configs,
				defaultConfigKey: this.defaultConfigKey,
				hooks: this.hooks,
				perf: this.perfEnabled,
				dialecteVersion: this.dialecteVersion
			},
			perf: this.perf
		});
	}
	onChannelMessage(e) {
		if (!this.closing) switch (e && gc.has(e.type) && "documentId" in e && this.voidReadScopes(e.documentId), e?.type) {
			case "document-updated":
				this.trackBroadcastWork({
					work: this.refreshDocumentRecord(e.documentId),
					told: e.type
				});
				break;
			case "init-empty-document":
			case "document-removed":
			case "document-imported":
				this.trackBroadcastWork({
					work: this.reconcileFromBroadcast(e.documentId),
					told: e.type
				});
				break;
			case "commit": {
				let t = this.state.documents.get(e.documentId);
				t && (t.lastUpdate = e.timestamp ?? Date.now()), this.trackBroadcastWork({
					work: this.refreshHistoryAndSignal({
						documentId: e.documentId,
						told: "commit",
						version: e.version
					}),
					told: e.type
				}), this.signalStateChange(e.documentId, !1);
				break;
			}
		}
	}
	stopListeningToStore() {
		this.stopStoreNotices(), this.stopStoreNotices = uf;
	}
	trackBroadcastWork(e) {
		let { work: t, told: n } = e, r = t.catch((e) => {
			this.closing || Gd({ thrown: e }) || this.reportFoldFailure({
				told: n,
				thrown: e
			});
		}).finally(() => {
			this.pendingBroadcastWork.delete(r);
		});
		this.pendingBroadcastWork.add(r);
	}
	reportFoldFailure(e) {
		console.error(`Project "${this._name}": folding in a change of its store (${e.told}) failed; the other changes are folded in all the same:`, e.thrown);
	}
	async refreshDocumentRecord(e) {
		if (this.closing) return;
		let t = this.state.documents.get(e);
		if (!t) return;
		let n = await this.store.getDocument(e);
		n && !this.closing && (t.record = n, this.signalStateChange(e, !0));
	}
	readEpochOf(e) {
		return this.readEpochs.get(e) ?? 0;
	}
	voidReadScopes(e) {
		let t = e === void 0 ? Array.from(this.state.documents.keys()) : [e];
		for (let e of t) this.readEpochs.set(e, this.readEpochOf(e) + 1);
	}
	async refreshHistoryStatus(e) {
		this.closing || await this.readHistoryStatus({
			store: this.store,
			documentId: e
		});
	}
	async refreshOwnHistoryAndSignal(e) {
		try {
			await this.refreshHistoryStatus(e);
		} catch (t) {
			try {
				this.signalStateChange(e, !0);
			} catch (e) {
				this.reportFoldFailure({
					told: "commit",
					thrown: e
				});
			}
			throw t;
		}
		this.signalStateChange(e, !0);
	}
	async refreshHistoryAndSignal(e) {
		try {
			this.closing || await this.readHistoryStatus({
				store: this.store,
				documentId: e.documentId,
				knownVersion: e.version
			});
		} finally {
			if (!this.closing) try {
				this.signalStateChange(e.documentId, !0);
			} catch (t) {
				this.reportFoldFailure({
					told: e.told,
					thrown: t
				});
			}
		}
	}
	async readHistoryStatus(e) {
		let t = this.state.documents.get(e.documentId);
		if (!t) return;
		let n = this.historyReads.get(t) ?? {
			issued: 0,
			applied: 0
		};
		this.historyReads.set(t, n);
		let r = e.knownVersion, i = n.version;
		if (r && i?.engineId === r.engineId && r.count <= i.count) return;
		let a = this.historyEpoch, o = ++n.issued, s = await e.store.getHistoryStatus(e.documentId);
		if (this.historyEpoch !== a || this.state.documents.get(e.documentId) !== t) return;
		let c = n.version;
		if (s.version && c?.engineId === s.version.engineId) {
			if (s.version.count < c.count) return;
		} else if (o < n.applied) return;
		n.applied = Math.max(n.applied, o), n.version = s.version, t.canUndo = s.canUndo, t.canRedo = s.canRedo;
	}
	async close() {
		return this.closing = !0, this.inLifecycleTurn(() => this.closeNow());
	}
	async closeNow() {
		if (this.closing = !0, this._channel === void 0) return;
		let e = setTimeout(() => this.reportCloseWait(), yi);
		try {
			await this.settledImports(), await this.writes.whenIdle(), await Promise.allSettled(this.pendingBroadcastWork), this.stopListeningToStore(), this._channel?.close(), this._channel = void 0, await this._store?.close();
		} finally {
			clearTimeout(e);
		}
		this.state.documents.clear(), this.stateSubscribers.clear();
	}
	reportCloseWait() {
		let e = [...this.importsInFlight].map(function({ fileName: e }) {
			return `"${e}"`;
		}), t = e.length === 0 ? "0 import(s)" : `${e.length} import(s) (${e.join(", ")}: an import hook that never settles keeps it waiting)`;
		console.warn(`Project "${this._name}" has waited ${yi} ms to close for ${t}, ${this.writes.count} write(s) and ${this.pendingBroadcastWork.size} other-tab update(s) in flight, then its store's close; it goes on waiting. If it never ends, a hook or a transaction callback is awaiting this Project's open, close or destroy.`);
	}
	async destroy() {
		return this.closing = !0, this.inLifecycleTurn(() => this.destroyNow());
	}
	async destroyNow() {
		let e = this._store ?? this.refusedStore;
		await this.closeNow(), await e?.destroy(), this._store = void 0, this.refusedStore = void 0;
	}
	async initEmptyDocument(e) {
		return this.counted(async () => {
			let t = await zs({
				store: this.store,
				configs: this.configs,
				defaultConfigKey: this.defaultConfigKey,
				options: e,
				hooks: this.hooks
			});
			return this.voidReadScopes(t.documentId), this.state.documents.set(t.documentId, t.documentState), this.broadcast({
				type: "init-empty-document",
				documentId: t.documentId,
				timestamp: Date.now()
			}), t.documentId;
		});
	}
	async removeDocument(e) {
		return this.counted(async () => {
			await this.writeOrReadAgain({ write: () => this.store.removeDocument(e) }), this.voidReadScopes(e), this.state.documents.delete(e), this.broadcast({
				type: "document-removed",
				documentId: e,
				timestamp: Date.now()
			});
		});
	}
	importStore(e) {
		let t = this.store;
		return An({
			configs: this.configs,
			defaultConfigKey: this.defaultConfigKey,
			configKey: e?.configKey
		}), t;
	}
	async import(e, t) {
		this.importStore(t), rf({ options: t });
		let n = this.opens, { onProgress: r, onFile: i, ...a } = t ?? {}, o = {}, s = [];
		for (let [t, c] of e.entries()) {
			let l = {
				fileIndex: t,
				fileCount: e.length,
				fileName: c.name
			};
			try {
				this.refuseClosedOpen({ opened: n });
				let e = await this.importFile(c, {
					...a,
					...r && { onProgress: function(e) {
						r({
							...e,
							...l
						});
					} }
				});
				s.push({
					status: "imported",
					...e
				});
			} catch (e) {
				let t = ye(e) ?? ye(f("IMPORT_FAILED", {
					detail: e instanceof Error ? e.message : String(e),
					cause: e instanceof Error ? e : void 0
				}));
				s.push({
					status: "failed",
					fileName: c.name,
					error: t
				});
			}
			on({
				listener: i,
				value: {
					...s.at(-1),
					fileIndex: t
				},
				of: un.importedFile,
				call: o
			});
		}
		return s;
	}
	async importFile(e, t) {
		let n = this.importStore(t);
		return this.enqueueImport({
			fileName: e.name,
			work: () => this.importOne({
				file: e,
				options: t,
				store: n
			}),
			onWait: function() {
				on({
					listener: t?.onProgress,
					value: {
						phase: "waiting",
						bytesRead: 0,
						totalBytes: e.size
					},
					of: un.importProgress
				});
			}
		});
	}
	async importOne(e) {
		let { file: t, options: n = {}, store: r } = e, { onProgress: i, signal: a, ...o } = n, s = crypto.randomUUID(), c;
		try {
			c = await r.importFile({
				file: t,
				options: o,
				writeId: s,
				onProgress: i,
				signal: a
			});
		} catch (e) {
			throw Gd({ thrown: e }) ? await this.lostImportError({
				store: r,
				thrown: e,
				writeId: s
			}) : e;
		}
		return c.perf && this.perf.merge({
			report: c.perf,
			prefix: "store"
		}), this.voidReadScopes(c.record.id), this.state.documents.set(c.record.id, Ls(c.record)), this.broadcast({
			type: "document-imported",
			documentId: c.record.id,
			timestamp: Date.now()
		}), {
			fileName: t.name,
			documentId: c.record.id,
			recordCount: c.recordCount,
			diagnostics: c.diagnostics
		};
	}
	async writeOrReadAgain(e) {
		let { write: t, documentId: n } = e;
		try {
			return await t();
		} catch (e) {
			if (!Gd({ thrown: e })) throw e;
			if (this.voidReadScopes(n), await this.refreshState().catch(qd), this.announcing && this.postToldChanges({}), n !== void 0) {
				await this.refreshHistoryStatus(n).catch(qd);
				try {
					this.signalStateChange(n, !0);
				} catch (e) {
					this.reportFoldFailure({
						told: "resync",
						thrown: e
					});
				}
			}
			throw e;
		}
	}
	async lostImportError(e) {
		let { store: t, thrown: n, writeId: r } = e, i = await Jd({
			store: t,
			writeId: r
		});
		if (i !== "applied") return this.announcing && this.postToldChanges({}), Yd({
			thrown: n,
			writeId: r,
			outcome: i
		});
		await this.refreshState().catch(qd);
		let a = Array.from(this.state.documents.values()).find(function(e) {
			return e.record.writeId === r;
		});
		return a ? (this.voidReadScopes(a.record.id), this.broadcast({
			type: "document-imported",
			documentId: a.record.id,
			timestamp: Date.now()
		})) : this.announcing && this.postToldChanges({}), Yd({
			thrown: n,
			writeId: r,
			outcome: i,
			meta: a && { documentId: a.record.id }
		});
	}
	async export(e) {
		return js({
			store: this.store,
			state: this.state,
			projectName: this.name,
			request: e,
			perf: this.perf
		});
	}
	async getDocuments() {
		return Ws(await this.store.getDocuments());
	}
	async getDocument(e) {
		let t = await this.store.getDocument(e);
		return t && !Us(t) ? t : void 0;
	}
	openDocument(e) {
		let t = this.store, n = this.state.documents.get(e);
		N(n, {
			key: "DOCUMENT_NOT_REGISTERED",
			detail: `Document "${e}" not registered in project "${this.name}"`
		});
		let r = this.configs[n.record.configKey], i = this.opens;
		return new tf({
			store: t,
			config: r,
			documentId: e,
			extensions: this.mergedExtensions,
			hooks: this.hooks,
			project: {
				state: n,
				channelName: this.channelName,
				broadcast: (e) => {
					this.isCurrentOpen({ opened: i }) && this.broadcast(e);
				},
				refreshHistoryStatus: async () => {
					this.isCurrentOpen({ opened: i }) && await this.refreshHistoryStatus(e);
				},
				perf: this.perf,
				subscribeState: (t) => this.isCurrentOpen({ opened: i }) ? this.subscribeState(e, t) : of,
				signalStateChange: (t) => {
					this.isCurrentOpen({ opened: i }) && this.signalStateChange(e, t);
				},
				readEpoch: () => this.readEpochOf(e),
				voidReadScopes: () => this.voidReadScopes(e),
				startWrite: () => this.isCurrentOpen({ opened: i }) ? (this.refuseClosedOpen({ opened: i }), this.startCountedWrite()) : sf
			}
		});
	}
	async getDocumentStatus(e) {
		await this.store.reconcile(e), await this.refreshState();
		let t = this.state.documents.has(e);
		return {
			live: t,
			ready: t && await this.store.isDocumentReadable(e)
		};
	}
	getDocumentConfig(e) {
		let t = this.state.documents.get(e);
		if (t) return this.configs[t.record.configKey];
	}
	async undo(e) {
		return this.counted(async () => {
			let t = this.state.documents.get(e);
			N(t, {
				key: "DOCUMENT_NOT_REGISTERED",
				detail: `Document "${e}" not registered in project "${this.name}"`
			});
			let n = U(), r = await this.writeOrReadAgain({
				documentId: e,
				write: () => this.store.undo({
					documentId: e,
					changeId: n
				})
			});
			if (r === !1) return !1;
			this.voidReadScopes(e);
			let i = Date.now();
			return t.lastUpdate = i, this.broadcast({
				type: "commit",
				documentId: e,
				timestamp: i,
				changeId: r.changeId,
				changes: r.changes,
				version: r.version
			}), await this.refreshOwnHistoryAndSignal(e), r;
		});
	}
	async redo(e) {
		return this.counted(async () => {
			let t = this.state.documents.get(e);
			N(t, {
				key: "DOCUMENT_NOT_REGISTERED",
				detail: `Document "${e}" not registered in project "${this.name}"`
			});
			let n = U(), r = await this.writeOrReadAgain({
				documentId: e,
				write: () => this.store.redo({
					documentId: e,
					changeId: n
				})
			});
			if (r === !1) return !1;
			this.voidReadScopes(e);
			let i = Date.now();
			return t.lastUpdate = i, this.broadcast({
				type: "commit",
				documentId: e,
				timestamp: i,
				changeId: r.changeId,
				changes: r.changes,
				version: r.version
			}), await this.refreshOwnHistoryAndSignal(e), r;
		});
	}
	async addBlob(e, t, n = []) {
		return this.counted(async () => {
			let r = {
				id: crypto.randomUUID(),
				documentId: e,
				name: t.name,
				mimeType: t.type || void 0,
				size: t.size,
				createdAt: Date.now(),
				attachedTo: n
			};
			return await this.store.addBlob(r, t), this.broadcast({
				type: "blob-added",
				blobId: r.id,
				documentId: e,
				timestamp: Date.now()
			}), r.id;
		});
	}
	async getBlob(e) {
		return this.store.getBlob(e);
	}
	async exportBlob(e) {
		return await Is({
			store: this.store,
			request: e
		});
	}
	async getBlobsByDocument(e) {
		return this.store.getBlobsByDocument(e);
	}
	async getBlobsByRecord(e, t) {
		return this.store.getBlobsByRecord(e, t);
	}
	async getStandaloneBlobs() {
		return this.store.getStandaloneBlobs();
	}
	async attachBlob(e, t) {
		return this.counted(async () => {
			await this.store.attachBlob(e, t), this.broadcast({
				type: "blob-attached",
				blobId: e,
				ref: t,
				timestamp: Date.now()
			});
		});
	}
	async detachBlob(e, t) {
		return this.counted(async () => {
			await this.store.detachBlob(e, t), this.broadcast({
				type: "blob-detached",
				blobId: e,
				ref: t,
				timestamp: Date.now()
			});
		});
	}
	async removeBlob(e) {
		return this.counted(async () => {
			await this.store.removeBlob(e), this.broadcast({
				type: "blob-removed",
				blobId: e,
				timestamp: Date.now()
			});
		});
	}
	async queryFirst(e) {
		let t;
		return await this.visitOpenDocuments({ visit: async (n) => (t = await e(n.query), t !== void 0) }), t;
	}
	async queryAll(e) {
		let t = [];
		return await this.visitOpenDocuments({ visit: async (n) => {
			let r = await e(n.query);
			return t.push(...r), !1;
		} }), t;
	}
	async visitOpenDocuments(e) {
		this.store;
		let t = this.opens;
		for (let n of Array.from(this.state.documents.keys())) {
			if (this.refuseClosedOpen({ opened: t }), !this.state.documents.has(n)) continue;
			let r = await e.visit(this.openDocument(n));
			if (this.refuseClosedOpen({ opened: t }), r) return;
		}
	}
	isCurrentOpen(e) {
		return this.opens === e.opened && this._channel !== void 0;
	}
	refuseClosedOpen(e) {
		N(this.opens === e.opened && !this.closing, {
			key: "PROJECT_NOT_OPENED",
			detail: "The project was closed, or another one opened, while this call ran: open it again."
		});
	}
	getDatabaseInstance() {
		return this.store.getDatabaseInstance();
	}
	async refreshState() {
		let e = await this.store.getDocuments();
		Rs(this.state.documents, Ws(e));
	}
	async reconcileFromBroadcast(e) {
		this.closing || (await this.store.reconcile(e), await this.refreshState());
	}
};
function rf(e) {
	let { options: t } = e;
	t && "path" in t && t.path !== void 0 && d("DOCUMENT_PATH_INVALID", {
		detail: "An import of several files takes no path: a path names one file, give it to importFile",
		meta: { path: t.path }
	});
}
async function af(e) {
	try {
		await e.store?.close();
	} catch {}
}
function of() {}
function sf() {}
function cf(e) {
	let { first: t, second: n } = e;
	return t.type === "commit" || n.type === "commit" ? t.type === "commit" && n.type === "commit" && t.changeId === n.changeId : t.type === n.type && lf({
		message: t,
		field: "documentId"
	}) === lf({
		message: n,
		field: "documentId"
	}) && lf({
		message: t,
		field: "blobId"
	}) === lf({
		message: n,
		field: "blobId"
	});
}
function lf(e) {
	let { message: t, field: n } = e;
	return n in t ? t[n] : void 0;
}
function uf() {}
function df(e) {
	let { dialecte: t, storage: n = { type: "local" }, extensions: r, dev: i } = e;
	return new nf({
		configs: t.configs,
		defaultConfigKey: t.defaultConfigKey,
		storage: n,
		extensions: {
			base: t.extensions,
			custom: r
		},
		hooks: t.createHooks(),
		dev: i,
		dialecteId: t.id,
		dialecteVersion: t.version
	});
}
function ff(e) {
	let { dialecte: t } = e;
	function n(e) {
		return df({
			...e,
			dialecte: t
		});
	}
	async function r(e) {
		let { name: n, storage: r } = e;
		await As({
			name: n,
			dialecteId: t.id,
			storage: r,
			runtime: {
				configs: t.configs,
				defaultConfigKey: t.defaultConfigKey,
				dialecteVersion: t.version
			}
		}).destroy();
	}
	return Object.assign(n, {
		dialecte: t,
		destroyProject: r
	});
}
//#endregion
//#region node_modules/.pnpm/@dialecte+core@0.24.0/node_modules/@dialecte/core/dist/index.js
function pf(e, t, n) {
	let r = e.codes[t];
	r || d("ASSERTION_FAILED", { detail: `createDiagnostic: "${t}" is not a code of the "${e.source}" catalogue` });
	let { ref: i, message: a = r.message, related: o, meta: s } = n;
	return {
		code: t,
		severity: r.severity,
		source: e.source,
		message: a,
		ref: i,
		...o && { related: o },
		...s && { meta: s }
	};
}
//#endregion
//#region node_modules/.pnpm/@dialecte+nsd@0.12.0_@dialecte+core@0.24.0/node_modules/@dialecte/nsd/dist/config-CGbBnMov.js
var mf = "0.12.0", hf = /* @__PURE__ */ "Abbreviation.Abbreviations.AbstractLNClass.ApplicableServiceNS.ApplicableServices.AppliesTo.BasicType.BasicTypes.CDC.CDCs.Changes.ConstructedAttribute.ConstructedAttributes.Copyright.DataAttribute.DataObject.DataSetMemberOf.DependsOn.Doc.Enumeration.Enumerations.FunctionalConstraint.FunctionalConstraints.LNClass.LNClasses.License.Literal.NS.NSDoc.Notice.PresenceCondition.PresenceConditions.Service.ServiceCDC.ServiceCDCs.ServiceConstructedAttribute.ServiceConstructedAttributes.ServiceDataAttribute.ServiceNS.ServiceNsUsage.ServiceParameter.ServiceTypeRealization.ServiceTypeRealizations.SubDataAttribute.SubDataObject".split("."), gf = {
	Abbreviation: [],
	Abbreviations: ["Abbreviation"],
	AbstractLNClass: ["DataObject"],
	ApplicableServiceNS: ["Copyright", "ServiceNsUsage"],
	ApplicableServices: ["Service", "DataSetMemberOf"],
	AppliesTo: [],
	BasicType: [],
	BasicTypes: ["BasicType"],
	CDC: [
		"SubDataObject",
		"DataAttribute",
		"ServiceParameter"
	],
	CDCs: ["CDC"],
	Changes: [],
	ConstructedAttribute: ["SubDataAttribute"],
	ConstructedAttributes: ["ConstructedAttribute"],
	Copyright: ["Notice", "License"],
	DataAttribute: [],
	DataObject: [],
	DataSetMemberOf: [],
	DependsOn: [],
	Doc: [],
	Enumeration: ["Literal"],
	Enumerations: ["Enumeration"],
	FunctionalConstraint: ["ApplicableServices"],
	FunctionalConstraints: ["FunctionalConstraint"],
	LNClass: ["DataObject"],
	LNClasses: ["AbstractLNClass", "LNClass"],
	License: [],
	Literal: [],
	NS: [
		"Copyright",
		"Changes",
		"DependsOn",
		"BasicTypes",
		"FunctionalConstraints",
		"PresenceConditions",
		"Abbreviations",
		"Enumerations",
		"ConstructedAttributes",
		"CDCs",
		"LNClasses"
	],
	NSDoc: ["Copyright", "Doc"],
	Notice: [],
	PresenceCondition: [],
	PresenceConditions: ["PresenceCondition"],
	Service: [],
	ServiceCDC: ["ServiceDataAttribute"],
	ServiceCDCs: ["ServiceCDC"],
	ServiceConstructedAttribute: ["SubDataAttribute"],
	ServiceConstructedAttributes: ["ServiceConstructedAttribute"],
	ServiceDataAttribute: [],
	ServiceNS: [
		"Copyright",
		"Changes",
		"FunctionalConstraints",
		"PresenceConditions",
		"Abbreviations",
		"ServiceTypeRealizations",
		"ServiceConstructedAttributes",
		"ServiceCDCs"
	],
	ServiceNsUsage: ["AppliesTo"],
	ServiceParameter: [],
	ServiceTypeRealization: ["SubDataAttribute"],
	ServiceTypeRealizations: ["ServiceTypeRealization"],
	SubDataAttribute: [],
	SubDataObject: []
}, _f = {
	Abbreviation: ["Abbreviations"],
	Abbreviations: ["NS", "ServiceNS"],
	AbstractLNClass: ["LNClasses"],
	ApplicableServiceNS: [],
	ApplicableServices: ["FunctionalConstraint"],
	AppliesTo: ["ServiceNsUsage"],
	BasicType: ["BasicTypes"],
	BasicTypes: ["NS"],
	CDC: ["CDCs"],
	CDCs: ["NS"],
	Changes: ["NS", "ServiceNS"],
	ConstructedAttribute: ["ConstructedAttributes"],
	ConstructedAttributes: ["NS"],
	Copyright: [
		"ApplicableServiceNS",
		"NS",
		"NSDoc",
		"ServiceNS"
	],
	DataAttribute: ["CDC"],
	DataObject: ["AbstractLNClass", "LNClass"],
	DataSetMemberOf: ["ApplicableServices"],
	DependsOn: ["NS"],
	Doc: ["NSDoc"],
	Enumeration: ["Enumerations"],
	Enumerations: ["NS"],
	FunctionalConstraint: ["FunctionalConstraints"],
	FunctionalConstraints: ["NS", "ServiceNS"],
	LNClass: ["LNClasses"],
	LNClasses: ["NS"],
	License: ["Copyright"],
	Literal: ["Enumeration"],
	NS: [],
	NSDoc: [],
	Notice: ["Copyright"],
	PresenceCondition: ["PresenceConditions"],
	PresenceConditions: ["NS", "ServiceNS"],
	Service: ["ApplicableServices"],
	ServiceCDC: ["ServiceCDCs"],
	ServiceCDCs: ["ServiceNS"],
	ServiceConstructedAttribute: ["ServiceConstructedAttributes"],
	ServiceConstructedAttributes: ["ServiceNS"],
	ServiceDataAttribute: ["ServiceCDC"],
	ServiceNS: [],
	ServiceNsUsage: ["ApplicableServiceNS"],
	ServiceParameter: ["CDC"],
	ServiceTypeRealization: ["ServiceTypeRealizations"],
	ServiceTypeRealizations: ["ServiceNS"],
	SubDataAttribute: [
		"ConstructedAttribute",
		"ServiceConstructedAttribute",
		"ServiceTypeRealization"
	],
	SubDataObject: ["CDC"]
}, vf = {
	Abbreviation: [],
	Abbreviations: ["Abbreviation"],
	AbstractLNClass: ["DataObject"],
	ApplicableServiceNS: [
		"AppliesTo",
		"Copyright",
		"License",
		"Notice",
		"ServiceNsUsage"
	],
	ApplicableServices: ["DataSetMemberOf", "Service"],
	AppliesTo: [],
	BasicType: [],
	BasicTypes: ["BasicType"],
	CDC: [
		"DataAttribute",
		"ServiceParameter",
		"SubDataObject"
	],
	CDCs: [
		"CDC",
		"DataAttribute",
		"ServiceParameter",
		"SubDataObject"
	],
	Changes: [],
	ConstructedAttribute: ["SubDataAttribute"],
	ConstructedAttributes: ["ConstructedAttribute", "SubDataAttribute"],
	Copyright: ["License", "Notice"],
	DataAttribute: [],
	DataObject: [],
	DataSetMemberOf: [],
	DependsOn: [],
	Doc: [],
	Enumeration: ["Literal"],
	Enumerations: ["Enumeration", "Literal"],
	FunctionalConstraint: [
		"ApplicableServices",
		"DataSetMemberOf",
		"Service"
	],
	FunctionalConstraints: [
		"ApplicableServices",
		"DataSetMemberOf",
		"FunctionalConstraint",
		"Service"
	],
	LNClass: ["DataObject"],
	LNClasses: [
		"AbstractLNClass",
		"DataObject",
		"LNClass"
	],
	License: [],
	Literal: [],
	NS: /* @__PURE__ */ "Abbreviation.Abbreviations.AbstractLNClass.ApplicableServices.BasicType.BasicTypes.CDC.CDCs.Changes.ConstructedAttribute.ConstructedAttributes.Copyright.DataAttribute.DataObject.DataSetMemberOf.DependsOn.Enumeration.Enumerations.FunctionalConstraint.FunctionalConstraints.LNClass.LNClasses.License.Literal.Notice.PresenceCondition.PresenceConditions.Service.ServiceParameter.SubDataAttribute.SubDataObject".split("."),
	NSDoc: [
		"Copyright",
		"Doc",
		"License",
		"Notice"
	],
	Notice: [],
	PresenceCondition: [],
	PresenceConditions: ["PresenceCondition"],
	Service: [],
	ServiceCDC: ["ServiceDataAttribute"],
	ServiceCDCs: ["ServiceCDC", "ServiceDataAttribute"],
	ServiceConstructedAttribute: ["SubDataAttribute"],
	ServiceConstructedAttributes: ["ServiceConstructedAttribute", "SubDataAttribute"],
	ServiceDataAttribute: [],
	ServiceNS: [
		"Abbreviation",
		"Abbreviations",
		"ApplicableServices",
		"Changes",
		"Copyright",
		"DataSetMemberOf",
		"FunctionalConstraint",
		"FunctionalConstraints",
		"License",
		"Notice",
		"PresenceCondition",
		"PresenceConditions",
		"Service",
		"ServiceCDC",
		"ServiceCDCs",
		"ServiceConstructedAttribute",
		"ServiceConstructedAttributes",
		"ServiceDataAttribute",
		"ServiceTypeRealization",
		"ServiceTypeRealizations",
		"SubDataAttribute"
	],
	ServiceNsUsage: ["AppliesTo"],
	ServiceParameter: [],
	ServiceTypeRealization: ["SubDataAttribute"],
	ServiceTypeRealizations: ["ServiceTypeRealization", "SubDataAttribute"],
	SubDataAttribute: [],
	SubDataObject: []
}, yf = {
	Abbreviation: [
		"Abbreviations",
		"NS",
		"ServiceNS"
	],
	Abbreviations: ["NS", "ServiceNS"],
	AbstractLNClass: ["LNClasses", "NS"],
	ApplicableServiceNS: [],
	ApplicableServices: [
		"FunctionalConstraint",
		"FunctionalConstraints",
		"NS",
		"ServiceNS"
	],
	AppliesTo: ["ApplicableServiceNS", "ServiceNsUsage"],
	BasicType: ["BasicTypes", "NS"],
	BasicTypes: ["NS"],
	CDC: ["CDCs", "NS"],
	CDCs: ["NS"],
	Changes: ["NS", "ServiceNS"],
	ConstructedAttribute: ["ConstructedAttributes", "NS"],
	ConstructedAttributes: ["NS"],
	Copyright: [
		"ApplicableServiceNS",
		"NS",
		"NSDoc",
		"ServiceNS"
	],
	DataAttribute: [
		"CDC",
		"CDCs",
		"NS"
	],
	DataObject: [
		"AbstractLNClass",
		"LNClass",
		"LNClasses",
		"NS"
	],
	DataSetMemberOf: [
		"ApplicableServices",
		"FunctionalConstraint",
		"FunctionalConstraints",
		"NS",
		"ServiceNS"
	],
	DependsOn: ["NS"],
	Doc: ["NSDoc"],
	Enumeration: ["Enumerations", "NS"],
	Enumerations: ["NS"],
	FunctionalConstraint: [
		"FunctionalConstraints",
		"NS",
		"ServiceNS"
	],
	FunctionalConstraints: ["NS", "ServiceNS"],
	LNClass: ["LNClasses", "NS"],
	LNClasses: ["NS"],
	License: [
		"ApplicableServiceNS",
		"Copyright",
		"NS",
		"NSDoc",
		"ServiceNS"
	],
	Literal: [
		"Enumeration",
		"Enumerations",
		"NS"
	],
	NS: [],
	NSDoc: [],
	Notice: [
		"ApplicableServiceNS",
		"Copyright",
		"NS",
		"NSDoc",
		"ServiceNS"
	],
	PresenceCondition: [
		"NS",
		"PresenceConditions",
		"ServiceNS"
	],
	PresenceConditions: ["NS", "ServiceNS"],
	Service: [
		"ApplicableServices",
		"FunctionalConstraint",
		"FunctionalConstraints",
		"NS",
		"ServiceNS"
	],
	ServiceCDC: ["ServiceCDCs", "ServiceNS"],
	ServiceCDCs: ["ServiceNS"],
	ServiceConstructedAttribute: ["ServiceConstructedAttributes", "ServiceNS"],
	ServiceConstructedAttributes: ["ServiceNS"],
	ServiceDataAttribute: [
		"ServiceCDC",
		"ServiceCDCs",
		"ServiceNS"
	],
	ServiceNS: [],
	ServiceNsUsage: ["ApplicableServiceNS"],
	ServiceParameter: [
		"CDC",
		"CDCs",
		"NS"
	],
	ServiceTypeRealization: ["ServiceNS", "ServiceTypeRealizations"],
	ServiceTypeRealizations: ["ServiceNS"],
	SubDataAttribute: [
		"ConstructedAttribute",
		"ConstructedAttributes",
		"NS",
		"ServiceConstructedAttribute",
		"ServiceConstructedAttributes",
		"ServiceNS",
		"ServiceTypeRealization",
		"ServiceTypeRealizations"
	],
	SubDataObject: [
		"CDC",
		"CDCs",
		"NS"
	]
}, bf = [
	"BasicTypes",
	"CDCs",
	"ConstructedAttributes",
	"DependsOn",
	"Enumerations",
	"LNClasses",
	"NS"
], Q = {
	Abbreviation: {
		descID: "",
		name: ""
	},
	Abbreviations: {},
	AbstractLNClass: {
		base: "",
		deprecated: "",
		descID: "",
		informative: "",
		name: "",
		titleID: ""
	},
	ApplicableServiceNS: {
		date: "",
		version: ""
	},
	ApplicableServices: {},
	AppliesTo: {
		id: "",
		publicationStage: "",
		release: "",
		revision: "",
		version: ""
	},
	BasicType: {
		descID: "",
		name: ""
	},
	BasicTypes: {},
	CDC: {
		deprecated: "",
		descID: "",
		enumParameterized: "",
		informative: "",
		name: "",
		statistics: "",
		titleID: "",
		typeKindParameterized: "",
		variant: ""
	},
	CDCs: {},
	Changes: {
		changesID: "",
		date: "",
		release: "",
		revision: "",
		tissues: "",
		version: ""
	},
	ConstructedAttribute: {
		deprecated: "",
		descID: "",
		informative: "",
		name: "",
		titleID: "",
		"xsi:type": "",
		typeKindParameterized: ""
	},
	ConstructedAttributes: {},
	Copyright: {},
	DataAttribute: {
		dchg: "",
		defaultValue: "",
		deprecated: "",
		descID: "",
		dupd: "",
		fc: "",
		informative: "",
		isArray: "",
		maxIndexAttribute: "",
		maxValue: "",
		minIndex: "",
		minValue: "",
		name: "",
		presCond: "",
		presCondArgs: "",
		presCondArgsID: "",
		qchg: "",
		sizeAttribute: "",
		type: "",
		typeKind: ""
	},
	DataObject: {
		deprecated: "",
		descID: "",
		dsPresCond: "",
		dsPresCondArgs: "",
		dsPresCondArgsID: "",
		informative: "",
		name: "",
		presCond: "",
		presCondArgs: "",
		presCondArgsID: "",
		transient: "",
		type: "",
		underlyingType: "",
		underlyingTypeKind: ""
	},
	DataSetMemberOf: { cb: "" },
	DependsOn: {
		id: "",
		publicationStage: "",
		release: "",
		revision: "",
		version: ""
	},
	Doc: { id: "" },
	Enumeration: {
		deprecated: "",
		descID: "",
		informative: "",
		inheritedFrom: "",
		name: "",
		titleID: ""
	},
	Enumerations: {},
	FunctionalConstraint: {
		abbreviation: "",
		descID: "",
		titleID: ""
	},
	FunctionalConstraints: {},
	LNClass: {
		base: "",
		canHaveLOG: "",
		deprecated: "",
		descID: "",
		informative: "",
		isExtension: "",
		name: "",
		titleID: ""
	},
	LNClasses: {},
	License: {
		kind: "",
		uri: ""
	},
	Literal: {
		deprecated: "",
		descID: "",
		informative: "",
		literalVal: "",
		name: ""
	},
	NS: {
		descID: "",
		id: "",
		publicationStage: "",
		release: "",
		revision: "",
		umlDate: "",
		umlVersion: "",
		version: ""
	},
	NSDoc: {
		id: "",
		lang: "",
		publicationStage: "",
		release: "",
		revision: "",
		umlDate: "",
		umlVersion: "",
		version: ""
	},
	Notice: {},
	PresenceCondition: {
		argument: "",
		descID: "",
		name: "",
		titleID: ""
	},
	PresenceConditions: {},
	Service: { name: "" },
	ServiceCDC: {
		cdc: "",
		variant: ""
	},
	ServiceCDCs: {},
	ServiceConstructedAttribute: {
		deprecated: "",
		descID: "",
		informative: "",
		name: "",
		titleID: "",
		typeKindParameterized: ""
	},
	ServiceConstructedAttributes: {},
	ServiceDataAttribute: {
		deprecated: "",
		descID: "",
		fc: "",
		informative: "",
		name: "",
		presCond: "",
		presCondArgs: "",
		presCondArgsID: "",
		type: "",
		typeKind: "",
		underlyingType: "",
		underlyingTypeKind: ""
	},
	ServiceNS: {
		descID: "",
		id: "",
		publicationStage: "",
		release: "",
		revision: "",
		umlDate: "",
		umlVersion: "",
		version: ""
	},
	ServiceNsUsage: {
		id: "",
		publicationStage: "",
		release: "",
		revision: "",
		version: ""
	},
	ServiceParameter: {
		defaultValue: "",
		deprecated: "",
		descID: "",
		informative: "",
		maxValue: "",
		minValue: "",
		name: "",
		type: "",
		typeKind: ""
	},
	ServiceTypeRealization: {
		deprecated: "",
		descID: "",
		informative: "",
		name: "",
		titleID: "",
		"xsi:type": "",
		typeKindParameterized: ""
	},
	ServiceTypeRealizations: {},
	SubDataAttribute: {
		defaultValue: "",
		deprecated: "",
		descID: "",
		informative: "",
		isArray: "",
		maxIndexAttribute: "",
		maxValue: "",
		minIndex: "",
		minValue: "",
		name: "",
		presCond: "",
		presCondArgs: "",
		presCondArgsID: "",
		sizeAttribute: "",
		type: "",
		typeKind: ""
	},
	SubDataObject: {
		deprecated: "",
		descID: "",
		informative: "",
		isArray: "",
		maxIndexAttribute: "",
		minIndex: "",
		name: "",
		presCond: "",
		presCondArgs: "",
		presCondArgsID: "",
		sizeAttribute: "",
		type: "",
		underlyingType: "",
		underlyingTypeKind: ""
	}
}, xf = {
	byTag: Q,
	byParent: {
		Abbreviations: { Abbreviation: Q.Abbreviation },
		AbstractLNClass: { DataObject: Q.DataObject },
		ApplicableServiceNS: {
			Copyright: Q.Copyright,
			ServiceNsUsage: Q.ServiceNsUsage
		},
		ApplicableServices: {
			Service: Q.Service,
			DataSetMemberOf: Q.DataSetMemberOf
		},
		BasicTypes: { BasicType: Q.BasicType },
		CDC: {
			SubDataObject: Q.SubDataObject,
			DataAttribute: Q.DataAttribute,
			ServiceParameter: Q.ServiceParameter
		},
		CDCs: { CDC: Q.CDC },
		ConstructedAttribute: { SubDataAttribute: Q.SubDataAttribute },
		ConstructedAttributes: { ConstructedAttribute: Q.ConstructedAttribute },
		Copyright: {
			Notice: Q.Notice,
			License: Q.License
		},
		Enumeration: { Literal: Q.Literal },
		Enumerations: { Enumeration: Q.Enumeration },
		FunctionalConstraint: { ApplicableServices: Q.ApplicableServices },
		FunctionalConstraints: { FunctionalConstraint: Q.FunctionalConstraint },
		LNClass: { DataObject: Q.DataObject },
		LNClasses: {
			AbstractLNClass: Q.AbstractLNClass,
			LNClass: Q.LNClass
		},
		NS: {
			Copyright: Q.Copyright,
			Changes: Q.Changes,
			DependsOn: Q.DependsOn,
			BasicTypes: Q.BasicTypes,
			FunctionalConstraints: Q.FunctionalConstraints,
			PresenceConditions: Q.PresenceConditions,
			Abbreviations: Q.Abbreviations,
			Enumerations: Q.Enumerations,
			ConstructedAttributes: Q.ConstructedAttributes,
			CDCs: Q.CDCs,
			LNClasses: Q.LNClasses
		},
		NSDoc: {
			Copyright: Q.Copyright,
			Doc: Q.Doc
		},
		PresenceConditions: { PresenceCondition: Q.PresenceCondition },
		ServiceCDC: { ServiceDataAttribute: Q.ServiceDataAttribute },
		ServiceCDCs: { ServiceCDC: Q.ServiceCDC },
		ServiceConstructedAttribute: { SubDataAttribute: Q.SubDataAttribute },
		ServiceConstructedAttributes: { ServiceConstructedAttribute: Q.ServiceConstructedAttribute },
		ServiceNS: {
			Copyright: Q.Copyright,
			Changes: Q.Changes,
			FunctionalConstraints: Q.FunctionalConstraints,
			PresenceConditions: Q.PresenceConditions,
			Abbreviations: Q.Abbreviations,
			ServiceTypeRealizations: Q.ServiceTypeRealizations,
			ServiceConstructedAttributes: Q.ServiceConstructedAttributes,
			ServiceCDCs: Q.ServiceCDCs
		},
		ServiceNsUsage: { AppliesTo: Q.AppliesTo },
		ServiceTypeRealization: { SubDataAttribute: Q.SubDataAttribute },
		ServiceTypeRealizations: { ServiceTypeRealization: Q.ServiceTypeRealization }
	}
}, Sf = {
	Abbreviation: {
		tag: "Abbreviation",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of an abbreviation.",
		parents: ["Abbreviations"],
		attributes: {
			sequence: ["descID", "name"],
			details: {
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				name: {
					required: !0,
					type: { builtin: "normalizedString" }
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tAbbreviation"
	},
	Abbreviations: {
		tag: "Abbreviations",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of abbreviations added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
		parents: ["NS", "ServiceNS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["Abbreviation"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "Abbreviation",
				minOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tAbbreviations",
		declarations: {
			1: {
				namespace: {
					prefix: "",
					uri: "http://www.iec.ch/61850/2016/NSD"
				},
				documentation: "List of abbreviations added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
				attributes: {
					sequence: [],
					details: {}
				},
				children: {
					sequence: ["Abbreviation"],
					details: {}
				},
				contentModel: {
					kind: "sequence",
					minOccurs: 1,
					maxOccurs: 1,
					particles: [{
						kind: "element",
						name: "Abbreviation",
						minOccurs: 1
					}]
				},
				constraints: [{
					kind: "unique",
					name: "uniqueAbbreviation",
					namespace: "http://www.iec.ch/61850/2016/NSD",
					selector: [{ steps: [{
						name: "Abbreviation",
						namespace: "http://www.iec.ch/61850/2016/NSD"
					}] }],
					fields: [[{
						steps: [],
						attribute: {
							name: "name",
							namespace: ""
						}
					}]]
				}],
				type: "{http://www.iec.ch/61850/2016/NSD}tAbbreviations"
			},
			2: {
				namespace: {
					prefix: "",
					uri: "http://www.iec.ch/61850/2016/NSD"
				},
				documentation: "List of abbreviations added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
				attributes: {
					sequence: [],
					details: {}
				},
				children: {
					sequence: ["Abbreviation"],
					details: {}
				},
				contentModel: {
					kind: "sequence",
					minOccurs: 1,
					maxOccurs: 1,
					particles: [{
						kind: "element",
						name: "Abbreviation",
						minOccurs: 1
					}]
				},
				constraints: [{
					kind: "unique",
					name: "uniqueAbbreviation_Service",
					namespace: "http://www.iec.ch/61850/2016/NSD",
					selector: [{ steps: [{
						name: "Abbreviation",
						namespace: "http://www.iec.ch/61850/2016/NSD"
					}] }],
					fields: [[{
						steps: [],
						attribute: {
							name: "name",
							namespace: ""
						}
					}]]
				}],
				type: "{http://www.iec.ch/61850/2016/NSD}tAbbreviations"
			}
		}
	},
	AbstractLNClass: {
		tag: "AbstractLNClass",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of an abstract logical node.",
		parents: ["LNClasses"],
		attributes: {
			sequence: [
				"base",
				"deprecated",
				"descID",
				"informative",
				"name",
				"titleID"
			],
			details: {
				base: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: ["DataObject"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "DataObject"
				}]
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueDataObjectAbstractLNClass",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "DataObject",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tAbstractLNClass"
	},
	ApplicableServiceNS: {
		tag: "ApplicableServiceNS",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Root element of a file holding the allowed usages of ServiceNS-es.",
		global: !0,
		parents: [],
		attributes: {
			sequence: ["date", "version"],
			details: {
				date: {
					required: !0,
					type: { builtin: "dateTime" }
				},
				version: {
					required: !0,
					type: { builtin: "unsignedInt" }
				}
			}
		},
		children: {
			sequence: ["Copyright", "ServiceNsUsage"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "Copyright",
					maxOccurs: 1
				}]
			}, {
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "ServiceNsUsage",
					minOccurs: 1
				}]
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tApplicableServiceNS"
	},
	ApplicableServices: {
		tag: "ApplicableServices",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: ["FunctionalConstraint"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["Service", "DataSetMemberOf"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "Service"
			}, {
				kind: "element",
				name: "DataSetMemberOf"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueDataSetMemberOf",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "DataSetMemberOf",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "cb",
					namespace: ""
				}
			}]]
		}, {
			kind: "unique",
			name: "uniqueService",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "Service",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tApplicableServices"
	},
	AppliesTo: {
		tag: "AppliesTo",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "References to namespaces this ServiceNS can be used with.",
		parents: ["ServiceNsUsage"],
		attributes: {
			sequence: [
				"id",
				"publicationStage",
				"release",
				"revision",
				"version"
			],
			details: {
				id: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { pattern: [["[\\u{0}-\\u{7F}]+"]] }
					}
				},
				publicationStage: {
					default: "IS",
					type: {
						builtin: "token",
						facets: { enumeration: [
							"WD",
							"CD",
							"CDV",
							"DTS",
							"DTR",
							"FDIS",
							"TS",
							"TR",
							"IS"
						] }
					}
				},
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: [],
			details: {}
		}
	},
	BasicType: {
		tag: "BasicType",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: ["BasicTypes"],
		attributes: {
			sequence: ["descID", "name"],
			details: {
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				name: {
					required: !0,
					type: {
						builtin: "token",
						facets: { minLength: 1 }
					}
				}
			}
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tBasicType"
	},
	BasicTypes: {
		tag: "BasicTypes",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of basic types added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones). Note: shall only be used in practice by the 7-2 namespace.",
		parents: ["NS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["BasicType"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "BasicType",
				minOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tBasicTypes"
	},
	CDC: {
		tag: "CDC",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of a common data class.",
		parents: ["CDCs"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"enumParameterized",
				"informative",
				"name",
				"statistics",
				"titleID",
				"typeKindParameterized",
				"variant"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				enumParameterized: {
					default: "false",
					type: { builtin: "boolean" }
				},
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				statistics: {
					default: "false",
					type: { builtin: "boolean" }
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				},
				typeKindParameterized: {
					default: "false",
					type: { builtin: "boolean" }
				},
				variant: { type: { builtin: "token" } }
			},
			identityFields: ["name", "variant"]
		},
		children: {
			sequence: [
				"SubDataObject",
				"DataAttribute",
				"ServiceParameter"
			],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [
				{
					kind: "element",
					name: "SubDataObject"
				},
				{
					kind: "element",
					name: "DataAttribute",
					minOccurs: 1
				},
				{
					kind: "element",
					name: "ServiceParameter",
					maxOccurs: 1
				}
			]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueCDCChild",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tCDC"
	},
	CDCs: {
		tag: "CDCs",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of CDCs added by this namespace. CDCs are not allowed to be extended by another namespace. Note: shall only be used in practice by the 7-3",
		parents: ["NS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["CDC"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "CDC"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueCDC",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "CDC",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}], [{
				steps: [],
				attribute: {
					name: "variant",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tCDCs"
	},
	Changes: {
		tag: "Changes",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "The version/revision/release this namespace is based on, including the TISSUEs implemented in this release.",
		parents: ["NS", "ServiceNS"],
		attributes: {
			sequence: [
				"changesID",
				"date",
				"release",
				"revision",
				"tissues",
				"version"
			],
			details: {
				changesID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				date: { type: { builtin: "date" } },
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				tissues: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tChanges"
	},
	ConstructedAttribute: {
		tag: "ConstructedAttribute",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of a constructed (structured) data attribute.",
		parents: ["ConstructedAttributes"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"informative",
				"name",
				"titleID"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: ["SubDataAttribute"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "SubDataAttribute",
				minOccurs: 1
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueSubDataAttribute",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "SubDataAttribute",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tConstructedAttribute",
		variants: ["{http://www.iec.ch/61850/2016/NSD}tServiceConstructedAttribute"]
	},
	ConstructedAttributes: {
		tag: "ConstructedAttributes",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of Constructed Attributes added by this namespace. Constructed Attributes are not allowed to be extended by another namespace. Note: shall only be used in practice by the 7-3",
		parents: ["NS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["ConstructedAttribute"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "ConstructedAttribute"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueConstructedAttribute",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "ConstructedAttribute",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tConstructedAttributes"
	},
	Copyright: {
		tag: "Copyright",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "The copyright notice attached to the XML",
		global: !0,
		parents: [
			"ApplicableServiceNS",
			"NS",
			"NSDoc",
			"ServiceNS"
		],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["Notice", "License"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "Notice",
				minOccurs: 1,
				maxOccurs: 1
			}, {
				kind: "element",
				name: "License",
				minOccurs: 1,
				maxOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tCopyrightNotice"
	},
	DataAttribute: {
		tag: "DataAttribute",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: ["CDC"],
		attributes: {
			sequence: [
				"dchg",
				"defaultValue",
				"deprecated",
				"descID",
				"dupd",
				"fc",
				"informative",
				"isArray",
				"maxIndexAttribute",
				"maxValue",
				"minIndex",
				"minValue",
				"name",
				"presCond",
				"presCondArgs",
				"presCondArgsID",
				"qchg",
				"sizeAttribute",
				"type",
				"typeKind"
			],
			details: {
				dchg: {
					default: "false",
					type: { builtin: "boolean" }
				},
				defaultValue: { type: { builtin: "normalizedString" } },
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				dupd: {
					default: "false",
					type: { builtin: "boolean" }
				},
				fc: {
					required: !0,
					type: {
						builtin: "token",
						facets: {
							pattern: [["[\\u{0}-\\u{7F}]+"]],
							minLength: 1
						}
					}
				},
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				isArray: {
					default: "false",
					type: { builtin: "boolean" }
				},
				maxIndexAttribute: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				maxValue: { type: { builtin: "decimal" } },
				minIndex: {
					default: "0",
					type: { builtin: "unsignedInt" }
				},
				minValue: { type: { builtin: "decimal" } },
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				presCond: {
					default: "M",
					type: { builtin: "normalizedString" }
				},
				presCondArgs: { type: { builtin: "normalizedString" } },
				presCondArgsID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				qchg: {
					default: "false",
					type: { builtin: "boolean" }
				},
				sizeAttribute: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				type: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				typeKind: {
					default: "BASIC",
					type: { union: [{
						builtin: "token",
						facets: { enumeration: [
							"BASIC",
							"ENUMERATED",
							"CONSTRUCTED"
						] }
					}, {
						builtin: "token",
						facets: { enumeration: ["undefined"] }
					}] }
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tDataAttribute"
	},
	DataObject: {
		tag: "DataObject",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Child Data Object of the logical node.",
		parents: ["AbstractLNClass", "LNClass"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"dsPresCond",
				"dsPresCondArgs",
				"dsPresCondArgsID",
				"informative",
				"name",
				"presCond",
				"presCondArgs",
				"presCondArgsID",
				"transient",
				"type",
				"underlyingType",
				"underlyingTypeKind"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				dsPresCond: {
					default: "M",
					type: { builtin: "normalizedString" }
				},
				dsPresCondArgs: { type: { builtin: "normalizedString" } },
				dsPresCondArgsID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1,
							maxLength: 12
						}
					}
				},
				presCond: {
					default: "M",
					type: { builtin: "normalizedString" }
				},
				presCondArgs: { type: { builtin: "normalizedString" } },
				presCondArgsID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				transient: {
					default: "false",
					type: { builtin: "boolean" }
				},
				type: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				underlyingType: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				underlyingTypeKind: { type: {
					builtin: "token",
					facets: { enumeration: [
						"BASIC",
						"ENUMERATED",
						"CONSTRUCTED"
					] }
				} }
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tDataObject"
	},
	DataSetMemberOf: {
		tag: "DataSetMemberOf",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "An attribute of this FC can be member of a dataset for a control block type indicated by attribute cb if and only if this element is present.",
		parents: ["ApplicableServices"],
		attributes: {
			sequence: ["cb"],
			details: { cb: {
				required: !0,
				type: {
					builtin: "normalizedString",
					facets: { enumeration: [
						"RCB",
						"LCB",
						"GoCB",
						"SVCB"
					] }
				}
			} },
			identityFields: ["cb"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tDataSetMemberOf"
	},
	DependsOn: {
		tag: "DependsOn",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "The namespace identification this namespace depends on (and whose definitions are imported into this one).",
		parents: ["NS"],
		attributes: {
			sequence: [
				"id",
				"publicationStage",
				"release",
				"revision",
				"version"
			],
			details: {
				id: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { pattern: [["[\\u{0}-\\u{7F}]+"]] }
					}
				},
				publicationStage: {
					default: "IS",
					type: {
						builtin: "token",
						facets: { enumeration: [
							"WD",
							"CD",
							"CDV",
							"DTS",
							"DTR",
							"FDIS",
							"TS",
							"TR",
							"IS"
						] }
					}
				},
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: [],
			details: {}
		}
	},
	Doc: {
		tag: "Doc",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of documentation identifiers and corresponding documentation strings in the corresponding language.",
		parents: ["NSDoc"],
		attributes: {
			sequence: ["id"],
			details: { id: {
				required: !0,
				type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				}
			} },
			identityFields: ["id"]
		},
		children: {
			sequence: [],
			any: !0,
			details: {}
		},
		contentModel: {
			kind: "sequence",
			particles: [{
				kind: "any",
				notNamespace: [],
				processContents: "lax",
				minOccurs: 1,
				maxOccurs: 1
			}]
		},
		textContent: {},
		type: "{http://www.iec.ch/61850/2016/NSD}tDoc"
	},
	Enumeration: {
		tag: "Enumeration",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of an enumeration.",
		parents: ["Enumerations"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"informative",
				"inheritedFrom",
				"name",
				"titleID"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				inheritedFrom: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: ["Literal"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "Literal",
				minOccurs: 1
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueLiteralName",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "Literal",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}, {
			kind: "unique",
			name: "uniqueLiteralVal",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "Literal",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "literalVal",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tEnumeration"
	},
	Enumerations: {
		tag: "Enumerations",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of Enumerations added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones).",
		parents: ["NS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["Enumeration"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "Enumeration"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueEnumeration",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "Enumeration",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tEnumerations"
	},
	FunctionalConstraint: {
		tag: "FunctionalConstraint",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of a Functional Constraint.",
		parents: ["FunctionalConstraints"],
		attributes: {
			sequence: [
				"abbreviation",
				"descID",
				"titleID"
			],
			details: {
				abbreviation: {
					required: !0,
					type: {
						builtin: "token",
						facets: {
							pattern: [["[\\u{0}-\\u{7F}]+"]],
							minLength: 1
						}
					}
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				titleID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} }
			},
			identityFields: ["abbreviation"]
		},
		children: {
			sequence: ["ApplicableServices"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "ApplicableServices",
				maxOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tFunctionalConstraint"
	},
	FunctionalConstraints: {
		tag: "FunctionalConstraints",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of Functional Constraints added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones).",
		parents: ["NS", "ServiceNS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["FunctionalConstraint"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "FunctionalConstraint",
				minOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tFunctionalConstraints",
		declarations: {
			1: {
				namespace: {
					prefix: "",
					uri: "http://www.iec.ch/61850/2016/NSD"
				},
				documentation: "List of Functional Constraints added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones).",
				attributes: {
					sequence: [],
					details: {}
				},
				children: {
					sequence: ["FunctionalConstraint"],
					details: {}
				},
				contentModel: {
					kind: "sequence",
					minOccurs: 1,
					maxOccurs: 1,
					particles: [{
						kind: "element",
						name: "FunctionalConstraint",
						minOccurs: 1
					}]
				},
				constraints: [{
					kind: "unique",
					name: "uniqueFunctionalConstraint",
					namespace: "http://www.iec.ch/61850/2016/NSD",
					selector: [{ steps: [{
						name: "FunctionalConstraint",
						namespace: "http://www.iec.ch/61850/2016/NSD"
					}] }],
					fields: [[{
						steps: [],
						attribute: {
							name: "abbreviation",
							namespace: ""
						}
					}]]
				}],
				type: "{http://www.iec.ch/61850/2016/NSD}tFunctionalConstraints"
			},
			2: {
				namespace: {
					prefix: "",
					uri: "http://www.iec.ch/61850/2016/NSD"
				},
				documentation: "List of Functional Constraints added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
				attributes: {
					sequence: [],
					details: {}
				},
				children: {
					sequence: ["FunctionalConstraint"],
					details: {}
				},
				contentModel: {
					kind: "sequence",
					minOccurs: 1,
					maxOccurs: 1,
					particles: [{
						kind: "element",
						name: "FunctionalConstraint",
						minOccurs: 1
					}]
				},
				constraints: [{
					kind: "unique",
					name: "uniqueFunctionalConstraint_Service",
					namespace: "http://www.iec.ch/61850/2016/NSD",
					selector: [{ steps: [{
						name: "FunctionalConstraint",
						namespace: "http://www.iec.ch/61850/2016/NSD"
					}] }],
					fields: [[{
						steps: [],
						attribute: {
							name: "abbreviation",
							namespace: ""
						}
					}]]
				}],
				type: "{http://www.iec.ch/61850/2016/NSD}tFunctionalConstraints"
			}
		}
	},
	LNClass: {
		tag: "LNClass",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of a (non-abstract) logical node.",
		parents: ["LNClasses"],
		attributes: {
			sequence: [
				"base",
				"canHaveLOG",
				"deprecated",
				"descID",
				"informative",
				"isExtension",
				"name",
				"titleID"
			],
			details: {
				base: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				canHaveLOG: {
					default: "false",
					type: { builtin: "boolean" }
				},
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				isExtension: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: { pattern: [["LLN0", "[A-Z]{4}"]] }
					}
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: ["DataObject"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "DataObject"
				}]
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueDataObject",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "DataObject",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tLNClass"
	},
	LNClasses: {
		tag: "LNClasses",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of LNClasses added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones).",
		parents: ["NS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["AbstractLNClass", "LNClass"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "AbstractLNClass"
			}, {
				kind: "element",
				name: "LNClass"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueAbstractLNClass",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "AbstractLNClass",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}, {
			kind: "unique",
			name: "uniqueLNClass",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "LNClass",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tLNClasses"
	},
	License: {
		tag: "License",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "The license definition.",
		parents: ["Copyright"],
		attributes: {
			sequence: ["kind", "uri"],
			details: {
				kind: { type: {
					builtin: "Name",
					facets: { enumeration: [
						"Standard",
						"Private",
						"None"
					] }
				} },
				uri: { type: { builtin: "normalizedString" } }
			}
		},
		children: {
			sequence: [],
			details: {}
		},
		textContent: {},
		type: "{http://www.iec.ch/61850/2016/NSD}tLicense"
	},
	Literal: {
		tag: "Literal",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: ["Enumeration"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"informative",
				"literalVal",
				"name"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				literalVal: {
					required: !0,
					type: { builtin: "int" }
				},
				name: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]*"]],
							maxLength: 127
						}
					}
				}
			},
			identityFields: ["literalVal", "name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tLiteral"
	},
	NS: {
		tag: "NS",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Root element of a namespace definition (NSD) file.",
		global: !0,
		parents: [],
		attributes: {
			sequence: [
				"descID",
				"id",
				"publicationStage",
				"release",
				"revision",
				"umlDate",
				"umlVersion",
				"version"
			],
			details: {
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				id: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { pattern: [["[\\u{0}-\\u{7F}]+"]] }
					}
				},
				publicationStage: {
					default: "IS",
					type: {
						builtin: "token",
						facets: { enumeration: [
							"WD",
							"CD",
							"CDV",
							"DTS",
							"DTR",
							"FDIS",
							"TS",
							"TR",
							"IS"
						] }
					}
				},
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				umlDate: { type: { builtin: "dateTime" } },
				umlVersion: { type: {
					builtin: "Name",
					facets: { minLength: 1 }
				} },
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: [
				"Copyright",
				"Changes",
				"DependsOn",
				"BasicTypes",
				"FunctionalConstraints",
				"PresenceConditions",
				"Abbreviations",
				"Enumerations",
				"ConstructedAttributes",
				"CDCs",
				"LNClasses"
			],
			details: {
				FunctionalConstraints: { declarations: { "http://www.iec.ch/61850/2016/NSD": ["1"] } },
				PresenceConditions: { declarations: { "http://www.iec.ch/61850/2016/NSD": ["1"] } },
				Abbreviations: { declarations: { "http://www.iec.ch/61850/2016/NSD": ["1"] } }
			}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "Copyright",
					maxOccurs: 1
				}]
			}, {
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [
					{
						kind: "element",
						name: "Changes",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "DependsOn",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "BasicTypes",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "FunctionalConstraints",
						maxOccurs: 1,
						declaration: "1"
					},
					{
						kind: "element",
						name: "PresenceConditions",
						maxOccurs: 1,
						declaration: "1"
					},
					{
						kind: "element",
						name: "Abbreviations",
						maxOccurs: 1,
						declaration: "1"
					},
					{
						kind: "element",
						name: "Enumerations",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "ConstructedAttributes",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "CDCs",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "LNClasses",
						maxOccurs: 1
					}
				]
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tNS"
	},
	NSDoc: {
		tag: "NSDoc",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Root element of a file holding the documentation strings of an NSD file (NSDOC).",
		global: !0,
		parents: [],
		attributes: {
			sequence: [
				"id",
				"lang",
				"publicationStage",
				"release",
				"revision",
				"umlDate",
				"umlVersion",
				"version"
			],
			details: {
				id: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { pattern: [["[\\u{0}-\\u{7F}]+"]] }
					}
				},
				lang: {
					required: !0,
					type: { builtin: "language" }
				},
				publicationStage: {
					default: "IS",
					type: {
						builtin: "token",
						facets: { enumeration: [
							"WD",
							"CD",
							"CDV",
							"DTS",
							"DTR",
							"FDIS",
							"TS",
							"TR",
							"IS"
						] }
					}
				},
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				umlDate: { type: { builtin: "dateTime" } },
				umlVersion: { type: {
					builtin: "Name",
					facets: { minLength: 1 }
				} },
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: ["Copyright", "Doc"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "Copyright",
					maxOccurs: 1
				}]
			}, {
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "Doc",
					minOccurs: 1
				}]
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueDocID",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "Doc",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "id",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tNSDoc"
	},
	Notice: {
		tag: "Notice",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "The textual copyright notice.",
		parents: ["Copyright"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: [],
			details: {}
		},
		textContent: {},
		type: "{http://www.iec.ch/61850/2016/NSD}tNotice"
	},
	PresenceCondition: {
		tag: "PresenceCondition",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Definition of a presence condition.",
		parents: ["PresenceConditions"],
		attributes: {
			sequence: [
				"argument",
				"descID",
				"name",
				"titleID"
			],
			details: {
				argument: { type: { builtin: "normalizedString" } },
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				name: {
					required: !0,
					type: { builtin: "normalizedString" }
				},
				titleID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} }
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tPresenceCondition"
	},
	PresenceConditions: {
		tag: "PresenceConditions",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of presence conditions added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones.).",
		parents: ["NS", "ServiceNS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["PresenceCondition"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "PresenceCondition",
				minOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tPresenceConditions",
		declarations: {
			1: {
				namespace: {
					prefix: "",
					uri: "http://www.iec.ch/61850/2016/NSD"
				},
				documentation: "List of presence conditions added by this namespace. Is cumulative to those defined in namespaces this one DependsOn (may not redefine \"included\" ones.).",
				attributes: {
					sequence: [],
					details: {}
				},
				children: {
					sequence: ["PresenceCondition"],
					details: {}
				},
				contentModel: {
					kind: "sequence",
					minOccurs: 1,
					maxOccurs: 1,
					particles: [{
						kind: "element",
						name: "PresenceCondition",
						minOccurs: 1
					}]
				},
				constraints: [{
					kind: "unique",
					name: "uniquePresenceCondition",
					namespace: "http://www.iec.ch/61850/2016/NSD",
					selector: [{ steps: [{
						name: "PresenceCondition",
						namespace: "http://www.iec.ch/61850/2016/NSD"
					}] }],
					fields: [[{
						steps: [],
						attribute: {
							name: "name",
							namespace: ""
						}
					}]]
				}],
				type: "{http://www.iec.ch/61850/2016/NSD}tPresenceConditions"
			},
			2: {
				namespace: {
					prefix: "",
					uri: "http://www.iec.ch/61850/2016/NSD"
				},
				documentation: "List of presence conditions added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
				attributes: {
					sequence: [],
					details: {}
				},
				children: {
					sequence: ["PresenceCondition"],
					details: {}
				},
				contentModel: {
					kind: "sequence",
					minOccurs: 1,
					maxOccurs: 1,
					particles: [{
						kind: "element",
						name: "PresenceCondition",
						minOccurs: 1
					}]
				},
				constraints: [{
					kind: "unique",
					name: "uniquePresenceCondition_Service",
					namespace: "http://www.iec.ch/61850/2016/NSD",
					selector: [{ steps: [{
						name: "PresenceCondition",
						namespace: "http://www.iec.ch/61850/2016/NSD"
					}] }],
					fields: [[{
						steps: [],
						attribute: {
							name: "name",
							namespace: ""
						}
					}]]
				}],
				type: "{http://www.iec.ch/61850/2016/NSD}tPresenceConditions"
			}
		}
	},
	Service: {
		tag: "Service",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "If present, indicates that the service with given name applies to attributes with the specified FC (otherwise it may not be used).",
		parents: ["ApplicableServices"],
		attributes: {
			sequence: ["name"],
			details: { name: {
				required: !0,
				type: {
					builtin: "token",
					facets: { enumeration: /* @__PURE__ */ "Associate.Abort.Release.GetServerDirectory.GetLogicalDeviceDirectory.GetAllDataValues.GetDataValues.SetDataValues.GetDataDirectory.GetDataDefinition.GetDataSetValues.SetDataSetValues.CreateDataSet.DeleteDataSet.GetDataSetDirectory.SelectActiveSG.SelectEditSG.SetEditSGValue.ConfirmEditSGValues.GetEditSGValue.GetSGCBValues.Report.GetBRCBValues.SetBRCBValues.GetURCBValues.SetURCBValues.GetLCBValues.SetLCBValues.QueryLogByTime.QueryLogAfter.GetLogStatusValues.SendGOOSEMessage.GetGoCBValues.SetGoCBValues.GetGoReference.GetGOOSEElementNumber.SendMSVMessage.GetMSVCBValues.SetMSVCBValues.SendUSVMessage.GetUSVCBValues.SetUSVCBValues.Select.SelectWithValue.Cancel.Operate.CommandTermination.TimeActivatedOperate.GetFile.SetFile.DeleteFile.GetFileAttributeValues.TimeSynchronization.InternalChange.GetLogicalNodeDirectory.GetMsvReference.GetMSVElementNumber.GetUsvReference.GetUSVElementNumber".split(".") }
				}
			} },
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		}
	},
	ServiceCDC: {
		tag: "ServiceCDC",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "CDC extensions for control in this service namespace.",
		parents: ["ServiceCDCs"],
		attributes: {
			sequence: ["cdc", "variant"],
			details: {
				cdc: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				variant: { type: { builtin: "token" } }
			},
			identityFields: ["cdc", "variant"]
		},
		children: {
			sequence: ["ServiceDataAttribute"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "ServiceDataAttribute",
				minOccurs: 1
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueServiceCDCChild",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "ServiceDataAttribute",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceCDC"
	},
	ServiceCDCs: {
		tag: "ServiceCDCs",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of service CDCs added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
		parents: ["ServiceNS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["ServiceCDC"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "ServiceCDC"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueServiceCDC",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "ServiceCDC",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "cdc",
					namespace: ""
				}
			}], [{
				steps: [],
				attribute: {
					name: "variant",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceCDCs"
	},
	ServiceConstructedAttribute: {
		tag: "ServiceConstructedAttribute",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Realization of Part 7-2 abstract types or constructed attributes needed for control services. Note: in SCL instance files, the ProtNs element shall be specified for these.",
		parents: ["ServiceConstructedAttributes"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"informative",
				"name",
				"titleID",
				"typeKindParameterized"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				},
				typeKindParameterized: {
					default: "false",
					type: { builtin: "boolean" }
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: ["SubDataAttribute"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "SubDataAttribute",
					minOccurs: 1
				}]
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueSubDataAttribute_Service",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "SubDataAttribute",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceConstructedAttribute"
	},
	ServiceConstructedAttributes: {
		tag: "ServiceConstructedAttributes",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of service constructed attributes added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
		parents: ["ServiceNS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["ServiceConstructedAttribute"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "ServiceConstructedAttribute"
			}]
		},
		constraints: [{
			kind: "unique",
			name: "uniqueServiceConstructedAttribute",
			namespace: "http://www.iec.ch/61850/2016/NSD",
			selector: [{ steps: [{
				name: "ServiceConstructedAttribute",
				namespace: "http://www.iec.ch/61850/2016/NSD"
			}] }],
			fields: [[{
				steps: [],
				attribute: {
					name: "name",
					namespace: ""
				}
			}]]
		}],
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceConstructedAttributes"
	},
	ServiceDataAttribute: {
		tag: "ServiceDataAttribute",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Data attribute to be used as service parameter.",
		parents: ["ServiceCDC"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"fc",
				"informative",
				"name",
				"presCond",
				"presCondArgs",
				"presCondArgsID",
				"type",
				"typeKind",
				"underlyingType",
				"underlyingTypeKind"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				fc: {
					required: !0,
					type: {
						builtin: "token",
						facets: {
							pattern: [["[\\u{0}-\\u{7F}]+"]],
							minLength: 1
						}
					}
				},
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				presCond: {
					default: "M",
					type: { builtin: "normalizedString" }
				},
				presCondArgs: { type: { builtin: "normalizedString" } },
				presCondArgsID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				type: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				typeKind: {
					default: "BASIC",
					type: { union: [{
						builtin: "token",
						facets: { enumeration: [
							"BASIC",
							"ENUMERATED",
							"CONSTRUCTED"
						] }
					}, {
						builtin: "token",
						facets: { enumeration: ["undefined"] }
					}] }
				},
				underlyingType: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				underlyingTypeKind: { type: {
					builtin: "token",
					facets: { enumeration: [
						"BASIC",
						"ENUMERATED",
						"CONSTRUCTED"
					] }
				} }
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceDataAttribute"
	},
	ServiceNS: {
		tag: "ServiceNS",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Root element of a service namespace definition (SNSD) file.",
		global: !0,
		parents: [],
		attributes: {
			sequence: [
				"descID",
				"id",
				"publicationStage",
				"release",
				"revision",
				"umlDate",
				"umlVersion",
				"version"
			],
			details: {
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				id: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { pattern: [["[\\u{0}-\\u{7F}]+"]] }
					}
				},
				publicationStage: {
					default: "IS",
					type: {
						builtin: "token",
						facets: { enumeration: [
							"WD",
							"CD",
							"CDV",
							"DTS",
							"DTR",
							"FDIS",
							"TS",
							"TR",
							"IS"
						] }
					}
				},
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				umlDate: { type: { builtin: "dateTime" } },
				umlVersion: { type: {
					builtin: "Name",
					facets: { minLength: 1 }
				} },
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: [
				"Copyright",
				"Changes",
				"FunctionalConstraints",
				"PresenceConditions",
				"Abbreviations",
				"ServiceTypeRealizations",
				"ServiceConstructedAttributes",
				"ServiceCDCs"
			],
			details: {
				FunctionalConstraints: { declarations: { "http://www.iec.ch/61850/2016/NSD": ["2"] } },
				PresenceConditions: { declarations: { "http://www.iec.ch/61850/2016/NSD": ["2"] } },
				Abbreviations: { declarations: { "http://www.iec.ch/61850/2016/NSD": ["2"] } }
			}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [{
					kind: "element",
					name: "Copyright",
					maxOccurs: 1
				}]
			}, {
				kind: "sequence",
				minOccurs: 1,
				maxOccurs: 1,
				particles: [
					{
						kind: "element",
						name: "Changes",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "FunctionalConstraints",
						maxOccurs: 1,
						declaration: "2"
					},
					{
						kind: "element",
						name: "PresenceConditions",
						maxOccurs: 1,
						declaration: "2"
					},
					{
						kind: "element",
						name: "Abbreviations",
						maxOccurs: 1,
						declaration: "2"
					},
					{
						kind: "element",
						name: "ServiceTypeRealizations",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "ServiceConstructedAttributes",
						maxOccurs: 1
					},
					{
						kind: "element",
						name: "ServiceCDCs",
						maxOccurs: 1
					}
				]
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceNS"
	},
	ServiceNsUsage: {
		tag: "ServiceNsUsage",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Specification of a ServiceNS and all NS it can be used for.",
		parents: ["ApplicableServiceNS"],
		attributes: {
			sequence: [
				"id",
				"publicationStage",
				"release",
				"revision",
				"version"
			],
			details: {
				id: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { pattern: [["[\\u{0}-\\u{7F}]+"]] }
					}
				},
				publicationStage: {
					default: "IS",
					type: {
						builtin: "token",
						facets: { enumeration: [
							"WD",
							"CD",
							"CDV",
							"DTS",
							"DTR",
							"FDIS",
							"TS",
							"TR",
							"IS"
						] }
					}
				},
				release: {
					default: "1",
					type: {
						builtin: "unsignedByte",
						facets: { minExclusive: "0" }
					}
				},
				revision: {
					default: "A",
					type: {
						builtin: "token",
						facets: { pattern: [["[A-Z]"]] }
					}
				},
				version: {
					required: !0,
					type: {
						builtin: "unsignedShort",
						facets: {
							minInclusive: "2002",
							maxInclusive: "2099"
						}
					}
				}
			}
		},
		children: {
			sequence: ["AppliesTo"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "AppliesTo",
				minOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceNsUsage"
	},
	ServiceParameter: {
		tag: "ServiceParameter",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: ["CDC"],
		attributes: {
			sequence: [
				"defaultValue",
				"deprecated",
				"descID",
				"informative",
				"maxValue",
				"minValue",
				"name",
				"type",
				"typeKind"
			],
			details: {
				defaultValue: { type: { builtin: "normalizedString" } },
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				maxValue: { type: { builtin: "decimal" } },
				minValue: { type: { builtin: "decimal" } },
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				type: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				typeKind: {
					default: "BASIC",
					type: { union: [{
						builtin: "token",
						facets: { enumeration: [
							"BASIC",
							"ENUMERATED",
							"CONSTRUCTED"
						] }
					}, {
						builtin: "token",
						facets: { enumeration: ["undefined"] }
					}] }
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceParameter"
	},
	ServiceTypeRealization: {
		tag: "ServiceTypeRealization",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "Realization of an abstract type as constructed attribute in the service namespace.",
		parents: ["ServiceTypeRealizations"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"informative",
				"name",
				"titleID"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				titleID: {
					required: !0,
					type: {
						builtin: "normalizedString",
						facets: { minLength: 1 }
					}
				}
			}
		},
		children: {
			sequence: ["SubDataAttribute"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "SubDataAttribute",
				minOccurs: 1
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tConstructedAttribute",
		variants: ["{http://www.iec.ch/61850/2016/NSD}tServiceConstructedAttribute"]
	},
	ServiceTypeRealizations: {
		tag: "ServiceTypeRealizations",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		documentation: "List of service type realization added by this namespace. Is cumulative to those defined in namespaces this one needs (may not redefine \"included\" ones.).",
		parents: ["ServiceNS"],
		attributes: {
			sequence: [],
			details: {}
		},
		children: {
			sequence: ["ServiceTypeRealization"],
			details: {}
		},
		contentModel: {
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "ServiceTypeRealization"
			}]
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tServiceTypeRealizations"
	},
	SubDataAttribute: {
		tag: "SubDataAttribute",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: [
			"ConstructedAttribute",
			"ServiceConstructedAttribute",
			"ServiceTypeRealization"
		],
		attributes: {
			sequence: [
				"defaultValue",
				"deprecated",
				"descID",
				"informative",
				"isArray",
				"maxIndexAttribute",
				"maxValue",
				"minIndex",
				"minValue",
				"name",
				"presCond",
				"presCondArgs",
				"presCondArgsID",
				"sizeAttribute",
				"type",
				"typeKind"
			],
			details: {
				defaultValue: { type: { builtin: "normalizedString" } },
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				isArray: {
					default: "false",
					type: { builtin: "boolean" }
				},
				maxIndexAttribute: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				maxValue: { type: { builtin: "decimal" } },
				minIndex: {
					default: "0",
					type: { builtin: "unsignedInt" }
				},
				minValue: { type: { builtin: "decimal" } },
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				presCond: {
					default: "M",
					type: { builtin: "normalizedString" }
				},
				presCondArgs: { type: { builtin: "normalizedString" } },
				presCondArgsID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				sizeAttribute: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				type: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				typeKind: {
					default: "BASIC",
					type: { union: [{
						builtin: "token",
						facets: { enumeration: [
							"BASIC",
							"ENUMERATED",
							"CONSTRUCTED"
						] }
					}, {
						builtin: "token",
						facets: { enumeration: ["undefined"] }
					}] }
				}
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tSubDataAttribute"
	},
	SubDataObject: {
		tag: "SubDataObject",
		namespace: {
			prefix: "",
			uri: "http://www.iec.ch/61850/2016/NSD"
		},
		parents: ["CDC"],
		attributes: {
			sequence: [
				"deprecated",
				"descID",
				"informative",
				"isArray",
				"maxIndexAttribute",
				"minIndex",
				"name",
				"presCond",
				"presCondArgs",
				"presCondArgsID",
				"sizeAttribute",
				"type",
				"underlyingType",
				"underlyingTypeKind"
			],
			details: {
				deprecated: {
					default: "false",
					type: { builtin: "boolean" }
				},
				descID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				informative: {
					default: "false",
					type: { builtin: "boolean" }
				},
				isArray: {
					default: "false",
					type: { builtin: "boolean" }
				},
				maxIndexAttribute: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				minIndex: {
					default: "0",
					type: { builtin: "unsignedInt" }
				},
				name: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				presCond: {
					default: "M",
					type: { builtin: "normalizedString" }
				},
				presCondArgs: { type: { builtin: "normalizedString" } },
				presCondArgsID: { type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				} },
				sizeAttribute: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				type: {
					required: !0,
					type: {
						builtin: "Name",
						facets: {
							pattern: [["[\\u{0}-\\u{FF}]+"]],
							minLength: 1
						}
					}
				},
				underlyingType: { type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				} },
				underlyingTypeKind: { type: {
					builtin: "token",
					facets: { enumeration: [
						"BASIC",
						"ENUMERATED",
						"CONSTRUCTED"
					] }
				} }
			},
			identityFields: ["name"]
		},
		children: {
			sequence: [],
			details: {}
		},
		type: "{http://www.iec.ch/61850/2016/NSD}tSubDataObject"
	}
}, Cf = { "{http://www.iec.ch/61850/2016/NSD}tServiceConstructedAttribute": {
	attributes: {
		sequence: [
			"deprecated",
			"descID",
			"informative",
			"name",
			"titleID",
			"typeKindParameterized"
		],
		details: {
			deprecated: {
				default: "false",
				type: { builtin: "boolean" }
			},
			descID: { type: {
				builtin: "normalizedString",
				facets: { minLength: 1 }
			} },
			informative: {
				default: "false",
				type: { builtin: "boolean" }
			},
			name: {
				required: !0,
				type: {
					builtin: "Name",
					facets: {
						pattern: [["[\\u{0}-\\u{FF}]+"]],
						minLength: 1
					}
				}
			},
			titleID: {
				required: !0,
				type: {
					builtin: "normalizedString",
					facets: { minLength: 1 }
				}
			},
			typeKindParameterized: {
				default: "false",
				type: { builtin: "boolean" }
			}
		}
	},
	children: {
		sequence: ["SubDataAttribute"],
		details: {}
	},
	contentModel: {
		kind: "sequence",
		minOccurs: 1,
		maxOccurs: 1,
		particles: [{
			kind: "sequence",
			minOccurs: 1,
			maxOccurs: 1,
			particles: [{
				kind: "element",
				name: "SubDataAttribute",
				minOccurs: 1
			}]
		}]
	}
} }, wf = { supportedFileExtensions: [".nsd", ".nsdoc"] }, Tf = {
	singletonElements: bf,
	elements: hf,
	namespaces: {
		default: {
			uri: "http://www.iec.ch/61850/2016/NSD",
			prefix: ""
		},
		xsi: T
	},
	attributes: xf,
	children: gf,
	parents: _f,
	descendants: vf,
	ancestors: yf,
	database: { recordSchema: {
		primaryKey: "id",
		indexes: [
			"tagName",
			"parent.id",
			"parent.tagName"
		],
		compoundIndexes: [["id", "tagName"]],
		arrayIndexes: ["children.id", "children.tagName"]
	} },
	io: wf,
	definition: Sf,
	types: Cf
}, Ef = /* @__PURE__ */ ff({ dialecte: no({
	id: "nsd/v2017A",
	version: mf,
	configs: {
		nsd: {
			...Tf,
			rootElementName: "NS"
		},
		nsdoc: {
			...Tf,
			rootElementName: "NSDoc"
		}
	},
	defaultConfigKey: "nsd",
	extensions: {}
}) }), Df = "SET-LIBRARY-NSD", Of = null;
function kf() {
	return Of ||= Ef({ storage: pe() }).open(Df);
}
var Af = t(0);
function jf() {
	Af.value++;
}
async function Mf(e) {
	let { query: t } = e, n = await t.getRoot(), r = await t.getAttribute(n, { name: "id" }), i = await t.getAttribute(n, { name: "version" }), a = await t.getAttribute(n, { name: "revision" }), o = await t.getAttribute(n, { name: "release" });
	if (!r || !i || !a) throw Error("Missing required NS attributes. Expected id, version, revision.");
	if (n.tagName === "NSDoc") return {
		id: r,
		version: i,
		revision: a,
		release: o ?? "",
		dependencies: [],
		isExtension: !1,
		isNsdoc: !0
	};
	let s = await t.getChildren(n, "DependsOn"), c = [];
	for (let e of s) {
		let n = await t.getAttribute(e, { name: "id" }), r = await t.getAttribute(e, { name: "version" }), i = await t.getAttribute(e, { name: "revision" }), a = await t.getAttribute(e, { name: "release" });
		n && r && i && c.push({
			id: n,
			version: r,
			revision: i,
			release: a ?? ""
		});
	}
	let l = await t.getRecordsByTagName("LNClass"), u = !1;
	for (let e of l) if (await t.getAttribute(e, { name: "isExtension" }) === "true") {
		u = !0;
		break;
	}
	return {
		id: r,
		version: i,
		revision: a,
		release: o ?? "",
		dependencies: c,
		isExtension: u,
		isNsdoc: !1
	};
}
function Nf(e) {
	let t = [
		e.version,
		e.revision?.toUpperCase(),
		e.release
	].filter((e) => !!e);
	return t.length ? t.join(".") : "-";
}
var Pf = [
	"ASG",
	"CSG",
	"CUG",
	"CURVE",
	"ENG",
	"ING",
	"SPG",
	"TSG",
	"VSG"
], Ff = {
	DPL: {
		category: "Descriptions",
		subCategory: "Description information (§7.8)",
		fullName: "Device name plate"
	},
	LPL: {
		category: "Descriptions",
		subCategory: "Description information (§7.8)",
		fullName: "Logical node name plate"
	},
	CSD: {
		category: "Descriptions",
		subCategory: "Description information (§7.8)",
		fullName: "Curve shape description"
	},
	VSD: {
		category: "Descriptions",
		subCategory: "Description information (§7.8)",
		fullName: "Visible string description"
	},
	SPS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Single point status"
	},
	DPS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Double point status"
	},
	INS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Integer status"
	},
	ENS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Enumerated status"
	},
	ACT: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Protection activation information"
	},
	ACD: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Directional protection activation information"
	},
	SEC: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Security violation counting"
	},
	BCR: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Binary counter reading"
	},
	HST: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Histogram"
	},
	VSS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Visible string status"
	},
	ORS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Object reference status"
	},
	TCS: {
		category: "Status Information",
		subCategory: "Status information (§7.3)",
		fullName: "Time value status"
	},
	MV: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Measured value"
	},
	CMV: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Complex measured value"
	},
	SAV: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Sampled value"
	},
	WYE: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Phase-to-ground/neutral three-phase measured values"
	},
	DEL: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Phase-to-phase three-phase measured values"
	},
	SEQ: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Sequence"
	},
	HMV: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Harmonic value"
	},
	HWYE: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Harmonic value for WYE"
	},
	HDEL: {
		category: "Status Information",
		subCategory: "Measurand information (§7.4)",
		fullName: "Harmonic value for DEL"
	},
	CST: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "Common service tracking"
	},
	BTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "Buffered report tracking service"
	},
	UTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "Unbuffered report tracking service"
	},
	LTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "Log control block tracking service"
	},
	GTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "GOOSE control block tracking service"
	},
	MTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "MSVCB tracking service"
	},
	NTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "USVCB tracking service"
	},
	STS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "SGCB tracking service"
	},
	CTS: {
		category: "Status Information",
		subCategory: "Service tracking (§7.9)",
		fullName: "Control service tracking"
	},
	SPC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Controllable single point"
	},
	DPC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Controllable double point"
	},
	INC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Controllable integer status"
	},
	ENC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Controllable enumerated status"
	},
	BSC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Binary controlled step position information"
	},
	ISC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Integer controlled step position information"
	},
	APC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Controllable analogue process value"
	},
	BAC: {
		category: "Controls",
		subCategory: "Controls (§7.5)",
		fullName: "Binary controlled analogue process value"
	},
	SPG: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Single point setting"
	},
	ING: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Integer status setting"
	},
	ENG: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Enumerated status setting"
	},
	ORG: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Object reference setting"
	},
	TSG: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Time setting"
	},
	CUG: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Currency setting"
	},
	VSG: {
		category: "Settings",
		subCategory: "Status settings (§7.6)",
		fullName: "Visible string setting"
	},
	ASG: {
		category: "Settings",
		subCategory: "Analogue settings (§7.7)",
		fullName: "Analogue setting"
	},
	CURVE: {
		category: "Settings",
		subCategory: "Analogue settings (§7.7)",
		fullName: "Setting curve"
	},
	CSG: {
		category: "Settings",
		subCategory: "Analogue settings (§7.7)",
		fullName: "Curve shape setting"
	}
};
async function If() {
	let e = await Gf(), t = [];
	for (let n of e.nsdDocs) {
		let r = await n.document.query.getRecordsByTagName("LNClass");
		for (let i of r) {
			let r = $(i, "name");
			if (!r || $(i, "isExtension") === "true") continue;
			let a = await $f(e, r);
			t.push({
				lnClass: r,
				documentId: n.documentId,
				namespace: n.namespace,
				extendedBy: a.map((e) => e.doc.namespace)
			});
		}
	}
	return t.sort(function(e, t) {
		return e.lnClass.localeCompare(t.lnClass) || e.namespace.label.localeCompare(t.namespace.label);
	});
}
async function Lf(e) {
	let t = await Gf(), n = t.nsdDocs.find(function(t) {
		return t.documentId === e.documentId;
	});
	if (!n) throw Error(`NSD document not found: ${e.documentId}`);
	let r = await Qf(t, n, e.lnClass);
	if (!r.length) throw Error(`LNClass not found: ${e.lnClass}`);
	let i = await $f(t, e.lnClass), a = [...r, ...i], o = [], s = /* @__PURE__ */ new Set();
	for (let n of a) {
		let r = {
			tagName: n.tagName,
			id: n.record.id
		}, i = await n.doc.document.query.getChildren(r, "DataObject");
		for (let r of i) {
			let i = $(r, "name");
			i && !s.has(i) && (s.add(i), o.push(await tp(t, {
				record: r,
				declaringClass: n.name,
				requestedClass: e.lnClass,
				namespace: n.doc.namespace
			})));
		}
	}
	return {
		lnClass: e.lnClass,
		namespace: n.namespace,
		members: o
	};
}
async function Rf() {
	let e = await Gf(), t = [];
	for (let [n, r] of e.cdcs) {
		let i = $(r.record, "titleID") || void 0;
		t.push({
			name: n,
			enumParameterized: $(r.record, "enumParameterized") === "true",
			descId: $(r.record, "descID") || void 0,
			titleId: i,
			title: await Vf(e, i),
			categoryLabel: Ff[n]?.category,
			namespace: r.doc.namespace
		});
	}
	return t.sort(function(e, t) {
		return e.name.localeCompare(t.name);
	});
}
async function zf(e) {
	return np(await Gf(), {
		cdcName: e.cdc,
		parameterizedEnumName: e.parameterizedEnumName,
		seen: /* @__PURE__ */ new Set()
	});
}
async function Bf(e) {
	if (e) return Vf(await Gf(), e);
}
async function Vf(e, t) {
	if (t) for (let n of e.nsdocDocs) {
		let e = (await n.query.findByAttributes({
			tagName: "Doc",
			attributes: { id: t }
		}))[0]?.value.trim();
		if (e) return e;
	}
}
async function Hf(e) {
	let t = (await Gf()).presenceConditions.get(e);
	if (!t) return;
	let n = $(t.record, "descID") || void 0;
	return {
		name: e,
		descId: n,
		description: await Bf(n)
	};
}
var Uf, Wf = -1;
function Gf() {
	return Uf && Wf === Af.value || (Wf = Af.value, Uf = Kf()), Uf;
}
async function Kf() {
	let e = await kf(), t = await e.getDocuments(), n = {
		nsdDocs: [],
		nsdocDocs: [],
		cdcs: /* @__PURE__ */ new Map(),
		cdcVariants: /* @__PURE__ */ new Map(),
		enumerations: /* @__PURE__ */ new Map(),
		constructedAttributes: /* @__PURE__ */ new Map(),
		presenceConditions: /* @__PURE__ */ new Map()
	};
	for (let r of t) {
		let t = e.openDocument(r.id), i = await Mf(t);
		if (i.isNsdoc) {
			n.nsdocDocs.push(t);
			continue;
		}
		let a = {
			documentId: r.id,
			document: t,
			namespace: Zf(i)
		};
		n.nsdDocs.push(a), await qf(n, a);
	}
	return n;
}
async function qf(e, t) {
	let { query: n } = t.document, r = [
		{
			tagName: "CDC",
			map: e.cdcs
		},
		{
			tagName: "Enumeration",
			map: e.enumerations
		},
		{
			tagName: "ConstructedAttribute",
			map: e.constructedAttributes
		},
		{
			tagName: "PresenceCondition",
			map: e.presenceConditions
		}
	];
	for (let { tagName: i, map: a } of r) {
		let r = await n.getRecordsByTagName(i);
		for (let n of r) {
			let r = $(n, "name");
			if (!r) continue;
			i === "CDC" && Jf(e, r, n, t);
			let o = a.get(r);
			o ? i === "ConstructedAttribute" && await Yf(a, r, o, {
				record: n,
				doc: t
			}) : a.set(r, {
				record: n,
				doc: t
			});
		}
	}
}
function Jf(e, t, n, r) {
	if (!Pf.includes(t)) return;
	let i = $(n, "variant");
	if (!i) return;
	let a = e.cdcVariants.get(t);
	a || (a = /* @__PURE__ */ new Map(), e.cdcVariants.set(t, a)), a.set(i, {
		record: n,
		doc: r
	});
}
async function Yf(e, t, n, r) {
	await Xf(n) || await Xf(r) && e.set(t, r);
}
async function Xf(e) {
	return (await e.doc.document.query.getChildren({
		tagName: "ConstructedAttribute",
		id: e.record.id
	}, "SubDataAttribute")).length > 0;
}
function Zf(e) {
	return {
		id: e.id,
		version: e.version,
		revision: e.revision,
		release: e.release,
		label: `${e.id} v${Nf(e)}`,
		lnNs: `${e.id}:${e.version}${e.revision}${e.release}`
	};
}
async function Qf(e, t, n) {
	let r = [], i = n, a = !0, o = /* @__PURE__ */ new Set();
	for (; i && !o.has(i);) {
		o.add(i);
		let n = await ep(e, t, i, a);
		if (!n) break;
		r.unshift({
			name: i,
			tagName: n.tagName,
			record: n.record,
			doc: n.doc
		}), i = $(n.record, "base") || void 0, a = !1;
	}
	return r;
}
async function $f(e, t) {
	let n = [];
	for (let r of e.nsdDocs) {
		let e = await r.document.query.findByAttributes({
			tagName: "LNClass",
			attributes: { name: t }
		});
		for (let i of e) $(i, "isExtension") === "true" && n.push({
			name: t,
			tagName: "LNClass",
			record: i,
			doc: r
		});
	}
	return n;
}
async function ep(e, t, n, r) {
	let i = [t, ...e.nsdDocs.filter((e) => e.documentId !== t.documentId)], a = r ? ["LNClass"] : ["LNClass", "AbstractLNClass"];
	for (let e of i) for (let t of a) {
		let r = await e.document.query.findByAttributes({
			tagName: t,
			attributes: { name: n }
		});
		if (r.length) return {
			record: r[0],
			doc: e,
			tagName: t
		};
	}
}
async function tp(e, t) {
	let { record: n } = t, r = $(n, "type"), i = $(n, "underlyingType") || void 0;
	return {
		kind: "DO",
		name: $(n, "name"),
		presCond: $(n, "presCond") || "M",
		presCondArgs: $(n, "presCondArgs") || void 0,
		type: r,
		cdc: r,
		descId: $(n, "descID") || void 0,
		inheritedFrom: t.declaringClass === t.requestedClass ? void 0 : t.declaringClass,
		namespace: t.namespace,
		children: await np(e, {
			cdcName: r,
			parameterizedEnumName: i,
			seen: /* @__PURE__ */ new Set()
		})
	};
}
async function np(e, t) {
	let n = e.cdcs.get(t.cdcName);
	if (!n) return [];
	let r = `CDC:${t.cdcName}`;
	if (t.seen.has(r)) return [];
	let i = new Set(t.seen).add(r), { query: a } = n.doc.document, o = {
		tagName: "CDC",
		id: n.record.id
	}, s = [], c = await rp(e, t.cdcName), l = await a.getChildren(o, "DataAttribute");
	for (let r of l) {
		let a = await ap(e, {
			record: r,
			kind: "DA",
			parameterizedEnumName: t.parameterizedEnumName,
			namespace: n.doc.namespace,
			seen: i
		}), o = c.get(a.name);
		if (o) {
			let e = o.fcOptions.includes("SP") ? "SP" : o.fcOptions[0] ?? a.fc;
			a.fc = e, a.descId = o.descIds[e] ?? a.descId, a.fcOptions = o.fcOptions, a.fcVariantDescIds = o.descIds;
		}
		s.push(a);
	}
	let u = await a.getChildren(o, "SubDataObject");
	for (let t of u) {
		let r = $(t, "type");
		s.push({
			kind: "SDO",
			name: $(t, "name"),
			presCond: $(t, "presCond") || "M",
			presCondArgs: $(t, "presCondArgs") || void 0,
			type: r,
			cdc: r,
			descId: $(t, "descID") || void 0,
			namespace: n.doc.namespace,
			children: await np(e, {
				cdcName: r,
				parameterizedEnumName: $(t, "underlyingType") || void 0,
				seen: i
			})
		});
	}
	return s;
}
async function rp(e, t) {
	let n = e.cdcVariants.get(t), r = /* @__PURE__ */ new Map();
	if (!n || n.size < 2) return r;
	let i = /* @__PURE__ */ new Map();
	for (let e of n.values()) {
		let t = await e.doc.document.query.getChildren({
			tagName: "CDC",
			id: e.record.id
		}, "DataAttribute");
		for (let e of t) {
			let t = $(e, "name"), n = $(e, "fc");
			if (!t || !n) continue;
			let r = i.get(t) ?? /* @__PURE__ */ new Map();
			r.set(n, $(e, "descID") || void 0), i.set(t, r);
		}
	}
	for (let [e, t] of i) {
		if (t.size < 2) continue;
		let n = {};
		for (let [e, r] of t) r && (n[e] = r);
		r.set(e, {
			fcOptions: ip([...t.keys()]),
			descIds: n
		});
	}
	return r;
}
function ip(e) {
	return [...e].sort(function(e, t) {
		return e === "SP" ? -1 : t === "SP" ? 1 : e.localeCompare(t);
	});
}
async function ap(e, t) {
	let { record: n } = t, r = $(n, "typeKind") || void 0, i = $(n, "type") || void 0, a = {
		kind: t.kind,
		name: $(n, "name"),
		presCond: $(n, "presCond") || "M",
		presCondArgs: $(n, "presCondArgs") || void 0,
		type: i,
		typeKind: r,
		fc: $(n, "fc") || void 0,
		descId: $(n, "descID") || void 0,
		namespace: t.namespace,
		children: []
	};
	return r === "ENUMERATED" && (a.enumName = i || t.parameterizedEnumName, a.enumLiterals = await sp(e, a.enumName)), r === "CONSTRUCTED" && i && (a.children = await op(e, {
		name: i,
		parameterizedEnumName: t.parameterizedEnumName,
		seen: t.seen
	})), a;
}
async function op(e, t) {
	let n = e.constructedAttributes.get(t.name);
	if (!n) return [];
	let r = `CA:${t.name}`;
	if (t.seen.has(r)) return [];
	let i = new Set(t.seen).add(r), a = await n.doc.document.query.getChildren({
		tagName: "ConstructedAttribute",
		id: n.record.id
	}, "SubDataAttribute"), o = [];
	for (let r of a) o.push(await ap(e, {
		record: r,
		kind: "BDA",
		parameterizedEnumName: t.parameterizedEnumName,
		namespace: n.doc.namespace,
		seen: i
	}));
	return o;
}
async function sp(e, t) {
	if (!t) return [];
	let n = e.enumerations.get(t);
	return n ? (await n.doc.document.query.getChildren({
		tagName: "Enumeration",
		id: n.record.id
	}, "Literal")).map(function(e) {
		return {
			name: $(e, "name"),
			literalVal: $(e, "literalVal"),
			descId: $(e, "descID") || void 0
		};
	}) : [];
}
function $(e, t) {
	return e.attributes.find((e) => e.name === t)?.value ?? "";
}
//#endregion
export { it as C, Oe as D, Me as E, Re as S, R as T, Ke as _, Rf as a, Ge as b, If as c, Hf as d, wf as f, We as g, rt as h, zf as i, Af as l, Le as m, kf as n, Mf as o, pf as p, jf as r, Lf as s, Bf as t, Nf as u, I as v, mt as w, ot as x, pt as y };
