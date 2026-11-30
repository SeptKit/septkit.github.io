(function(){try{if(typeof document<`u`){var e=document.createElement(`style`);e.appendChild(document.createTextNode(`.manage-sources-dialog[data-v-553abee1]{flex-direction:column;width:min(560px,92vw);max-width:none;max-height:min(74vh,720px);display:flex}.manage-sources-dialog__close[data-v-553abee1]{position:absolute;top:.5rem;right:.5rem}.manage-dialog-title[data-v-553abee1]{margin-bottom:1rem;font-size:1.125rem;font-weight:700}.reconnect-all-btn[data-v-553abee1]{margin-left:auto}.empty-state[data-v-553abee1]{text-align:center;color:var(--color-base-content);opacity:.6;flex:1;justify-content:center;align-items:center;display:flex}.manage-header[data-v-553abee1]{flex-shrink:0;gap:.5rem;margin-bottom:1rem;display:flex}.source-list[data-v-553abee1]{flex:1;margin:0;padding:0;list-style:none;overflow:hidden auto}.source-item[data-v-553abee1]{align-items:center;gap:.5rem;padding:.5rem 0;display:flex}.source-name[data-v-553abee1]{flex:1;align-items:center;gap:.5rem;display:flex;overflow:hidden}.source-label[data-v-553abee1]{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.status-dot[data-v-553abee1]{border-radius:50%;flex-shrink:0;width:.5rem;height:.5rem}.status-dot.online[data-v-553abee1]{background:var(--color-success)}.status-dot.offline[data-v-553abee1]{background:var(--color-warning)}.mode-badge[data-v-553abee1]{background:var(--color-base-300);color:var(--color-base-content);text-transform:lowercase;border-radius:.25rem;flex-shrink:0;padding:.125rem .25rem;font-size:.625rem;line-height:1}.pwa-nudge[data-v-553abee1]{background:var(--color-base-200);opacity:.7;border-radius:.5rem;flex-direction:column;flex-shrink:0;gap:.25rem;margin-top:.5rem;padding:.5rem .75rem;display:flex}.pwa-nudge-text[data-v-553abee1]{color:var(--color-base-content);opacity:.6;margin:0;font-size:.75rem;line-height:1.25rem}.pwa-nudge-actions[data-v-553abee1]{justify-content:flex-end;gap:.25rem;display:flex}.templates-sidebar[data-v-4d9d76ed]{flex-direction:column;height:100%;padding:1rem;display:flex;overflow:hidden}.manage-button[data-v-4d9d76ed]{flex-shrink:0;width:100%;margin-bottom:1rem}.templates-sidebar[data-v-4d9d76ed] .library-browser{flex:1;height:auto;min-height:0}`)),document.head.appendChild(e)}}catch(e){console.error(`vite-plugin-css-injected-by-js`,e)}})();import { At as e, Ct as t, Et as n, Ft as r, Gt as i, Mt as a, O as o, Qt as s, Rt as c, St as l, Tt as u, Xt as d, Yt as f, bt as p, dt as m, gt as h, i as g, jt as _, kt as v, lt as y, mt as b, r as x, rt as S, t as C, ut as w, vt as T, yt as E } from "./main-BSjStDy0.js";
//#region src/templates/sources/sources.store.ts
function D(e) {
	return e === "granted" ? "online" : "offline";
}
var O = m("library-sources", function() {
	let e = i([]), t = i(!1), n = E(() => e.value.map((e) => ({
		source: e,
		status: D(e.access)
	})));
	async function r() {
		let n = g();
		return t.value = n.isSupported(), e.value = await n.listSources(), n.onChange((t) => {
			e.value = t;
		});
	}
	async function a(e) {
		return g().attach({ mode: e });
	}
	async function o(t) {
		let n = g(), r = e.value.find((e) => e.id === t);
		r && (r.access === "prompt" ? await n.requestAccess(t) : r.access === "denied" && (await n.detach(t), await n.attach({ mode: r.mode })));
	}
	async function s() {
		let t = g();
		for (let n of e.value) n.access === "prompt" && await t.requestAccess(n.id);
	}
	async function c(e) {
		await g().detach(e);
	}
	return {
		sources: e,
		entries: n,
		isSupported: t,
		init: r,
		addSource: a,
		reconnect: o,
		reconnectAll: s,
		detachSource: c
	};
}), k = m("library-browser", function() {
	let e = O(), t = i([]);
	async function n() {
		let n = g();
		t.value = await Promise.all(e.entries.map(async (e) => {
			if (e.status !== "online") return {
				id: e.source.id,
				label: e.source.label,
				status: "offline",
				entries: []
			};
			try {
				return {
					id: e.source.id,
					label: e.source.label,
					status: "online",
					entries: await n.listEntries(e.source.id, { recursive: !0 })
				};
			} catch {
				return {
					id: e.source.id,
					label: e.source.label,
					status: "offline",
					entries: []
				};
			}
		}));
	}
	async function a() {
		return await n(), r(() => e.entries, n);
	}
	return {
		sources: t,
		init: a
	};
}), A = ["open"], j = { class: "modal-box manage-sources-dialog" }, M = {
	key: 0,
	"data-testid": "unsupported-msg",
	class: "empty-state"
}, N = { class: "manage-header" }, P = { class: "source-list" }, F = ["data-source-id"], I = { class: "source-name" }, L = { class: "source-label" }, R = {
	key: 0,
	"data-testid": "readonly-badge",
	class: "mode-badge",
	title: "Read-only"
}, z = {
	key: 1,
	"data-testid": "readwrite-badge",
	class: "mode-badge",
	title: "Read-write"
}, B = ["title"], V = [
	"data-source-id",
	"disabled",
	"onClick"
], H = ["data-source-id", "onClick"], U = {
	key: 0,
	"data-testid": "pwa-nudge",
	class: "pwa-nudge"
}, W = { class: "pwa-nudge-actions" }, G = /* @__PURE__ */ y(/* @__PURE__ */ n({
	__name: "manage-sources-dialog",
	setup(n, { expose: r }) {
		r({
			open: G,
			close: K
		});
		let o = O(), u = x(), m, g = i(!1), y = i(!1), b = i(!1), S = i(localStorage.getItem("set:pwa-nudge-dismissed") === "1"), C = E(() => !y.value && !S.value && o.entries.length > 0);
		function w() {
			S.value = !0, localStorage.setItem("set:pwa-nudge-dismissed", "1");
		}
		async function D() {
			await u.promptInstall() && (y.value = !0);
		}
		async function k(e) {
			try {
				await o.addSource(e);
			} catch {}
		}
		function G() {
			g.value = !0;
		}
		function K() {
			g.value = !1;
		}
		return v(async () => {
			y.value = u.isInstalled(), b.value = u.canInstall(), m = u.onChange(() => {
				y.value = u.isInstalled(), b.value = u.canInstall();
			});
		}), e(() => {
			m?.();
		}), (e, n) => (_(), t("dialog", {
			class: "modal",
			open: g.value
		}, [c(p("div", j, [
			p("button", {
				class: "btn btn-sm btn-circle btn-ghost manage-sources-dialog__close",
				type: "button",
				"aria-label": "Close",
				onClick: K
			}, " ✕ "),
			n[5] ||= p("h3", { class: "manage-dialog-title" }, "Manage Sources", -1),
			f(o).isSupported ? (_(), t(T, { key: 1 }, [
				p("div", N, [
					p("button", {
						"data-testid": "add-source-btn",
						class: "btn btn-sm",
						onClick: n[0] ||= (e) => k("readwrite")
					}, " Add "),
					p("button", {
						"data-testid": "add-readonly-btn",
						class: "btn btn-sm",
						onClick: n[1] ||= (e) => k("read")
					}, " Add Read-Only "),
					p("button", {
						"data-testid": "reconnect-all-btn",
						class: "btn btn-sm reconnect-all-btn",
						onClick: n[2] ||= (e) => f(o).reconnectAll()
					}, " Reconnect all ")
				]),
				p("ul", P, [(_(!0), t(T, null, a(f(o).entries, (e) => (_(), t("li", {
					key: e.source.id,
					"data-source-id": e.source.id,
					"data-testid": "source-item",
					class: "source-item"
				}, [
					p("span", I, [
						p("span", L, s(e.source.label), 1),
						e.source.mode === "read" ? (_(), t("span", R, "r")) : (_(), t("span", z, "rw")),
						p("span", {
							"data-testid": "status-badge",
							class: d(["status-dot", e.status]),
							title: e.status
						}, null, 10, B)
					]),
					p("button", {
						"data-source-id": e.source.id,
						"data-testid": "reconnect-btn",
						class: "btn btn-sm",
						disabled: e.status === "online",
						onClick: (t) => f(o).reconnect(e.source.id)
					}, " Reconnect ", 8, V),
					p("button", {
						"data-source-id": e.source.id,
						"data-testid": "detach-btn",
						class: "btn btn-sm btn-ghost",
						onClick: (t) => f(o).detachSource(e.source.id)
					}, " Remove ", 8, H)
				], 8, F))), 128))]),
				C.value ? (_(), t("div", U, [n[4] ||= p("p", { class: "pwa-nudge-text" }, "Install SET to keep folder access between sessions.", -1), p("div", W, [b.value ? (_(), t("button", {
					key: 0,
					"data-testid": "pwa-nudge-install",
					class: "btn btn-sm btn-ghost",
					onClick: D
				}, " Install ")) : l("", !0), p("button", {
					"data-testid": "pwa-nudge-dismiss",
					class: "btn btn-sm btn-ghost",
					onClick: w
				}, " Dismiss ")])])) : l("", !0)
			], 64)) : (_(), t("div", M, [...n[3] ||= [p("p", null, " This browser does not support local folder sources. Use Chrome/Edge or install SET as a PWA. ", -1)]]))
		], 512), [[h, g.value]])], 8, A));
	}
}), [["__scopeId", "data-v-553abee1"]]), K = { class: "templates-sidebar" }, q = /* @__PURE__ */ y(/* @__PURE__ */ n({
	__name: "sources-sidebar",
	setup(n) {
		let r = i(null), a = O(), o = k(), s, c;
		v(async () => {
			s = await a.init(), c = await o.init();
		}), e(() => {
			s?.(), c?.();
		});
		function l() {
			r.value?.open();
		}
		return (e, n) => (_(), t("div", K, [
			p("button", {
				"data-testid": "manage-sources-btn",
				class: "btn manage-button",
				onClick: l,
				title: "Manage library sources"
			}, " Manage Sources "),
			u(G, {
				ref_key: "manageDialog",
				ref: r
			}, null, 512),
			u(f(S), {
				sources: f(o).sources,
				extensions: [
					".fsd",
					".asd",
					".ssd"
				],
				"storage-key": "SET-TEMPLATES-FILETREE"
			}, null, 8, ["sources"])
		]));
	}
}), [["__scopeId", "data-v-4d9d76ed"]]);
//#endregion
//#region set-sources-sidebar.ts
function J(e, t) {
	o(document.getElementById(e), { detail: `could not find root element: ${e}` });
	let n = C(t), r = b(q);
	return r.use(w()), r.mount(`#${e}`), () => {
		n(), r.unmount();
	};
}
//#endregion
export { J as default };
