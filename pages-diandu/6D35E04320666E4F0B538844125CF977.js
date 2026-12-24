function t(t) {
    if ("string" != typeof t) return t;
    try {
        return JSON.parse(t);
    } catch (e) {
        e = e;
        try {
            return JSON.parse(decodeURIComponent(t));
        } catch (t) {
            t = t;
            return null;
        }
    }
}

module.exports = {
    decodeShareValue: function(t) {
        const e = null == t ? "" : String(t);
        try {
            return decodeURIComponent(e);
        } catch (t) {
            t = t;
            return e;
        }
    },
    readShareJSON: t,
    readPracticeResult: function(e) {
        const r = t(e);
        return !r || "string" != typeof r.practiceType || !r.practiceType || "string" != typeof r.practiceTitle || !r.practiceTitle || !Number.isInteger(r.totalCount) || r.totalCount <= 0 || !Number.isInteger(r.correctCount) || r.correctCount < 0 || r.correctCount > r.totalCount ? null : Object.assign({}, r, {
            correctRate: Math.round(r.correctCount / r.totalCount * 100)
        });
    }
};