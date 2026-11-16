globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx+unenv.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs").then((n) => n.d)) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"10bc-J91A6xjPa9BH38AYev0r1KOS+Pk\"",
		"mtime": "2026-11-16T12:50:19.207Z",
		"size": 4284,
		"path": "../public/favicon.png"
	},
	"/llms.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"2f7e-kz9zWVd5COJBBXc0p1j8h1vJu1s\"",
		"mtime": "2026-11-16T12:50:19.206Z",
		"size": 12158,
		"path": "../public/llms.txt"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"46-wb7Uic3JNoSlfOKPg1HNZ9d3XtU\"",
		"mtime": "2026-11-16T12:50:19.206Z",
		"size": 70,
		"path": "../public/robots.txt"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"cc42-8x34yuc4nM1ekLX2YWsmdOMOjV8\"",
		"mtime": "2026-11-16T12:50:19.207Z",
		"size": 52290,
		"path": "../public/sitemap.xml"
	},
	"/.well-known/brave-rewards-verification.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"94-HzeRMnaKSRBMvc6MrwDzMANxEaE\"",
		"mtime": "2026-11-16T12:50:19.207Z",
		"size": 148,
		"path": "../public/.well-known/brave-rewards-verification.txt"
	},
	"/assets/BlogIndex-Bw9z4qGw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1976-8umcEvTeEQcqejdknq2lRUcyLjo\"",
		"mtime": "2026-11-16T12:50:18.805Z",
		"size": 6518,
		"path": "../public/assets/BlogIndex-Bw9z4qGw.js"
	},
	"/assets/Cases-BxCk-XXV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3fe8-tun31+yj/gZuY7I2f77hUxMG2FU\"",
		"mtime": "2026-11-16T12:50:18.805Z",
		"size": 16360,
		"path": "../public/assets/Cases-BxCk-XXV.js"
	},
	"/assets/Contact-CH3X_vVY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b80-p0EnT/8cO5LJuUG3VRAHQUOfabU\"",
		"mtime": "2026-11-16T12:50:18.805Z",
		"size": 39808,
		"path": "../public/assets/Contact-CH3X_vVY.js"
	},
	"/assets/Services-BKXFd59o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d9e-8LNWEay7yQs3ggw27mln93hDgP8\"",
		"mtime": "2026-11-16T12:50:18.807Z",
		"size": 3486,
		"path": "../public/assets/Services-BKXFd59o.js"
	},
	"/assets/_locale-Dv6gusRZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-+Ph2aGe2j4raidC0gMRoqcnL8sU\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 141,
		"path": "../public/assets/_locale-Dv6gusRZ.js"
	},
	"/assets/_slug-CiDy6xWA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e2a-O8ZPY76AxuNJ2ehvv1gcYM0dSOY\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 3626,
		"path": "../public/assets/_slug-CiDy6xWA.js"
	},
	"/assets/Footer-Kh0QuOpR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6bb7-cqZZXS4yLPifl+DXKXJc2o1yflE\"",
		"mtime": "2026-11-16T12:50:18.805Z",
		"size": 27575,
		"path": "../public/assets/Footer-Kh0QuOpR.js"
	},
	"/assets/_slug-R5g9_Cv2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a9-VHimvmwIHbh2EKfF0nDYSUdgqnI\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 5289,
		"path": "../public/assets/_slug-R5g9_Cv2.js"
	},
	"/assets/_categoria-DuXr2VIu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-Z8ruSdQlBTmLtwIv2qRpj9cZums\"",
		"mtime": "2026-11-16T12:50:18.807Z",
		"size": 244,
		"path": "../public/assets/_categoria-DuXr2VIu.js"
	},
	"/assets/_slug-D98r6n9i.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3b88-v5RajSq7KHus1tYzKJf/VvQmRr8\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 15240,
		"path": "../public/assets/_slug-D98r6n9i.js"
	},
	"/assets/about-B-feRpe-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29ff-8OFS4BPKe5PI8SCnTEpEwR9yIBE\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 10751,
		"path": "../public/assets/about-B-feRpe-.js"
	},
	"/assets/blog-CyGoMF5N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-FbyJYpYBPZ1Gv55ME4Z+zALjv94\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 153,
		"path": "../public/assets/blog-CyGoMF5N.js"
	},
	"/assets/I18nContext-DZ8V8Sla.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13bf9-dTrKgZjUTCpK9XyfC9Mwag/bAWk\"",
		"mtime": "2026-11-16T12:50:18.806Z",
		"size": 80889,
		"path": "../public/assets/I18nContext-DZ8V8Sla.js"
	},
	"/assets/case-glebra-sm-B8pfWzqv.webp": {
		"type": "image/webp",
		"etag": "\"38f6-hkztkOPtfjWqKVqbVyixVzWQXzI\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 14582,
		"path": "../public/assets/case-glebra-sm-B8pfWzqv.webp"
	},
	"/assets/_termo-CmS5ohQk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e7-6A0+QAlaGX9FuVNhJYib49UyhTM\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 231,
		"path": "../public/assets/_termo-CmS5ohQk.js"
	},
	"/assets/_locale-Crf88JB0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1714b-PEBxHDVIgfRwEOeirI5FjVWzo4M\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 94539,
		"path": "../public/assets/_locale-Crf88JB0.js"
	},
	"/assets/case-hidrolinfa-DDNNP4CB.webp": {
		"type": "image/webp",
		"etag": "\"a24a-vxTZFhBuQYVePEMk0EmIG0DCt34\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 41546,
		"path": "../public/assets/case-hidrolinfa-DDNNP4CB.webp"
	},
	"/assets/case-glebra-D4d1_AwH.webp": {
		"type": "image/webp",
		"etag": "\"910c-R/25gwAULNcGhRiAqS4zqQmgRJc\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 37132,
		"path": "../public/assets/case-glebra-D4d1_AwH.webp"
	},
	"/assets/case-hidrolinfa-sm-ZUYKJm7x.webp": {
		"type": "image/webp",
		"etag": "\"45da-ngrsVrJS1oyur9OBgXxCOQfgxRs\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 17882,
		"path": "../public/assets/case-hidrolinfa-sm-ZUYKJm7x.webp"
	},
	"/assets/case-kura-terapias-Cw3Z7eWl.webp": {
		"type": "image/webp",
		"etag": "\"282ba-1IGW0Oe1xgOCEaPxVyVXhLOQF4s\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 164538,
		"path": "../public/assets/case-kura-terapias-Cw3Z7eWl.webp"
	},
	"/assets/case-kura-terapias-sm-CoiCwAuO.webp": {
		"type": "image/webp",
		"etag": "\"1dc0-ZPmuUb/KcQcdJj8PULMnal5oSRw\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 7616,
		"path": "../public/assets/case-kura-terapias-sm-CoiCwAuO.webp"
	},
	"/assets/cases-Bj7l719B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"181-9SIAuR96fP+Dcuddp1q4EXNP/3c\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 385,
		"path": "../public/assets/cases-Bj7l719B.js"
	},
	"/assets/circle-check-D571plDZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-SkqDAvSUUUbPGDWns79UunhJ0VQ\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 173,
		"path": "../public/assets/circle-check-D571plDZ.js"
	},
	"/assets/case-uniaofraternal-CF9oo6l7.webp": {
		"type": "image/webp",
		"etag": "\"7aaa-dhktndYcqE5UGN3kq2GP8C+KWzQ\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 31402,
		"path": "../public/assets/case-uniaofraternal-CF9oo6l7.webp"
	},
	"/assets/contact-CCwUKNQ1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bd-2ZaXn6ZtzeU7GTTZAgDusBAHcnw\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 445,
		"path": "../public/assets/contact-CCwUKNQ1.js"
	},
	"/assets/case-uniaofraternal-sm-BS3crqxX.webp": {
		"type": "image/webp",
		"etag": "\"321a-hpe0DgEBW9q9rXobUf0sy2U8kNc\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 12826,
		"path": "../public/assets/case-uniaofraternal-sm-BS3crqxX.webp"
	},
	"/assets/cookies-CIkQhU6T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9f0-sH4GI9Fhys7NNmjCH/LnChXiy+8\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 2544,
		"path": "../public/assets/cookies-CIkQhU6T.js"
	},
	"/assets/evolves-logo-gray-Ca0NJuQs.png": {
		"type": "image/png",
		"etag": "\"1dd6-6vFyC9EVlNw6IITT/hCJ7l4zxB4\"",
		"mtime": "2026-11-16T12:50:18.810Z",
		"size": 7638,
		"path": "../public/assets/evolves-logo-gray-Ca0NJuQs.png"
	},
	"/assets/globe-CxlLLAdB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ed-xjyuwoaS3cFi1+SBoWNskb9r3vc\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 237,
		"path": "../public/assets/globe-CxlLLAdB.js"
	},
	"/assets/privacy-CEVW_9Md.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"961-iGT05nhfZzFlEL1ypHEvUYzWKRw\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 2401,
		"path": "../public/assets/privacy-CEVW_9Md.js"
	},
	"/assets/related-content-DTPBxL00.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"eaf-CKvHWij8GFfgI8S8GmW29STPZTQ\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 3759,
		"path": "../public/assets/related-content-DTPBxL00.js"
	},
	"/assets/services-DFfSeidO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-CK0LPA/aH+jel0DDuHWVyyg9Gsc\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 388,
		"path": "../public/assets/services-DFfSeidO.js"
	},
	"/assets/layers-D1ynE277.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a0-JhgkZ4EG+Xr/xImnYNe/zl+/J2M\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 416,
		"path": "../public/assets/layers-D1ynE277.js"
	},
	"/assets/services-Dv6gusRZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-+Ph2aGe2j4raidC0gMRoqcnL8sU\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 141,
		"path": "../public/assets/services-Dv6gusRZ.js"
	},
	"/assets/shield-Eb11WcxM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"358-2j3/6uB8u0tsESRimUfB8s+w1jg\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 856,
		"path": "../public/assets/shield-Eb11WcxM.js"
	},
	"/assets/styles-DFUIjkH5.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1fd0b-1jo2zi9m8FUOsAMBr9RkxV2CAsM\"",
		"mtime": "2026-11-16T12:50:18.812Z",
		"size": 130315,
		"path": "../public/assets/styles-DFUIjkH5.css"
	},
	"/assets/code-xml-B3R4xviC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb-YqOMS4g8PTpulKCS76fGhz7gXaA\"",
		"mtime": "2026-11-16T12:50:18.808Z",
		"size": 203,
		"path": "../public/assets/code-xml-B3R4xviC.js"
	},
	"/assets/target-CBEIHw2r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c6-nMbPrDuYYuj2v9ocYUki6A3YePk\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 454,
		"path": "../public/assets/target-CBEIHw2r.js"
	},
	"/assets/zap-BCFB5Y2u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a-IKUoE5I9F0T3Kjvi5NgmVfJlpsI\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 410,
		"path": "../public/assets/zap-BCFB5Y2u.js"
	},
	"/assets/useSelector-BlYk6fFJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11121-nLs/BOA+hs08XS1tk3rwBPRRLLk\"",
		"mtime": "2026-11-16T12:50:18.809Z",
		"size": 69921,
		"path": "../public/assets/useSelector-BlYk6fFJ.js"
	},
	"/assets/index-BznBoLgj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5fa9c-lBcbT1RM/6woha4lEcQ0U9nr+FM\"",
		"mtime": "2026-11-16T12:50:18.804Z",
		"size": 391836,
		"path": "../public/assets/index-BznBoLgj.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_abbDio = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_abbDio
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
