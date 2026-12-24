const e = require("./3CC1BC7520666E4F5AA7D472CA8BF977.js"), {
    mediaBase: t
} = require("./78A14B5120666E4F1EC7235654BBF977.js"), r = require("./745848A620666E4F123E20A1CB9BF977.js"), s = "hanzi-images:v1", n = 864e5, i = e => ("number" == typeof e || "string" == typeof e) && /^\d+$/.test(String(e)) && Number(e) <= 2147483647;

function o(e, t) {
    return !(!e || "object" != typeof e || Array.isArray(e)) && Object.entries(e).every(([ e, r ]) => {
        const s = /^(?:(?:xiangxingImg|hanziSvg)\/(0|[1-9]\d*)\.png|hanziGif\/(0|[1-9]\d*)\.jpg)$/.exec(e);
        return s && t.includes(Number(s[1] || s[2])) && "string" == typeof r && /^https:\/\/mmbiz\.qpic\.cn\//.test(r);
    });
}

function a(a = r.images, {
    now: c = Date.now,
    storage: u = "undefined" == typeof wx ? null : wx
} = {}) {
    const f = new Map(), g = new Map();
    try {
        const e = u && u.getStorageSync(s);
        if (e && Array.isArray(e.entries)) for (const [ t, r ] of e.entries.slice(-512)) i(t) && r && Number.isFinite(r.at) && c() - r.at < n && o(r.data, [ Number(t) ]) && f.set(Number(t), r);
    } catch (e) {}
    function l() {
        for (;f.size > 512; ) f.delete(f.keys().next().value);
        try {
            u && u.setStorageSync(s, {
                entries: Array.from(f)
            });
        } catch (e) {}
    }
    function m(e) {
        const r = {
            ...e
        };
        return [ "previewUrl", "imageUrl", "svgUrl" ].forEach(e => {
            const s = r[e];
            if (s && 0 === s.indexOf(t)) {
                const n = s.slice(t.length), i = f.get(Number(n.split("/")[1].split(".")[0])), o = i && i.data[n];
                "string" == typeof o && /^https:\/\/mmbiz\.qpic\.cn\//.test(o) && (r[e] = o);
            }
        }), r;
    }
    return {
        loadImageMappings: function(e) {
            const t = Array.isArray(e) ? e : [ e ], r = [ ...new Set(t.filter(i).map(Number)) ], s = r.filter(e => !g.has(e) && (!f.has(e) || c() - f.get(e).at >= n));
            for (let e = 0; e < s.length; e += 128) {
                const t = s.slice(e, e + 128), r = Promise.resolve().then(() => a(t)).then(e => {
                    if (!o(e, t)) throw new Error("图片地址响应异常");
                    const r = new Map(t.map(e => [ e, {} ]));
                    for (const [ t, s ] of Object.entries(e)) r.get(Number(t.split("/")[1].split(".")[0]))[t] = s;
                    for (const [ e, t ] of r) f.delete(e), f.set(e, {
                        at: c(),
                        data: t
                    });
                    return l(), !0;
                }).catch(() => !1).finally(() => t.forEach(e => g.delete(e)));
                t.forEach(e => g.set(e, r));
            }
            return Promise.all(r.map(e => g.get(e) || !0)).then(e => e.every(Boolean));
        },
        getPictureResources: t => m(e.getPictureResources(t)),
        getCourseResources: t => m(e.getCourseResources(t))
    };
}

const c = a();

module.exports = {
    ...c,
    createImageResources: a
};