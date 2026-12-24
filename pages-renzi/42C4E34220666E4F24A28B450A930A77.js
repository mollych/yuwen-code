const t = require("../3293C7A120666E4F54F5AFA60A450A77.js");

module.exports = function(e) {
    let n = {}, u = null;
    try {
        n = e.getSystemInfoSync() || {}, u = "function" == typeof e.getMenuButtonBoundingClientRect ? e.getMenuButtonBoundingClientRect() : null;
    } catch (t) {}
    const r = Number(n.windowWidth) || 375, i = Number(n.statusBarHeight) || 20, o = t(n), h = o ? 24 : 40 * r / 750, a = Math.min(r - 2 * h, o ? 880 : r), l = (r - a) / 2, m = u && Number(u.left) > 0 ? Number(u.left) : r - 97;
    return {
        statusBarHeight: i,
        headerTopInset: u && Number(u.top) > 0 ? Number(u.top) : i + 6,
        headerHeight: u && Number(u.height) > 0 ? Number(u.height) : 32,
        headerWidth: Math.max(0, Math.min(a, m - l - 8))
    };
};