function e(e, n) {
    try {
        return e() || n;
    } catch (e) {
        e = e;
        return n;
    }
}

module.exports = {
    reportRuntimeError: function(n, r, t, o, s, i) {
        try {
            const a = n._runtimeDiagnostics || (n._runtimeDiagnostics = {
                seen: new Set()
            });
            if (a.seen.size >= 10) return;
            const c = e(s, []), m = String((c[c.length - 1] || {}).route || "").split("?")[0], g = String(t && (t.stack || t.message) || t || "Unknown error").replace(/(https?:\/\/[^\s?"'<>)]*)\?[^\s"'<>)]*/g, "$1?[redacted]").slice(0, 2e3), u = o + ":" + m + ":" + g;
            if (a.seen.has(u)) return;
            a.seen.add(u);
            const l = n.globalData || {}, d = l.systemInfo && l.systemInfo.SDKVersion ? l.systemInfo : e(() => r.getSystemInfoSync(), {}), f = e(() => r.getAppBaseInfo(), d), S = e(() => r.getAccountInfoSync(), {}).miniProgram || {}, p = {
                diagnosticVersion: "2026-09-26.1",
                kind: o,
                route: m,
                error: g,
                timestamp: new Date().toISOString(),
                releaseVersion: S.version || "",
                envVersion: S.envVersion || l.EnvVersion || "",
                sdkVersion: f.SDKVersion || d.SDKVersion || "",
                wechatVersion: f.version || d.version || "",
                platform: d.platform || "",
                model: d.model || ""
            };
            e(() => i.error("[runtime-diagnostic]", p));
            const V = e(() => r.getRealtimeLogManager(), null);
            return V && e(() => V.error("runtime-diagnostic", p)), p;
        } catch (e) {}
    }
};