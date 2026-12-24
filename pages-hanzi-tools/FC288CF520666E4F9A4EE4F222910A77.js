const e = require("../3CC1BC7520666E4F5AA7D472CA8BF977.js"), t = require("../328596B520666E4F54E3FEB2E8CBF977.js"), i = require("./0FF79F6020666E4F6991F76759810A77.js"), {
    words: r,
    textbooks: n
} = require("./DFFB60B620666E4FB99D08B181A10A77.js"), a = e => JSON.parse(JSON.stringify(e));

module.exports = {
    getCards: e => a(i[e] || []),
    getTextbooks: e => a(n[Number(e)] || []),
    getStrokeMetadata: function(i) {
        const n = e.getCharacter(i), a = {}, s = {};
        return n && n.readingIds.forEach(e => {
            const n = t.getReading(e);
            if (!n) return;
            const d = t.getReadingAudio(e);
            d && (a[n.pinyin] = d), s[n.pinyin] = ((r[i] || {})[e] || []).slice();
        }), {
            duyinMap: a,
            pinyinMap: s
        };
    }
};