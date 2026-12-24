const e = require("./869DECB320666E4FE0FB84B4F7550A77.js"), t = new Map(), r = new Map(), n = [];

let i = 0;

function o() {
    return "undefined" != typeof wx && "function" == typeof wx.getImageInfo;
}

function s(e) {
    if (0 === e.priority) return void n.unshift(e);
    const t = n.findIndex(t => t.priority > e.priority);
    n.splice(t < 0 ? n.length : t, 0, e);
}

function c() {
    for (;i < 2 && n.length; ) {
        const e = n.shift();
        e.state = "running", i++;
        let s = !1;
        function l(n, o) {
            s || (s = !0, i--, r.delete(e.src), n ? e.reject(n) : (o && t.set(e.src, o), 
            e.resolve(o)), c());
        }
        if (o()) try {
            wx.getImageInfo({
                src: e.src,
                success(e) {
                    e && e.path && e.width > 0 && e.height > 0 ? l(null, {
                        path: e.path,
                        width: e.width,
                        height: e.height
                    }) : l(new Error("Image information is incomplete"));
                },
                fail(e) {
                    l(new Error(e && (e.errMsg || e.message) || "Image loading failed"));
                }
            });
        } catch (u) {
            u = u;
            l(u);
        } else l(null, null);
    }
}

function l(e, i) {
    if (t.has(e)) return Promise.resolve(t.get(e));
    if ("string" != typeof e || !e || !o()) return Promise.resolve(null);
    const l = r.get(e);
    if (l) return "queued" === l.state && i < l.priority && (l.priority = i, n.splice(n.indexOf(l), 1), 
    s(l)), l.promise;
    const u = {
        src: e,
        priority: i,
        state: "queued"
    };
    return u.promise = new Promise((e, t) => {
        u.resolve = e, u.reject = t;
    }), r.set(e, u), s(u), c(), u.promise;
}

module.exports = {
    getImageInfo: function(e) {
        return l(e, 0);
    },
    peekImageInfo: function(e) {
        return t.get(e);
    },
    preloadAll: function() {
        const t = Array.from(new Set(e.map(e => e.imgSrc)));
        return Promise.all(t.map(e => l(e, 2).catch(() => null)));
    },
    preloadPage: function(t) {
        const r = e.findIndex(e => e.pageUrl === t);
        if (r < 0) return Promise.resolve([]);
        const n = [ e[r], e[r + 1], e[r - 1] ], i = new Set(), o = [];
        return n.forEach((e, t) => {
            e && !i.has(e.imgSrc) && (i.add(e.imgSrc), o.push(l(e.imgSrc, 0 === t ? 0 : 1).catch(() => null)));
        }), Promise.all(o);
    }
};