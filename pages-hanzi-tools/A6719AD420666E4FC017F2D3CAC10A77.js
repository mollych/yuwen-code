module.exports = function(t, r) {
    if (!r || "function" != typeof r.charDataLoader) throw new Error("An explicit first-party stroke loader is required");
    let e, a = !1;
    const o = new Set(), n = t => {
        const r = setTimeout(() => {
            o.delete(r), t();
        }, 16);
        o.add(r);
    };
    e = t({
        ...r,
        onLoadCharDataError: r.onLoadCharDataError || (() => {}),
        charDataLoader(t, o, i) {
            const d = t => {
                !a && i && i(t);
            };
            r.charDataLoader(t, t => {
                let r = 0;
                const i = () => {
                    a || (e && e.writer.target.getContext() ? o(t) : ++r < 313 ? n(i) : d(new Error("Canvas initialization timed out")));
                };
                n(i);
            }, d);
        }
    });
    const i = e.writer, d = i._withData;
    i._withData = function(t) {
        return a ? Promise.resolve() : d.call(this, () => {
            if (!a) return t();
        });
    };
    const c = e.destroy.bind(e);
    return e.destroy = () => {
        a || (a = !0, o.forEach(clearTimeout), o.clear(), i._loadingManager.loadingFailed = !0, 
        i._renderState && i._renderState.cancelAll(), c());
    }, e;
};