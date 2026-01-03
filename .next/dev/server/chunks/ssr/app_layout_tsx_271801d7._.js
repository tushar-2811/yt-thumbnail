module.exports = [
"[project]/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// This root layout is required for the app directory
// but we'll redirect to locale-specific layouts
__turbopack_context__.s([
    "default",
    ()=>RootLayout
]);
function RootLayout({ children }) {
    return children;
}
}),
];

//# sourceMappingURL=app_layout_tsx_271801d7._.js.map