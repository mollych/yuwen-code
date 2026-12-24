const e = require("./3CC1BC7520666E4F5AA7D472CA8BF977.js"), r = require("./328596B520666E4F54E3FEB2E8CBF977.js"), s = require("./9D4F8F2220666E4FFB29E725528BF977.js"), n = require("./745848A620666E4F123E20A1CB9BF977.js"), t = e => JSON.parse(JSON.stringify(e));

function i({
    loadCharacter: i = n.character,
    imageResources: o = s,
    now: a = Date.now
} = {}) {
    const u = new Map(), c = new Map();
    return async function(s) {
        if ("string" != typeof s) return null;
        const n = s.trim().normalize("NFC");
        if (1 !== Array.from(n).length) return null;
        const d = e.getCharacter(n);
        if (!d) return null;
        const l = {
            ...d,
            readings: d.readingIds.map(e => ({
                ...t(r.getReading(e)),
                id: e,
                audio: r.getReadingAudio(e)
            })),
            images: {
                illustrations: [],
                glyphs: [],
                strokeAnimations: [],
                cards: []
            },
            cards: [],
            sources: [],
            status: "ready"
        };
        let p;
        try {
            p = await function(e) {
                const r = c.get(e);
                return r && a() - r.at < 864e5 ? Promise.resolve(r.record) : (u.has(e) || u.set(e, Promise.resolve().then(() => i(e)).then(r => {
                    if (!(r && Array.isArray(r.entries) && Array.isArray(r.pictures) && Array.isArray(r.cards))) throw new Error("汉字资源响应异常");
                    for (c.delete(e), c.set(e, {
                        at: a(),
                        record: r
                    }); c.size > 128; ) c.delete(c.keys().next().value);
                    return r;
                }).finally(() => u.delete(e))), u.get(e));
            }(n);
        } catch {
            return l.status = "index-unavailable", l;
        }
        const g = [ ...p.entries.map(e => e.mediaId), ...p.pictures.map(e => e.id) ], f = await o.loadImageMappings(g);
        l.status = f ? "ready" : "image-fallback";
        const m = new Map();
        function y(r, s, n) {
            if (null == r) return;
            const t = e.getPictureResources(r), i = o.getPictureResources(r), a = [ [ "illustrations", "imageUrl" ], [ "glyphs", "svgUrl" ] ];
            n && a.push([ "strokeAnimations", "previewUrl" ]);
            for (const [ e, r ] of a) {
                if (!t[r]) continue;
                const n = e + ":" + t[r];
                let o = m.get(n);
                o || (o = {
                    url: i[r],
                    sourceUrl: t[r],
                    mapped: i[r] !== t[r],
                    sources: []
                }, m.set(n, o), l.images[e].push(o)), o.sources.push(s);
            }
        }
        for (const e of p.entries) {
            const {
                mediaId: s,
                gradeCode: n,
                lessonIndex: t,
                itemIndex: i,
                lesson: o,
                reading: a,
                pinyin: u
            } = e, c = {
                kind: "textbook",
                gradeCode: n,
                lessonIndex: t,
                itemIndex: i,
                lesson: o,
                readingId: r.normalizeReadingId(a) || null,
                pinyin: u
            };
            l.sources.push(c), y(s, c, !0);
        }
        for (const {
            id: e,
            pinyin: r
        } of p.pictures) {
            const s = {
                kind: "picture",
                index: e,
                pinyin: r
            };
            l.sources.push(s), y(e, s, !1);
        }
        l.cards = t(p.cards);
        for (const e of l.cards) {
            const r = {
                kind: "card",
                group: e.group,
                id: e.id
            };
            l.sources.push(r);
            for (const s of [ "url", "renurl" ]) {
                const n = e[s];
                if ("string" != typeof n || !n) continue;
                const t = "cards:" + n;
                let i = m.get(t);
                i || (i = {
                    url: n,
                    sourceUrl: n,
                    mapped: !1,
                    sources: []
                }, m.set(t, i), l.images.cards.push(i)), i.sources.push({
                    ...r,
                    field: s
                });
            }
        }
        return l;
    };
}

module.exports = {
    createResourceQuery: i,
    getResources: i()
};