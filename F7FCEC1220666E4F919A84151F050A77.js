const {
    normalizeReadingId: n,
    getReading: i
} = require("./328596B520666E4F54E3FEB2E8CBF977.js"), e = {
    "朋友": "péng you",
    "认识": "rèn shi",
    "明白": "míng bai",
    "时候": "shí hou",
    "什么": "shén me",
    "我们": "wǒ men",
    "你们": "nǐ men",
    "他们": "tā men",
    "孩子": "hái zi",
    "桌子": "zhuō zi",
    "椅子": "yǐ zi",
    "眼睛": "yǎn jing",
    "点心": "diǎn xin",
    "妈妈": "mā ma",
    "爸爸": "bà ba",
    "哥哥": "gē ge",
    "姐姐": "jiě jie",
    "弟弟": "dì di",
    "妹妹": "mèi mei",
    "银行": "yín háng",
    "行长": "háng zhǎng",
    "行走": "xíng zǒu",
    "音乐": "yīn yuè",
    "快乐": "kuài lè",
    "长大": "zhǎng dà",
    "成长": "chéng zhǎng",
    "重新": "chóng xīn",
    "重量": "zhòng liàng",
    "便宜": "pián yi",
    "方便": "fāng biàn"
};

module.exports = {
    contextualReading: function(s, {
        useLexicalDefaults: t = !0
    } = {}) {
        const h = s.map(n => n.char).join(""), a = t && e[h], r = a ? a.split(" ") : s.map(n => n.pinyin), c = i => /^[a-zü]+$/.test(i) ? 5 : Number((n(i) || "").slice(-1)), o = [];
        if (a && s.some((n, i) => n.pinyin !== r[i]) && o.push("这个词按词义读作 " + r.join(" ") + "，不按单字默认读音逐字组合。"), 
        s.forEach((i, e) => {
            const t = s[e - 1], h = s[e + 1];
            if (h) {
                if ("一" === i.char && /^yi[1245]$/.test(n(i.pinyin) || "")) {
                    if (t && "第" === t.char) return;
                    if (/[一二三四五六七八九十零〇]/.test(h.char)) return;
                    t && t.char === h.char ? r[e] = "yi" : 4 === c(r[e + 1]) ? r[e] = "yí" : [ 1, 2, 3 ].includes(c(r[e + 1])) && (r[e] = "yì");
                }
                "不" === i.char && /^bu[245]$/.test(n(i.pinyin) || "") && (t && t.char === h.char ? r[e] = "bu" : 4 === c(r[e + 1]) && (r[e] = "bú"));
            }
        }), s.some((n, i) => "一" === n.char && r[i] !== n.pinyin) && o.push("“一”在第一、二、三声前连读作 yì（第四声），在第四声前读 yí（第二声）；序数如“第一”保留 yī，重叠动词中间可读轻声。"), 
        s.some((n, i) => "不" === n.char && r[i] !== n.pinyin) && o.push("“不”在第四声前连读作 bú（第二声）；重叠问式中间可读轻声，如“好不好”。"), 
        2 === s.length && r.every(n => 3 === c(n))) {
            const e = n(r[0]), s = i(e.slice(0, -1) + "2");
            s && (r[0] = s.pinyin, o.push("两个第三声连读，前一个读成接近第二声；单字本调仍是第三声。"));
        }
        r.some(n => 5 === c(n)) && o.push("不标声调的音节读轻声，要读得轻、短。");
        const u = s.length > 2 && r.some((n, i) => 3 === c(n) && i + 1 < r.length && 3 === c(r[i + 1]));
        return u && o.push("连续第三声需按词语结构连读，不能一律逐字改成第二声；准确整词录音待补。"), {
            readings: r,
            notes: o,
            requiresPhraseAudio: u
        };
    },
    lexicalReading: function(i) {
        const s = i.map(n => n.pinyin), t = i.map(n => n.char).join("");
        return Object.prototype.hasOwnProperty.call(e, t) && s.every(i => "string" == typeof i && (n(i) || /^[a-zü]+$/.test(i) && [ 1, 2, 3, 4 ].some(e => n(i + e)))) ? e[t].split(" ") : s;
    }
};