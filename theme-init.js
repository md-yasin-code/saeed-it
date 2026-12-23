/* Apply the saved theme before the first paint to avoid a flash. */
(function () {
    "use strict";
    try {
        document.documentElement.dataset.theme = localStorage.getItem("saeed-it-theme") || "light";
    } catch (_) {
        document.documentElement.dataset.theme = "light";
    }
})();
