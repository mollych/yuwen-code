try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../76D1262020666E4F10B74E27544CF977.js"), {
    getReadingAudio: e
} = require("../../../328596B520666E4F54E3FEB2E8CBF977.js");

Page({
    data: {
        o: "",
        l: 0,
        u: "",
        sel1: "",
        sel2: "",
        sel3: "",
        sel4: "",
        curSrc: "",
        sel1Status: 0,
        sel2Status: 0,
        sel3Status: 0,
        sel4Status: 0,
        isAnswered: !1,
        answerRecords: [],
        totalQuestions: 0,
        currentQuestionIndex: 0,
        practiceStartTime: null,
        questionList: [],
        seed: ""
    },
    onLoad: function(t) {
        /* __DECOMP_FIX__: pinyin 字体已由 app.wxss @font-face 全局加载 */ void 0, this.audioCtx = wx.createInnerAudioContext();
        const e = this.normalizePracticeType(t.o), s = t.seed || `${e}-${Date.now()}`, i = this.generateQuestionList(e, s);
        this.setData({
            o: e,
            seed: s,
            questionList: i,
            totalQuestions: i.length,
            currentQuestionIndex: 0,
            practiceStartTime: new Date(),
            l: 0,
            answerRecords: []
        }), this.initData();
    },
    onShareAppMessage: function(t) {
        return {
            title: "拼音",
            path: "/pages/index/index",
            success: function(t) {
                "shareAppMessage:ok" === t.errMsg && console.log("转发成功");
            },
            fail: function(t) {
                ("shareAppMessage:fail cancel" === t.errMsg || t.errMsg) && console.log("转发失败");
            }
        };
    },
    initData: function() {
        const t = this.data.questionList;
        if (t && t.length > 0 && t[this.data.l]) {
            const e = t[this.data.l];
            this.setData({
                sel1: e.s1,
                sel2: e.s2,
                sel3: e.s3,
                sel4: e.s4,
                curSrc: e.d1,
                u: e.ans,
                currentQuestionIndex: this.data.l,
                sel1Status: 0,
                sel2Status: 0,
                sel3Status: 0,
                sel4Status: 0,
                isAnswered: !1
            }), this.audioCtx.src = e.d1, this.audioCtx.play();
        }
    },
    sel: function(t) {
        if (this.data.isAnswered) return;
        const e = t.currentTarget.dataset.sel, s = Math.floor(4 * Math.random()), i = e === this.data.u, n = {
            questionIndex: this.data.l,
            question: this.data.u,
            userAnswer: e,
            options: [ this.data.sel1, this.data.sel2, this.data.sel3, this.data.sel4 ],
            isCorrect: i,
            audioSrc: this.data.curSrc
        }, a = [ ...this.data.answerRecords, n ];
        this.setData({
            answerRecords: a,
            isAnswered: !0
        });
        const o = this.getStatusKey(e);
        o && this.setData({
            [o]: i ? 1 : 2
        }), this.audioCtx.src = i ? `/static/mp3/right${s}.mp3` : `/static/mp3/wrong${s}.mp3`, 
        this.audioCtx.play();
        setTimeout(() => {
            this.next();
        }, i ? 1e3 : 2e3);
    },
    getStatusKey: function(t) {
        return t === this.data.sel1 ? "sel1Status" : t === this.data.sel2 ? "sel2Status" : t === this.data.sel3 ? "sel3Status" : t === this.data.sel4 ? "sel4Status" : null;
    },
    rehear: function() {
        this.audioCtx.src = this.data.curSrc, this.audioCtx.play();
    },
    next: function() {
        const t = this.data.l + 1;
        t >= this.data.totalQuestions ? this.showResult() : (this.setData({
            l: t
        }), this.initData());
    },
    generateQuestionList: function(s, i) {
        const n = t[s] || t.shengmu, a = this.createSeededRandom(i);
        if ("yindiao" === s) {
            const t = this.buildYindiaoItems(n), s = Math.min(n.questionCount || t.length, t.length), i = this.shuffleByRandom(t, a).slice(0, s), o = [];
            for (let s = 0; s < i.length; s++) {
                const n = i[s], r = t.filter(t => t.label !== n.label), u = [ n, ...this.shuffleByRandom(r, a).slice(0, 3) ], l = this.shuffleByRandom(u.map(t => t.label), a);
                o.push({
                    s1: l[0],
                    s2: l[1],
                    s3: l[2],
                    s4: l[3],
                    ans: n.label,
                    d1: e(n.audioKey)
                });
            }
            return o;
        }
        const o = n.values || [], r = Math.min(n.questionCount || o.length, o.length), u = this.shuffleByRandom(o, a).slice(0, r), l = [];
        for (let t = 0; t < u.length; t++) {
            const s = u[t], i = this.createOptions(s, o, a), r = this.resolveAudioKey(n, s, a);
            l.push({
                s1: i[0],
                s2: i[1],
                s3: i[2],
                s4: i[3],
                ans: s,
                d1: e(r)
            });
        }
        return l;
    },
    createOptions: function(t, e, s) {
        const i = e.filter(e => e !== t), n = this.shuffleByRandom(i, s), a = [ t, ...n.slice(0, 3) ];
        return this.shuffleByRandom(a, s);
    },
    resolveAudioKey: function(t, e, s) {
        if (t.audioKeys && t.audioKeys[e]) return t.audioKeys[e];
        return `${"ü" === e ? "v" : e}1`;
    },
    normalizePracticeType: function(e) {
        return "danyunmu" === e || "fuyunmu" === e ? "yunmu" : e && t[e] ? e : "shengmu";
    },
    buildYindiaoItems: function(t) {
        const e = t.toneGroups || {}, s = [ ...e.danyunmu || [], ...e.fuyunmu || [], ...e.biyunmu || [], ...e.zhengti || [] ], i = [];
        return s.forEach(t => {
            for (let e = 1; e <= 4; e++) {
                const s = `${t}${e}`;
                i.push({
                    label: this.numberedToTonePinyin(s),
                    audioKey: s
                });
            }
        }), i;
    },
    numberedToTonePinyin: function(t) {
        const e = String(t).match(/^([a-zv]+)([1-4])$/);
        if (!e) return t;
        let s = e[1];
        const i = Number(e[2]), n = {
            a: [ "ā", "á", "ǎ", "à" ],
            e: [ "ē", "é", "ě", "è" ],
            i: [ "ī", "í", "ǐ", "ì" ],
            o: [ "ō", "ó", "ǒ", "ò" ],
            u: [ "ū", "ú", "ǔ", "ù" ],
            v: [ "ǖ", "ǘ", "ǚ", "ǜ" ]
        }, a = s.replace("v", "ü");
        s = a.replace("ü", "v");
        let o = -1;
        if (s.includes("a")) o = s.indexOf("a"); else if (s.includes("o")) o = s.indexOf("o"); else if (s.includes("e")) o = s.indexOf("e"); else if (s.includes("iu")) o = s.indexOf("u"); else if (s.includes("ui")) o = s.indexOf("i"); else for (let t = s.length - 1; t >= 0; t--) if ("iuv".includes(s[t])) {
            o = t;
            break;
        }
        if (-1 === o) return a;
        const r = s.split(""), u = r[o];
        return r[o] = n[u] ? n[u][i - 1] : u, r.join("").replace(/v/g, "ü");
    },
    createSeededRandom: function(t) {
        let e = this.hashSeed(t) + 1831565813;
        return function() {
            e += 1831565813;
            let t = Math.imul(e ^ e >>> 15, 1 | e);
            return t ^= t + Math.imul(t ^ t >>> 7, 61 | t), ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
    },
    hashSeed: function(t) {
        const e = String(t || "");
        let s = 2166136261;
        for (let t = 0; t < e.length; t++) s ^= e.charCodeAt(t), s = Math.imul(s, 16777619);
        return s >>> 0;
    },
    shuffleByRandom: function(t, e) {
        const s = [ ...t ];
        for (let t = s.length - 1; t > 0; t--) {
            const i = Math.floor(e() * (t + 1));
            [ s[t], s[i] ] = [ s[i], s[t] ];
        }
        return s;
    },
    showResult: function() {
        const t = new Date(), e = Math.round((t - this.data.practiceStartTime) / 1e3), s = this.data.answerRecords.filter(t => t.isCorrect).length, i = this.data.answerRecords.length, n = Math.round(s / i * 100), a = this.data.answerRecords.filter(t => !t.isCorrect), o = this.getPracticeTitle(), r = {
            practiceType: this.data.o,
            practiceTitle: o,
            totalCount: i,
            correctCount: s,
            correctRate: n,
            duration: e,
            completedTime: this.formatTime(t),
            wrongQuestions: a,
            allRecords: this.data.answerRecords
        };
        this.savePracticeResult(r), wx.navigateTo({
            url: `/pages-diandu/pages/tingxie/result?data=${encodeURIComponent(JSON.stringify(r))}`
        });
    },
    savePracticeResult: function(t) {
        const e = "practiceResults";
        let s = wx.getStorageSync(e) || [];
        s.unshift(t), s.length > 20 && (s = s.slice(0, 20)), wx.setStorageSync(e, s);
    },
    getPracticeTitle: function() {
        const e = t[this.data.o];
        return e && e.title ? e.title : "拼音听写";
    },
    formatTime: function(t) {
        return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
    }
});