const {
    basic: i,
    readings: n,
    getBasic: e,
    getBasicAudio: t,
    getReadingAudio: u
} = require("./328596B520666E4F54E3FEB2E8CBF977.js"), r = {
    shengmu: [ "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "zh", "ch", "sh", "r", "z", "c", "s", "y", "w" ],
    yunmu: [ "a", "o", "e", "i", "u", "v", "ai", "ei", "ui", "ao", "ou", "iu", "ie", "ve", "er", "an", "en", "in", "un", "vn", "ang", "eng", "ing", "ong" ],
    zhengti: [ "zhi", "chi", "shi", "ri", "zi", "ci", "si", "yi", "wu", "yu", "ye", "yue", "yuan", "yin", "yun", "ying" ]
}, a = {
    danyunmu: r.yunmu.slice(0, 6),
    fuyunmu: r.yunmu.slice(6, 15),
    biyunmu: r.yunmu.slice(15),
    zhengti: r.zhengti
};

function s(n) {
    return (r[n] || []).map(e => {
        const u = i[e], r = {
            word: u.pinyin,
            mp3: t(e, "pages-diandu")
        };
        return "zhengti" !== n && (r.desc = (u.extraDescriptions || []).find(i => i.startsWith(u.pinyin + "：")) || u.description), 
        r;
    });
}

module.exports = {
    groups: r,
    toneGroups: a,
    getBasicList: s,
    getWritingList: function(i) {
        return s(i).map(({
            word: i,
            mp3: n
        }) => ({
            word: i,
            mp3: n,
            gif: e(i).writing.animation
        }));
    },
    getAnalysisData: function(i) {
        const t = e(i);
        if (!t) return null;
        const r = {
            value: t.pinyin,
            text: t.example.character,
            pinyin: t.example.pinyin,
            hanzi: t.example.words,
            img: t.image,
            xie: t.writing.image,
            yaoling: t.description
        };
        return t.readingIds.forEach((i, e) => {
            r["s" + (e + 1)] = n[i].pinyin, r["d" + (e + 1)] = u(i);
        }), r;
    },
    getToneGroups: function() {
        const e = [ "单韵母", "复韵母", "鼻韵母", "整体认读" ];
        let t = 0;
        return Object.keys(a).map((r, s) => {
            const o = [];
            return a[r].forEach(e => i[e].readingIds.forEach((i, r) => {
                o.push({
                    id: ++t,
                    title: "ve" === e ? [ "üē", "üé", "üě", "üè" ][r] : n[i].pinyin,
                    audioUrl: u(i)
                });
            })), {
                title: e[s],
                data: o
            };
        });
    }
};