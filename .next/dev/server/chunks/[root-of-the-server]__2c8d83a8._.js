module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/i18n/request.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "defaultLocale",
    ()=>defaultLocale,
    "localeLabels",
    ()=>localeLabels,
    "locales",
    ()=>locales
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getRequestConfig.js [app-route] (ecmascript) <export default as getRequestConfig>");
;
const locales = [
    'en',
    'de',
    'nl',
    'fr',
    'ja',
    'es',
    'pt',
    'hi',
    'id',
    'ko',
    'ar'
];
const defaultLocale = 'en';
const localeLabels = {
    en: 'English',
    de: 'Deutsch',
    nl: 'Nederlands',
    fr: 'Français',
    ja: '日本語',
    es: 'Español',
    pt: 'Português',
    hi: 'हिन्दी',
    id: 'Bahasa Indonesia',
    ko: '한국어',
    ar: 'العربية'
};
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__["getRequestConfig"])(async ({ requestLocale })=>{
    // This typically comes from the [locale] segment
    let locale = await requestLocale;
    // Ensure that the incoming `locale` is valid
    if (!locale || !locales.includes(locale)) {
        locale = defaultLocale;
    }
    return {
        locale,
        messages: (await __turbopack_context__.f({
            "../messages/ar.json": {
                id: ()=>"[project]/messages/ar.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/ar.json (json, async loader)")
            },
            "../messages/de.json": {
                id: ()=>"[project]/messages/de.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/de.json (json, async loader)")
            },
            "../messages/en.json": {
                id: ()=>"[project]/messages/en.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/en.json (json, async loader)")
            },
            "../messages/es.json": {
                id: ()=>"[project]/messages/es.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/es.json (json, async loader)")
            },
            "../messages/fr.json": {
                id: ()=>"[project]/messages/fr.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/fr.json (json, async loader)")
            },
            "../messages/hi.json": {
                id: ()=>"[project]/messages/hi.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/hi.json (json, async loader)")
            },
            "../messages/id.json": {
                id: ()=>"[project]/messages/id.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/id.json (json, async loader)")
            },
            "../messages/ja.json": {
                id: ()=>"[project]/messages/ja.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/ja.json (json, async loader)")
            },
            "../messages/ko.json": {
                id: ()=>"[project]/messages/ko.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/ko.json (json, async loader)")
            },
            "../messages/nl.json": {
                id: ()=>"[project]/messages/nl.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/nl.json (json, async loader)")
            },
            "../messages/pt.json": {
                id: ()=>"[project]/messages/pt.json (json, async loader)",
                module: ()=>__turbopack_context__.A("[project]/messages/pt.json (json, async loader)")
            }
        }).import(`../messages/${locale}.json`)).default
    };
});
}),
"[project]/i18n.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Re-export from the i18n/request module
__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/i18n/request.ts [app-route] (ecmascript)");
;
;
}),
"[project]/lib/seo.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildLocalizedAlternates",
    ()=>buildLocalizedAlternates,
    "getLocaleUrl",
    ()=>getLocaleUrl,
    "getSiteUrl",
    ()=>getSiteUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/i18n.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/i18n/request.ts [app-route] (ecmascript)");
;
// 🔥 CHANGE THIS URL WHEN DEPLOYING TO PRODUCTION
// For localhost: 'http://localhost:3000'
// For production: 'https://yourdomain.com'
const FALLBACK_SITE_URL = 'http://localhost:3000';
function getSiteUrl() {
    const envValue = ("TURBOPACK compile-time value", "http://localhost:3000") || process.env.SITE_URL || FALLBACK_SITE_URL;
    const trimmed = envValue.trim();
    return trimmed.endsWith('/') ? trimmed.slice(0, -1) : trimmed;
}
function normalizePath(path) {
    if (!path || path === '/' || path === './') {
        return '';
    }
    return path.startsWith('/') ? path : `/${path}`;
}
function buildLocaleUrl(locale, normalizedPath, siteUrl) {
    const prefix = locale === __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["defaultLocale"] ? '' : `/${locale}`;
    return normalizedPath ? `${siteUrl}${prefix}${normalizedPath}` : `${siteUrl}${prefix}`;
}
function buildLocalizedAlternates(locale, path) {
    const normalizedPath = normalizePath(path);
    const siteUrl = getSiteUrl();
    const canonical = buildLocaleUrl(locale, normalizedPath, siteUrl);
    const languages = __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["locales"].reduce((acc, current)=>{
        acc[current] = buildLocaleUrl(current, normalizedPath, siteUrl);
        return acc;
    }, {});
    languages['x-default'] = buildLocaleUrl(__TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["defaultLocale"], normalizedPath, siteUrl);
    return {
        canonical,
        languages
    };
}
function getLocaleUrl(locale, path) {
    const normalizedPath = normalizePath(path);
    return buildLocaleUrl(locale, normalizedPath, getSiteUrl());
}
}),
"[project]/app/robots.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>robots
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seo.ts [app-route] (ecmascript)");
;
function robots() {
    const SITE_URL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSiteUrl"])();
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/api/',
                    '/private/'
                ]
            },
            {
                userAgent: 'Googlebot',
                allow: '/'
            },
            {
                userAgent: 'Bingbot',
                allow: '/'
            }
        ],
        sitemap: `${SITE_URL}/sitemap.xml`
    };
}
}),
"[project]/app/robots--route-entry.js [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/robots.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/metadata/resolve-route-data.js [app-route] (ecmascript)");
;
;
;
const contentType = "text/plain";
const cacheControl = "public, max-age=0, must-revalidate";
const fileType = "robots";
if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"] !== 'function') {
    throw new Error('Default export is missing in "./robots.ts"');
}
async function GET() {
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])();
    const content = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$metadata$2f$resolve$2d$route$2d$data$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["resolveRouteData"])(data, fileType);
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](content, {
        headers: {
            'Content-Type': contentType,
            'Cache-Control': cacheControl
        }
    });
}
;
}),
"[project]/app/robots--route-entry.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/app/robots--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$robots$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/robots.ts [app-route] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2c8d83a8._.js.map