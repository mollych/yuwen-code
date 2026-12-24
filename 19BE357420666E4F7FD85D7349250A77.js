const e = require("./8FF0D31120666E4FE996BB16A56BF977.js"), t = require("./5635B28120666E4F3053DA8697E40A77.js"), {
    httpCacheKey: r
} = require("./E07965A620666E4F861F0DA175050A77.js"), n = new t();

function o(t, r) {
    const n = String(t || "");
    return n ? r || function(e) {
        return /^https?:\/\//i.test(String(e || ""));
    }(n) ? n : `${String(e.httpsUrl || "").replace(/\/$/, "")}${n}` : "";
}

const c = new class {
    constructor() {
        this.aesCrypto = n;
    }
    request(e, t, n, c, s) {
        const a = t || "GET", i = Object.assign({
            noUrl: !1,
            noAuth: !1,
            noVerify: !1,
            http_cacheKey: "",
            http_cacheExpire: 0,
            cacheKey: "",
            cacheExpireSec: 0
        }, c || {}), u = o(e, i.noUrl), p = n || {}, l = this.buildHeader(u, i.noAuth, s), d = i.rawResponse ? 0 : Number(i.http_cacheExpire || i.cacheExpireSec || 0);
        let h;
        if (d > 0) {
            h = r(a, u, p, i.http_cacheKey || i.cacheKey);
            const e = wx.getStorageSync(h);
            if (e && e.expireTime > Date.now()) return Promise.resolve(e.data);
        }
        return new Promise((e, t) => {
            wx.request({
                url: u,
                method: a,
                data: p,
                header: l,
                success: r => {
                    try {
                        const t = this.interceptAfter(r, i);
                        d > 0 && wx.setStorageSync(h, {
                            data: t,
                            expireTime: Date.now() + 1e3 * d
                        }), e(t);
                    } catch (e) {
                        e = e;
                        t(e);
                    }
                },
                fail: e => {
                    t(new Error(`网络错误: ${e && e.errMsg ? e.errMsg : e}`));
                }
            });
        });
    }
    buildHeader(t, r, n) {
        const o = Object.assign({}, n || {});
        if (!r) {
            const t = function() {
                const e = wx.getStorageSync("token") || wx.getStorageSync("accessToken");
                return e || ((wx.getStorageSync("_TOKEN") || {}).ACCESSTOKEN || "");
            }();
            t && (o.Authorization = `${e.tokenPrefix}${t}`);
        }
        if (e.configVersion && (o.version = e.configVersion), String(t || "").includes(".nbuu.")) {
            const e = function() {
                try {
                    return "function" != typeof getApp ? null : getApp() || null;
                } catch (e) {
                    e = e;
                    return null;
                }
            }(), t = e && e.globalData ? e.globalData : {};
            o.AppId = t.AppId || t.appId || "";
            try {
                "function" == typeof wx.getAccountInfoSync && (o.AppId = wx.getAccountInfoSync().miniProgram.appId || o.AppId);
            } catch (e) {
                e = e;
                console.warn("[request] getAccountInfoSync failed", e);
            }
            o.AppVersion = t.AppVersion || t.appVersion || "";
        }
        return o;
    }
    interceptAfter(e, t) {
        if (t.rawResponse) return e;
        const r = e.data;
        let n = r;
        if ("string" == typeof r) {
            const e = this.aesCrypto.decrypt(r);
            try {
                n = JSON.parse(e || r);
            } catch (e) {
                e = e;
                n = r;
            }
        }
        return function(e) {
            e && (wx.setStorageSync("token", e), "function" == typeof wx.removeStorageSync && (wx.removeStorageSync("accessToken"), 
            wx.removeStorageSync("_TOKEN")));
        }(n && n.data && (n.data.token || n.data.accessToken) || n && n.HEADER && n.HEADER.AUTHORIZATION || ""), 
        t.noVerify, n;
    }
    uploadFile(e, t, r, n) {
        const c = Object.assign({
            noUrl: !1,
            noAuth: !1,
            noVerify: !1
        }, r || {}), s = o(e, c.noUrl), a = this.buildHeader(s, c.noAuth, n);
        return new Promise((e, r) => {
            wx.uploadFile(Object.assign({}, t || {}, {
                url: s,
                header: a,
                success: t => {
                    try {
                        e(this.interceptAfter(t, c));
                    } catch (e) {
                        e = e;
                        r(e);
                    }
                },
                fail: e => r(new Error(`网络错误: ${e && e.errMsg ? e.errMsg : e}`))
            }));
        });
    }
    downloadFile(e, t, r) {
        const n = Object.assign({
            noUrl: !1,
            noAuth: !1
        }, t || {}), c = o(e, n.noUrl), s = this.buildHeader(c, n.noAuth, r);
        return new Promise((e, t) => {
            wx.downloadFile({
                url: c,
                header: s,
                success: e,
                fail: e => t(new Error(`网络错误: ${e && e.errMsg ? e.errMsg : e}`))
            });
        });
    }
}();

module.exports = {
    request: function(e) {
        const t = e || {};
        return c.request(t.url, t.method, t.data, t.options, t.header);
    },
    get: (e, t, r, n) => c.request(e, "GET", t, r, n),
    post: (e, t, r, n) => c.request(e, "POST", t, r, n),
    delete: (e, t, r, n) => c.request(e, "DELETE", t, r, n),
    uploadFile: (e, t, r, n) => c.uploadFile(e, t, r, n),
    downloadFile: (e, t, r) => c.downloadFile(e, t, r)
};