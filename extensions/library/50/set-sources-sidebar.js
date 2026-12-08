(function(){try{if(typeof document<`u`){var e=document.createElement(`style`);e.appendChild(document.createTextNode(`.manage-sources-dialog[data-v-553abee1]{flex-direction:column;width:min(560px,92vw);max-width:none;max-height:min(74vh,720px);display:flex}.manage-sources-dialog__close[data-v-553abee1]{position:absolute;top:.5rem;right:.5rem}.manage-dialog-title[data-v-553abee1]{margin-bottom:1rem;font-size:1.125rem;font-weight:700}.reconnect-all-btn[data-v-553abee1]{margin-left:auto}.empty-state[data-v-553abee1]{text-align:center;color:var(--color-base-content);opacity:.6;flex:1;justify-content:center;align-items:center;display:flex}.manage-header[data-v-553abee1]{flex-shrink:0;gap:.5rem;margin-bottom:1rem;display:flex}.source-list[data-v-553abee1]{flex:1;margin:0;padding:0;list-style:none;overflow:hidden auto}.source-item[data-v-553abee1]{align-items:center;gap:.5rem;padding:.5rem 0;display:flex}.source-name[data-v-553abee1]{flex:1;align-items:center;gap:.5rem;display:flex;overflow:hidden}.source-label[data-v-553abee1]{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.status-dot[data-v-553abee1]{border-radius:50%;flex-shrink:0;width:.5rem;height:.5rem}.status-dot.online[data-v-553abee1]{background:var(--color-success)}.status-dot.offline[data-v-553abee1]{background:var(--color-warning)}.mode-badge[data-v-553abee1]{background:var(--color-base-300);color:var(--color-base-content);text-transform:lowercase;border-radius:.25rem;flex-shrink:0;padding:.125rem .25rem;font-size:.625rem;line-height:1}.pwa-nudge[data-v-553abee1]{background:var(--color-base-200);opacity:.7;border-radius:.5rem;flex-direction:column;flex-shrink:0;gap:.25rem;margin-top:.5rem;padding:.5rem .75rem;display:flex}.pwa-nudge-text[data-v-553abee1]{color:var(--color-base-content);opacity:.6;margin:0;font-size:.75rem;line-height:1.25rem}.pwa-nudge-actions[data-v-553abee1]{justify-content:flex-end;gap:.25rem;display:flex}.templates-sidebar[data-v-4d9d76ed]{flex-direction:column;height:100%;padding:1rem;display:flex;overflow:hidden}.manage-button[data-v-4d9d76ed]{flex-shrink:0;width:100%;margin-bottom:1rem}.templates-sidebar[data-v-4d9d76ed] .library-browser{flex:1;height:auto;min-height:0}`)),document.head.appendChild(e)}}catch(e){console.error(`vite-plugin-css-injected-by-js`,e)}})();import { $t as e, At as t, Ct as n, Et as r, It as i, Kt as a, Mt as o, O as s, St as c, Tt as l, Xt as u, Zt as d, bt as f, dt as p, gt as m, i as h, jt as g, kt as _, lt as v, mt as y, r as b, rt as x, t as S, ut as C, vt as w, yt as T, zt as E } from "./main-D7Z6YwWY.js";
//#region src/templates/sources/sources.store.ts
function D(e) {
	return e === "granted" ? "online" : "offline";
}
var O = p("library-sources", function() {
	let e = a([]), t = a(!1), n = T(() => e.value.map((e) => ({
		source: e,
		status: D(e.access)
	})));
	async function r() {
		let n = h();
		return t.value = n.isSupported(), e.value = await n.listSources(), n.onChange((t) => {
			e.value = t;
		});
	}
	async function i(e) {
		return h().attach({ mode: e });
	}
	async function o(t) {
		let n = h(), r = e.value.find((e) => e.id === t);
		r && (r.access === "prompt" ? await n.requestAccess(t) : r.access === "denied" && (await n.detach(t), await n.attach({ mode: r.mode })));
	}
	async function s() {
		let t = h();
		for (let n of e.value) n.access === "prompt" && await t.requestAccess(n.id);
	}
	async function c(e) {
		await h().detach(e);
	}
	return {
		sources: e,
		entries: n,
		isSupported: t,
		init: r,
		addSource: i,
		reconnect: o,
		reconnectAll: s,
		detachSource: c
	};
}), k = p("library-browser", function() {
	let e = O(), t = a([]);
	async function n() {
		let n = h();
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
	async function r() {
		return await n(), i(() => e.entries, n);
	}
	return {
		sources: t,
		init: r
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
}, W = { class: "pwa-nudge-actions" }, G = /* @__PURE__ */ v(/* @__PURE__ */ r({
	__name: "manage-sources-dialog",
	setup(r, { expose: i }) {
		i({
			open: G,
			close: K
		});
		let s = O(), l = b(), p, h = a(!1), v = a(!1), y = a(!1), x = a(localStorage.getItem("set:pwa-nudge-dismissed") === "1"), S = T(() => !v.value && !x.value && s.entries.length > 0);
		function C() {
			x.value = !0, localStorage.setItem("set:pwa-nudge-dismissed", "1");
		}
		async function D() {
			await l.promptInstall() && (v.value = !0);
		}
		async function k(e) {
			try {
				await s.addSource(e);
			} catch {}
		}
		function G() {
			h.value = !0;
		}
		function K() {
			h.value = !1;
		}
		return _(async () => {
			v.value = l.isInstalled(), y.value = l.canInstall(), p = l.onChange(() => {
				v.value = l.isInstalled(), y.value = l.canInstall();
			});
		}), t(() => {
			p?.();
		}), (t, r) => (g(), n("dialog", {
			class: "modal",
			open: h.value
		}, [E(f("div", j, [
			f("button", {
				class: "btn btn-sm btn-circle btn-ghost manage-sources-dialog__close",
				type: "button",
				"aria-label": "Close",
				onClick: K
			}, " ✕ "),
			r[5] ||= f("h3", { class: "manage-dialog-title" }, "Manage Sources", -1),
			u(s).isSupported ? (g(), n(w, { key: 1 }, [
				f("div", N, [
					f("button", {
						"data-testid": "add-source-btn",
						class: "btn btn-sm",
						onClick: r[0] ||= (e) => k("readwrite")
					}, " Add "),
					f("button", {
						"data-testid": "add-readonly-btn",
						class: "btn btn-sm",
						onClick: r[1] ||= (e) => k("read")
					}, " Add Read-Only "),
					f("button", {
						"data-testid": "reconnect-all-btn",
						class: "btn btn-sm reconnect-all-btn",
						onClick: r[2] ||= (e) => u(s).reconnectAll()
					}, " Reconnect all ")
				]),
				f("ul", P, [(g(!0), n(w, null, o(u(s).entries, (t) => (g(), n("li", {
					key: t.source.id,
					"data-source-id": t.source.id,
					"data-testid": "source-item",
					class: "source-item"
				}, [
					f("span", I, [
						f("span", L, e(t.source.label), 1),
						t.source.mode === "read" ? (g(), n("span", R, "r")) : (g(), n("span", z, "rw")),
						f("span", {
							"data-testid": "status-badge",
							class: d(["status-dot", t.status]),
							title: t.status
						}, null, 10, B)
					]),
					f("button", {
						"data-source-id": t.source.id,
						"data-testid": "reconnect-btn",
						class: "btn btn-sm",
						disabled: t.status === "online",
						onClick: (e) => u(s).reconnect(t.source.id)
					}, " Reconnect ", 8, V),
					f("button", {
						"data-source-id": t.source.id,
						"data-testid": "detach-btn",
						class: "btn btn-sm btn-ghost",
						onClick: (e) => u(s).detachSource(t.source.id)
					}, " Remove ", 8, H)
				], 8, F))), 128))]),
				S.value ? (g(), n("div", U, [r[4] ||= f("p", { class: "pwa-nudge-text" }, "Install SET to keep folder access between sessions.", -1), f("div", W, [y.value ? (g(), n("button", {
					key: 0,
					"data-testid": "pwa-nudge-install",
					class: "btn btn-sm btn-ghost",
					onClick: D
				}, " Install ")) : c("", !0), f("button", {
					"data-testid": "pwa-nudge-dismiss",
					class: "btn btn-sm btn-ghost",
					onClick: C
				}, " Dismiss ")])])) : c("", !0)
			], 64)) : (g(), n("div", M, [...r[3] ||= [f("p", null, " This browser does not support local folder sources. Use Chrome/Edge or install SET as a PWA. ", -1)]]))
		], 512), [[m, h.value]])], 8, A));
	}
}), [["__scopeId", "data-v-553abee1"]]), K = { class: "templates-sidebar" }, q = /* @__PURE__ */ v(/* @__PURE__ */ r({
	__name: "sources-sidebar",
	setup(e) {
		let r = a(null), i = O(), o = k(), s, c;
		_(async () => {
			s = await i.init(), c = await o.init();
		}), t(() => {
			s?.(), c?.();
		});
		function d() {
			r.value?.open();
		}
		return (e, t) => (g(), n("div", K, [
			f("button", {
				"data-testid": "manage-sources-btn",
				class: "btn manage-button",
				onClick: d,
				title: "Manage library sources"
			}, " Manage Sources "),
			l(G, {
				ref_key: "manageDialog",
				ref: r
			}, null, 512),
			l(u(x), {
				sources: u(o).sources,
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
	s(document.getElementById(e), { detail: `could not find root element: ${e}` });
	let n = S(t), r = y(q);
	return r.use(C()), r.mount(`#${e}`), () => {
		n(), r.unmount();
	};
}
//#endregion
export { J as default };
