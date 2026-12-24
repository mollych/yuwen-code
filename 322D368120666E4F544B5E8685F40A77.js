function e(e, n) {
    const o = n || {};
    if (console.error("[auth] login failed", o), "function" == typeof e) try {
        e(o);
    } catch (e) {
        e = e;
        console.error("[auth] login error reporter failed", e);
    }
}

module.exports = {
    loginWithWx: async function(n) {
        const o = n || {}, r = o.wxApi || ("undefined" != typeof wx ? wx : null), t = o.requestFn || require("./19BE357420666E4F7FD85D7349250A77.js").request, s = function(e, n) {
            const o = String(e || "").replace(/\/$/, ""), r = String(n || "").replace(/^\/?/, "/");
            return o ? `${o}${r}` : r;
        }(o.apiBaseUrl, o.loginEndpoint || "/user/wx-login");
        console.log("[auth] login start", {
            apiBaseUrl: o.apiBaseUrl || "",
            loginEndpoint: o.loginEndpoint || "/user/wx-login",
            loginUrl: s
        });
        const l = await function(e) {
            return new Promise(n => {
                e && "function" == typeof e.login ? e.login({
                    success: e => n(e && e.code ? e.code : ""),
                    fail: () => n("")
                }) : n("");
            });
        }(r);
        if (!l) return e(o.onError, {
            stage: "wx.login",
            message: "wx.login returned empty code",
            loginUrl: s
        }), null;
        try {
            const n = await t({
                url: s,
                method: "POST",
                data: {
                    code: l
                }
            });
            return n && 200 === Number(n.code) && n.data && n.data.token ? (r && "function" == typeof r.setStorageSync && (r.setStorageSync("token", n.data.token), 
            r.setStorageSync("userInfo", n.data.user || null)), console.log("[auth] login success", {
                loginUrl: s,
                hasToken: !!n.data.token
            }), n.data) : (e(o.onError, {
                stage: "login-response",
                message: "login response is invalid",
                loginUrl: s,
                response: n
            }), null);
        } catch (n) {
            n = n;
            return e(o.onError, {
                stage: "login-request",
                message: n && n.message ? n.message : String(n || "request failed"),
                loginUrl: s,
                error: n
            }), null;
        }
    }
};