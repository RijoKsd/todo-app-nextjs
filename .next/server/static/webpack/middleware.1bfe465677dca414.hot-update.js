"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
self["webpackHotUpdate_N_E"]("middleware",{

/***/ "(middleware)/./middleware.js":
/*!***********************!*\
  !*** ./middleware.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth */ \"(middleware)/./node_modules/next-auth/index.js\");\n/* harmony import */ var _lib_auth_config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lib/auth.config */ \"(middleware)/./lib/auth.config.js\");\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,next_auth__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(_lib_auth_config__WEBPACK_IMPORTED_MODULE_1__.authConfig).auth);\nconst config = {\n    // Use matcher to exclude public files, images, etc.\n    matcher: [\n        \"/((?!api|_next/static|_next/image|.*\\\\.png$).*)\"\n    ]\n}; /*\nEXPLANATION:\n- NextAuth(authConfig).auth: This initializes just the session checking part \n  of NextAuth without loading the database drivers.\n- matcher: This ensures the middleware runs on every page except for internal \n  Next.js files and static assets.\n*/ \n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4vbWlkZGxld2FyZS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQWlDO0FBQ2M7QUFFL0MsaUVBQWVBLHFEQUFRQSxDQUFDQyx3REFBVUEsRUFBRUMsSUFBSSxFQUFDO0FBRWxDLE1BQU1DLFNBQVM7SUFDcEIsb0RBQW9EO0lBQ3BEQyxTQUFTO1FBQUM7S0FBa0Q7QUFDOUQsRUFBRSxDQUVGOzs7Ozs7QUFNQSIsInNvdXJjZXMiOlsiRTpcXEhvYmJ5UHJvamVjdFxcTkVYVCBKU1xcc3FsLXRvZG8tYXBwXFxtaWRkbGV3YXJlLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBOZXh0QXV0aCBmcm9tIFwibmV4dC1hdXRoXCI7XG5pbXBvcnQgeyBhdXRoQ29uZmlnIH0gZnJvbSBcIi4vbGliL2F1dGguY29uZmlnXCI7XG5cbmV4cG9ydCBkZWZhdWx0IE5leHRBdXRoKGF1dGhDb25maWcpLmF1dGg7XG5cbmV4cG9ydCBjb25zdCBjb25maWcgPSB7XG4gIC8vIFVzZSBtYXRjaGVyIHRvIGV4Y2x1ZGUgcHVibGljIGZpbGVzLCBpbWFnZXMsIGV0Yy5cbiAgbWF0Y2hlcjogW1wiLygoPyFhcGl8X25leHQvc3RhdGljfF9uZXh0L2ltYWdlfC4qXFxcXC5wbmckKS4qKVwiXSxcbn07XG5cbi8qXG5FWFBMQU5BVElPTjpcbi0gTmV4dEF1dGgoYXV0aENvbmZpZykuYXV0aDogVGhpcyBpbml0aWFsaXplcyBqdXN0IHRoZSBzZXNzaW9uIGNoZWNraW5nIHBhcnQgXG4gIG9mIE5leHRBdXRoIHdpdGhvdXQgbG9hZGluZyB0aGUgZGF0YWJhc2UgZHJpdmVycy5cbi0gbWF0Y2hlcjogVGhpcyBlbnN1cmVzIHRoZSBtaWRkbGV3YXJlIHJ1bnMgb24gZXZlcnkgcGFnZSBleGNlcHQgZm9yIGludGVybmFsIFxuICBOZXh0LmpzIGZpbGVzIGFuZCBzdGF0aWMgYXNzZXRzLlxuKi9cbiJdLCJuYW1lcyI6WyJOZXh0QXV0aCIsImF1dGhDb25maWciLCJhdXRoIiwiY29uZmlnIiwibWF0Y2hlciJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(middleware)/./middleware.js\n");

/***/ })

});