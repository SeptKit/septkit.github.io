(function(){try{if(typeof document<`u`){var e=document.createElement(`style`);e.appendChild(document.createTextNode(`.manage-sources-dialog[data-v-553abee1]{flex-direction:column;width:min(560px,92vw);max-width:none;max-height:min(74vh,720px);display:flex}.manage-sources-dialog__close[data-v-553abee1]{position:absolute;top:.5rem;right:.5rem}.manage-dialog-title[data-v-553abee1]{margin-bottom:1rem;font-size:1.125rem;font-weight:700}.reconnect-all-btn[data-v-553abee1]{margin-left:auto}.empty-state[data-v-553abee1]{text-align:center;color:var(--color-base-content);opacity:.6;flex:1;justify-content:center;align-items:center;display:flex}.manage-header[data-v-553abee1]{flex-shrink:0;gap:.5rem;margin-bottom:1rem;display:flex}.source-list[data-v-553abee1]{flex:1;margin:0;padding:0;list-style:none;overflow:hidden auto}.source-item[data-v-553abee1]{align-items:center;gap:.5rem;padding:.5rem 0;display:flex}.source-name[data-v-553abee1]{flex:1;align-items:center;gap:.5rem;display:flex;overflow:hidden}.source-label[data-v-553abee1]{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.status-dot[data-v-553abee1]{border-radius:50%;flex-shrink:0;width:.5rem;height:.5rem}.status-dot.online[data-v-553abee1]{background:var(--color-success)}.status-dot.offline[data-v-553abee1]{background:var(--color-warning)}.mode-badge[data-v-553abee1]{background:var(--color-base-300);color:var(--color-base-content);text-transform:lowercase;border-radius:.25rem;flex-shrink:0;padding:.125rem .25rem;font-size:.625rem;line-height:1}.pwa-nudge[data-v-553abee1]{background:var(--color-base-200);opacity:.7;border-radius:.5rem;flex-direction:column;flex-shrink:0;gap:.25rem;margin-top:.5rem;padding:.5rem .75rem;display:flex}.pwa-nudge-text[data-v-553abee1]{color:var(--color-base-content);opacity:.6;margin:0;font-size:.75rem;line-height:1.25rem}.pwa-nudge-actions[data-v-553abee1]{justify-content:flex-end;gap:.25rem;display:flex}.templates-sidebar[data-v-4d9d76ed]{flex-direction:column;height:100%;padding:1rem;display:flex;overflow:hidden}.manage-button[data-v-4d9d76ed]{flex-shrink:0;width:100%;margin-bottom:1rem}.templates-sidebar[data-v-4d9d76ed] .library-browser{flex:1;height:auto;min-height:0}`)),document.head.appendChild(e)}}catch(e){console.error(`vite-plugin-css-injected-by-js`,e)}})();import { $t as e, At as t, Ct as n, Dt as r, Et as i, It as a, Kt as o, Lt as s, Mt as c, Nt as l, Rt as u, Tt as d, Ut as f, _t as p, gt as m, i as h, in as g, kt as _, on as v, r as y, rn as b, st as x, t as S, ut as C, vt as w, xt as T, zt as E } from "./main-DEEPP-Ex.js";
//#region src/templates/sources/sources.store.ts
function D(e) {
	return e === "granted" ? "online" : "offline";
}
var O = w("library-sources", function() {
	let t = e([]), n = e(!1), r = i(() => t.value.map((e) => ({
		source: e,
		status: D(e.access)
	})));
	async function a() {
		let e = h();
		return n.value = e.isSupported(), t.value = await e.listSources(), e.onChange((e) => {
			t.value = e;
		});
	}
	async function o(e) {
		return h().attach({ mode: e });
	}
	async function s(e) {
		let n = h(), r = t.value.find((t) => t.id === e);
		r && (r.access === "prompt" ? await n.requestAccess(e) : r.access === "denied" && (await n.detach(e), await n.attach({ mode: r.mode })));
	}
	async function c() {
		let e = h();
		for (let n of t.value) n.access === "prompt" && await e.requestAccess(n.id);
	}
	async function l(e) {
		await h().detach(e);
	}
	return {
		sources: t,
		entries: r,
		isSupported: n,
		init: a,
		addSource: o,
		reconnect: s,
		reconnectAll: c,
		detachSource: l
	};
}), k = w("library-browser", function() {
	let t = O(), n = e([]);
	async function r() {
		let e = h();
		n.value = await Promise.all(t.entries.map(async (t) => {
			if (t.status !== "online") return {
				id: t.source.id,
				label: t.source.label,
				status: "offline",
				entries: []
			};
			try {
				return {
					id: t.source.id,
					label: t.source.label,
					status: "online",
					entries: await e.listEntries(t.source.id, { recursive: !0 })
				};
			} catch {
				return {
					id: t.source.id,
					label: t.source.label,
					status: "offline",
					entries: []
				};
			}
		}));
	}
	async function i() {
		return await r(), f(() => t.entries, r);
	}
	return {
		sources: n,
		init: i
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
}, W = { class: "pwa-nudge-actions" }, G = /* @__PURE__ */ m(/* @__PURE__ */ l({
	__name: "manage-sources-dialog",
	setup(c, { expose: l }) {
		l({
			open: G,
			close: K
		});
		let f = O(), p = y(), m, h = e(!1), x = e(!1), S = e(!1), C = e(localStorage.getItem("set:pwa-nudge-dismissed") === "1"), w = i(() => !x.value && !C.value && f.entries.length > 0);
		function T() {
			C.value = !0, localStorage.setItem("set:pwa-nudge-dismissed", "1");
		}
		async function D() {
			await p.promptInstall() && (x.value = !0);
		}
		async function k(e) {
			try {
				await f.addSource(e);
			} catch {}
		}
		function G() {
			h.value = !0;
		}
		function K() {
			h.value = !1;
		}
		return a(async () => {
			x.value = p.isInstalled(), S.value = p.canInstall(), m = p.onChange(() => {
				x.value = p.isInstalled(), S.value = p.canInstall();
			});
		}), s(() => {
			m?.();
		}), (e, i) => (u(), t("dialog", {
			class: "modal",
			open: h.value
		}, [o(r("div", j, [
			r("button", {
				class: "btn btn-sm btn-circle btn-ghost manage-sources-dialog__close",
				type: "button",
				"aria-label": "Close",
				onClick: K
			}, " ✕ "),
			i[5] ||= r("h3", { class: "manage-dialog-title" }, "Manage Sources", -1),
			b(f).isSupported ? (u(), t(d, { key: 1 }, [
				r("div", N, [
					r("button", {
						"data-testid": "add-source-btn",
						class: "btn btn-sm",
						onClick: i[0] ||= (e) => k("readwrite")
					}, " Add "),
					r("button", {
						"data-testid": "add-readonly-btn",
						class: "btn btn-sm",
						onClick: i[1] ||= (e) => k("read")
					}, " Add Read-Only "),
					r("button", {
						"data-testid": "reconnect-all-btn",
						class: "btn btn-sm reconnect-all-btn",
						onClick: i[2] ||= (e) => b(f).reconnectAll()
					}, " Reconnect all ")
				]),
				r("ul", P, [(u(!0), t(d, null, E(b(f).entries, (e) => (u(), t("li", {
					key: e.source.id,
					"data-source-id": e.source.id,
					"data-testid": "source-item",
					class: "source-item"
				}, [
					r("span", I, [
						r("span", L, v(e.source.label), 1),
						e.source.mode === "read" ? (u(), t("span", R, "r")) : (u(), t("span", z, "rw")),
						r("span", {
							"data-testid": "status-badge",
							class: g(["status-dot", e.status]),
							title: e.status
						}, null, 10, B)
					]),
					r("button", {
						"data-source-id": e.source.id,
						"data-testid": "reconnect-btn",
						class: "btn btn-sm",
						disabled: e.status === "online",
						onClick: (t) => b(f).reconnect(e.source.id)
					}, " Reconnect ", 8, V),
					r("button", {
						"data-source-id": e.source.id,
						"data-testid": "detach-btn",
						class: "btn btn-sm btn-ghost",
						onClick: (t) => b(f).detachSource(e.source.id)
					}, " Remove ", 8, H)
				], 8, F))), 128))]),
				w.value ? (u(), t("div", U, [i[4] ||= r("p", { class: "pwa-nudge-text" }, "Install SET to keep folder access between sessions.", -1), r("div", W, [S.value ? (u(), t("button", {
					key: 0,
					"data-testid": "pwa-nudge-install",
					class: "btn btn-sm btn-ghost",
					onClick: D
				}, " Install ")) : _("", !0), r("button", {
					"data-testid": "pwa-nudge-dismiss",
					class: "btn btn-sm btn-ghost",
					onClick: T
				}, " Dismiss ")])])) : _("", !0)
			], 64)) : (u(), t("div", M, [...i[3] ||= [r("p", null, " This browser does not support local folder sources. Use Chrome/Edge or install SET as a PWA. ", -1)]]))
		], 512), [[n, h.value]])], 8, A));
	}
}), [["__scopeId", "data-v-553abee1"]]), K = { class: "templates-sidebar" }, q = /* @__PURE__ */ m(/* @__PURE__ */ l({
	__name: "sources-sidebar",
	setup(n) {
		let i = e(null), o = O(), l = k(), d, f;
		a(async () => {
			d = await o.init(), f = await l.init();
		}), s(() => {
			d?.(), f?.();
		});
		function p() {
			i.value?.open();
		}
		return (e, n) => (u(), t("div", K, [
			r("button", {
				"data-testid": "manage-sources-btn",
				class: "btn manage-button",
				onClick: p,
				title: "Manage library sources"
			}, " Manage Sources "),
			c(G, {
				ref_key: "manageDialog",
				ref: i
			}, null, 512),
			c(b(C), {
				sources: b(l).sources,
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
	x(document.getElementById(e), { detail: `could not find root element: ${e}` });
	let n = S(t), r = T(q);
	return r.use(p()), r.mount(`#${e}`), () => {
		n(), r.unmount();
	};
}
//#endregion
export { J as default };
