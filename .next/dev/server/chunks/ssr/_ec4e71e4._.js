module.exports = [
"[project]/i18n/request.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getRequestConfig.js [app-rsc] (ecmascript) <export default as getRequestConfig>");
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
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getRequestConfig$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getRequestConfig$3e$__["getRequestConfig"])(async ({ requestLocale })=>{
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
"[project]/i18n.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Re-export from the i18n/request module
__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/i18n/request.ts [app-rsc] (ecmascript)");
;
;
}),
"[project]/lib/seo.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildLocalizedAlternates",
    ()=>buildLocalizedAlternates,
    "getLocaleUrl",
    ()=>getLocaleUrl,
    "getSiteUrl",
    ()=>getSiteUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/i18n.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/i18n/request.ts [app-rsc] (ecmascript)");
;
// 🔥 CHANGE THIS URL WHEN DEPLOYING TO PRODUCTION
// For localhost: 'http://localhost:3000'
// For production: 'https://yourdomain.com'
const FALLBACK_SITE_URL = 'http://localhost:3000';
function getSiteUrl() {
    const envValue = ("TURBOPACK compile-time value", "https://www.youtube-thumbnail-saver.com") || process.env.SITE_URL || FALLBACK_SITE_URL;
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
    const prefix = locale === __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["defaultLocale"] ? '' : `/${locale}`;
    return normalizedPath ? `${siteUrl}${prefix}${normalizedPath}` : `${siteUrl}${prefix}`;
}
function buildLocalizedAlternates(locale, path) {
    const normalizedPath = normalizePath(path);
    const siteUrl = getSiteUrl();
    const canonical = buildLocaleUrl(locale, normalizedPath, siteUrl);
    const languages = __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].reduce((acc, current)=>{
        acc[current] = buildLocaleUrl(current, normalizedPath, siteUrl);
        return acc;
    }, {});
    languages['x-default'] = buildLocaleUrl(__TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["defaultLocale"], normalizedPath, siteUrl);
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
"[project]/app/components/Schema.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// app/components/Schema.tsx
__turbopack_context__.s([
    "default",
    ()=>Schema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seo.ts [app-rsc] (ecmascript)");
;
;
function Schema() {
    const SITE_URL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteUrl"])();
    // Main WebApplication Schema
    const webAppSchema = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "YouTube Thumbnail Downloader",
        "url": SITE_URL,
        "description": "Free online tool to download YouTube video thumbnails in 4K, Full HD 1080p, 720p and SD quality. Extract thumbnails from YouTube videos, Shorts, and Vimeo instantly.",
        "applicationCategory": "MultimediaApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Compatible with Chrome, Firefox, Safari, Edge.",
        "softwareVersion": "2.0",
        "datePublished": "2024-01-01",
        "dateModified": "2026-01-02",
        "inLanguage": "en-US",
        "isAccessibleForFree": true,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "bestRating": "5",
            "worstRating": "1",
            "ratingCount": "12847",
            "reviewCount": "4523"
        },
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
        },
        "author": {
            "@type": "Organization",
            "name": "YouTube Thumbnail Downloader",
            "url": SITE_URL
        },
        "publisher": {
            "@type": "Organization",
            "name": "YouTube Thumbnail Downloader",
            "url": SITE_URL,
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/logo.png`
            }
        },
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${SITE_URL}/?url={videoUrl}`
            },
            "query-input": "required name=videoUrl"
        },
        "featureList": [
            "Download 4K Ultra HD thumbnails",
            "Download Full HD 1080p thumbnails",
            "Download HD 720p thumbnails",
            "Download SD quality thumbnails",
            "YouTube Shorts thumbnail support",
            "Vimeo thumbnail download",
            "No registration required",
            "100% Free to use",
            "Works on mobile devices"
        ]
    };
    // HowTo Schema for step-by-step instructions
    const howToSchema = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Download YouTube Thumbnails",
        "description": "Learn how to download YouTube video thumbnails in high quality using our free online tool. Works with 4K, HD, and SD resolutions.",
        "image": `${SITE_URL}/og-image.png`,
        "totalTime": "PT1M",
        "estimatedCost": {
            "@type": "MonetaryAmount",
            "currency": "USD",
            "value": "0"
        },
        "supply": [],
        "tool": [
            {
                "@type": "HowToTool",
                "name": "Web Browser"
            }
        ],
        "step": [
            {
                "@type": "HowToStep",
                "position": 1,
                "name": "Copy YouTube Video URL",
                "text": "Open YouTube and navigate to the video you want to download the thumbnail from. Copy the video URL from the address bar or click the Share button and copy the link.",
                "url": `${SITE_URL}/#step-1`,
                "image": `${SITE_URL}/step1.png`
            },
            {
                "@type": "HowToStep",
                "position": 2,
                "name": "Paste the URL",
                "text": "Go to our YouTube Thumbnail Downloader tool and paste the copied URL into the input field. The tool will automatically detect the video ID.",
                "url": `${SITE_URL}/#step-2`,
                "image": `${SITE_URL}/step2.png`
            },
            {
                "@type": "HowToStep",
                "position": 3,
                "name": "Download Your Thumbnail",
                "text": "Click 'Get Thumbnails' button. Choose your preferred resolution (4K, HD, SD) and click the Download button to save the thumbnail image to your device.",
                "url": `${SITE_URL}/#step-3`,
                "image": `${SITE_URL}/step3.png`
            }
        ]
    };
    // FAQ Schema for frequently asked questions
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Is it legal to download YouTube thumbnails?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, it is legal to download YouTube thumbnails for personal use, inspiration, educational purposes, or archival. However, reusing someone else's thumbnail as your own without permission may violate copyright laws. Always respect the original creator's intellectual property rights."
                }
            },
            {
                "@type": "Question",
                "name": "Can I download thumbnails from YouTube Shorts?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Absolutely! Our YouTube Thumbnail Downloader fully supports YouTube Shorts, regular videos, live streams, and premiere videos. Simply paste the Shorts URL and download the thumbnail in your preferred quality."
                }
            },
            {
                "@type": "Question",
                "name": "Why is the 4K thumbnail option sometimes not available?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Not all YouTube videos have 4K thumbnails available. The maximum thumbnail resolution depends on the original video quality uploaded by the creator. If a video was uploaded in 1080p or 720p, the highest resolution thumbnail available will match that quality. Our tool automatically shows all available resolutions."
                }
            },
            {
                "@type": "Question",
                "name": "Can I use this YouTube thumbnail downloader on iPhone or Android?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes! Our YouTube Thumbnail Downloader is a responsive web application that works perfectly on all devices including iPhone, iPad, Android phones, tablets, Mac, and Windows PC. It works in any modern browser like Chrome, Safari, Firefox, or Edge."
                }
            },
            {
                "@type": "Question",
                "name": "Is this YouTube thumbnail downloader free to use?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our YouTube Thumbnail Downloader is 100% free to use with no hidden costs, no registration required, and no download limits. You can download as many thumbnails as you need."
                }
            },
            {
                "@type": "Question",
                "name": "What thumbnail sizes and resolutions are available?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We offer multiple thumbnail resolutions: Max Resolution (1920x1080) for 4K quality, High Definition (640x480), Standard Quality (480x360), and Medium Quality (320x180). The availability depends on the original video quality."
                }
            },
            {
                "@type": "Question",
                "name": "How do I get the URL of a YouTube video?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "To get a YouTube video URL: 1) Open the video on YouTube, 2) Copy the URL from your browser's address bar, or 3) Click the 'Share' button below the video and copy the link. Paste this URL into our thumbnail downloader."
                }
            },
            {
                "@type": "Question",
                "name": "Can I download Vimeo thumbnails too?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, our tool supports both YouTube and Vimeo video platforms. Simply paste the Vimeo video URL and extract the thumbnail in the same way as YouTube videos."
                }
            }
        ]
    };
    // Organization Schema
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "YouTube Thumbnail Downloader",
        "url": SITE_URL,
        "logo": `${SITE_URL}/logo.png`,
        "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer support",
            "email": "tusharrawat74@gmail.com"
        }
    };
    // BreadcrumbList Schema
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": SITE_URL
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "YouTube Thumbnail Downloader",
                "item": SITE_URL
            }
        ]
    };
    // WebSite Schema with SearchAction
    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "YouTube Thumbnail Downloader",
        "url": SITE_URL,
        "description": "Free online tool to download YouTube thumbnails in 4K, HD quality",
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${SITE_URL}/?url={search_term_string}`
            },
            "query-input": "required name=search_term_string"
        }
    };
    // Combine all schemas
    const schemas = [
        webAppSchema,
        howToSchema,
        faqSchema,
        organizationSchema,
        breadcrumbSchema,
        websiteSchema
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: schemas.map((schema, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
                type: "application/ld+json",
                dangerouslySetInnerHTML: {
                    __html: JSON.stringify(schema)
                }
            }, index, false, {
                fileName: "[project]/app/components/Schema.tsx",
                lineNumber: 254,
                columnNumber: 9
            }, this))
    }, void 0, false);
}
}),
"[project]/app/[locale]/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LocaleLayout,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams,
    "viewport",
    ()=>viewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$server$2f$NextIntlClientProviderServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__NextIntlClientProvider$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-server/NextIntlClientProviderServer.js [app-rsc] (ecmascript) <export default as NextIntlClientProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getMessages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getMessages$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getMessages.js [app-rsc] (ecmascript) <export default as getMessages>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/getTranslations.js [app-rsc] (ecmascript) <export default as getTranslations>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/i18n.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/i18n/request.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/seo.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Schema$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/Schema.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$next$2f$third$2d$parties$2f$dist$2f$google$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@next/third-parties/dist/google/index.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
const SITE_URL = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSiteUrl"])();
const SITE_NAME = "YouTube Thumbnail Downloader";
const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: "#ffffff"
};
async function generateMetadata({ params }) {
    const { locale: rawLocale } = await params;
    const activeLocale = __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].includes(rawLocale) ? rawLocale : __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["defaultLocale"];
    const t = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getTranslations$3e$__["getTranslations"])({
        locale: activeLocale,
        namespace: 'metadata'
    });
    const { canonical, languages } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$seo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buildLocalizedAlternates"])(activeLocale);
    const isDefaultLocale = activeLocale === __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["defaultLocale"];
    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: t('title'),
            template: `%s | ${SITE_NAME}`
        },
        description: t('description'),
        keywords: t('keywords').split(',').map((k)=>k.trim()),
        authors: [
            {
                name: SITE_NAME
            }
        ],
        creator: SITE_NAME,
        publisher: SITE_NAME,
        formatDetection: {
            email: false,
            address: false,
            telephone: false
        },
        alternates: {
            canonical,
            languages
        },
        openGraph: {
            type: "website",
            locale: isDefaultLocale ? 'en_US' : activeLocale,
            url: canonical,
            siteName: SITE_NAME,
            title: t('ogTitle'),
            description: t('ogDescription'),
            images: [
                {
                    url: "/og-image.png",
                    width: 1200,
                    height: 630,
                    alt: t('ogImageAlt')
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: t('twitterTitle'),
            description: t('twitterDescription'),
            images: [
                "/og-image.png"
            ],
            creator: "@youtubethumb"
        },
        robots: {
            index: true,
            follow: true,
            nocache: false,
            googleBot: {
                index: true,
                follow: true,
                noimageindex: false,
                "max-video-preview": -1,
                "max-image-preview": "large",
                "max-snippet": -1
            }
        },
        category: "technology",
        verification: {
            google: "google-site-verification-code-here"
        },
        manifest: "/manifest.json",
        appleWebApp: {
            capable: true,
            statusBarStyle: "default",
            title: SITE_NAME
        },
        other: {
            "mobile-web-app-capable": "yes"
        }
    };
}
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].map((locale)=>({
            locale
        }));
}
async function LocaleLayout({ children, params }) {
    const { locale } = await params;
    // Validate locale
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$i18n$2f$request$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].includes(locale)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    const messages = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$getMessages$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__getMessages$3e$__["getMessages"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: locale,
        dir: locale === 'ar' ? 'rtl' : 'ltr',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("head", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Schema$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/app/[locale]/layout.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "icon",
                        href: "/favicon.ico",
                        sizes: "any"
                    }, void 0, false, {
                        fileName: "[project]/app/[locale]/layout.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "apple-touch-icon",
                        href: "/apple-touch-icon.png"
                    }, void 0, false, {
                        fileName: "[project]/app/[locale]/layout.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "manifest",
                        href: "/manifest.json"
                    }, void 0, false, {
                        fileName: "[project]/app/[locale]/layout.tsx",
                        lineNumber: 128,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[locale]/layout.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
                className: "antialiased",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$server$2f$NextIntlClientProviderServer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__NextIntlClientProvider$3e$__["NextIntlClientProvider"], {
                    messages: messages,
                    children: children
                }, void 0, false, {
                    fileName: "[project]/app/[locale]/layout.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[locale]/layout.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$next$2f$third$2d$parties$2f$dist$2f$google$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["GoogleAnalytics"], {
                gaId: "G-5VWSZKK38L"
            }, void 0, false, {
                fileName: "[project]/app/[locale]/layout.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[locale]/layout.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_ec4e71e4._.js.map