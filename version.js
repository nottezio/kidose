/* Satu-satunya tempat nomor versi ditulis. Format: YYYY-MM-DD.N
 * Dibaca oleh index.html (lewat <script>) dan sw.js (lewat importScripts). */
(function (root) {
  const K = (root.KIDOSE = root.KIDOSE || {});
  K.APP_VERSION = '2026-12-24.1';
  K.CACHE_NAME = `kidose-${K.APP_VERSION}`;
})(typeof self !== 'undefined' ? self : globalThis);
