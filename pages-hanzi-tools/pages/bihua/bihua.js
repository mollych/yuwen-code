try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../A6719AD420666E4FC017F2D3CAC10A77.js"), i = require("../../../48E46C8420666E4F2E8204833B150A77.js"), a = require("../../../19BE357420666E4F7FD85D7349250A77.js"), {
    getStrokeUrl: e
} = require("../../../3CC1BC7520666E4F5AA7D472CA8BF977.js"), {
    getStrokeMetadata: n
} = require("../../FC288CF520666E4F9A4EE4F222910A77.js"), r = require("../../C64DD13120666E4FA02BB93668B10A77.js");

var s = require("../../31B6CEE220666E4F57D0A6E530B10A77.js"), o = getApp();

Page({
    hanziWriter: null,
    wordDataMap: null,
    hanziWriterInitStatus: null,
    data: {
        svg_mi: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNDAiIGhlaWdodD0iMjQwIiBpZD0iY2hhcmFjdGVyLXRhcmdldC1zdmctaW5kZXgtMCIgc3R5bGU9ImRpc3BsYXk6bm9uZSI+CjxsaW5lIHgxPSIwIiB5MT0iMCIgeDI9IjIwMCIgeTI9IjIwMCIgc3Ryb2tlLWRhc2hhcnJheT0iNCAzIiBzdHJva2U9IiNEREQiPjwvbGluZT4KPGxpbmUgeDE9IjIwMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMjAwIiBzdHJva2UtZGFzaGFycmF5PSI0IDMiIHN0cm9rZT0iI0RERCI+PC9saW5lPgo8bGluZSB4MT0iMTAwIiB5MT0iMCIgeDI9IjEwMCIgeTI9IjIwMCIgc3Ryb2tlLWRhc2hhcnJheT0iNCAzIiBzdHJva2U9IiNEREQiPjwvbGluZT4KPGxpbmUgeDE9IjAiIHkxPSIxMDAiIHgyPSIyMDAiIHkyPSIxMDAiIHN0cm9rZS1kYXNoYXJyYXk9IjQgMyIgc3Ryb2tlPSIjREREIj48L2xpbmU+Cjwvc3ZnPg==",
        hz_writer_size: 20,
        hz_writer_index: 0,
        textareaMaxlength: 20,
        textareaCounter: 0,
        textareaTips: "",
        textareaContent: "",
        radioValue: "autoplay",
        autoPinyinEnabled: !0,
        warnToastDisplay: "none",
        words: [ "天", "地", "人" ],
        word: null,
        duyinMap: null,
        bishunList: null,
        duyinList: null,
        pinyinList: null
    },
    onLoad: function(t) {
        var i = this;
        wx.showShareMenu({
            withShareTicket: !0,
            menus: [ "shareAppMessage", "shareTimeline" ]
        }), i.wordDataMap = new Map(), i.initData(i.data.words[0]), t.word && (this.setData({
            textareaContent: t.word
        }), this.bindSubmitBtn());
    },
    onShareAppMessage: t => ({
        title: "和宝宝一起学识字",
        path: "/pages-hanzi-tools/pages/bihua/bihua?ft=" + o.globalData.token
    }),
    onShareTimeline: () => ({
        title: "和宝宝一起学识字",
        query: "ft=" + o.globalData.token,
        imageUrl: ""
    }),
    onReady() {
        this._writerReady = !0, this.renderSelectedWord();
    },
    onShow() {
        i.showPageAudio(this), this._writerReady && !this.hanziWriter && this.renderSelectedWord();
    },
    onHide() {
        i.hidePageAudio(this), this._wordRequest = (this._wordRequest || 0) + 1, 
        clearTimeout(this._pinyinTimer), this.hanziWriter && this.hanziWriter.destroy(), 
        this.hanziWriter = null;
    },
    onUnload() {
        this.onHide(), i.disposePageAudio(this);
    },
    labelbindtap(t) {
        const i = Number(t.currentTarget.dataset.index);
        this.data.words[i] && (this.setData({
            hz_writer_index: i
        }), this.selectWord(!0));
    },
    selectWord(t = !1) {
        this._wordRequest = (this._wordRequest || 0) + 1, clearTimeout(this._pinyinTimer), 
        i.stopPageAudio(this), this.renderSelectedWord();
        const a = this.data.words[this.data.hz_writer_index];
        this.initData(a), t && this.data.autoPinyinEnabled && this.autoPlayPinyin(a);
    },
    renderSelectedWord() {
        if (!this._writerReady || this._audioPageHidden || this._audioPageDisposed) return;
        const t = this.data.words[this.data.hz_writer_index];
        t && (this.hanziWriter ? this._writerWord !== t && this.hanziWriter.setCharacter(t) : this.createWriter(this.data.hz_writer_index), 
        this._writerWord = t, "autoplay" === this.data.radioValue ? this.hanziWriter.loopCharacterAnimation() : this.hanziWriter.quiz());
    },
    createWriter(i) {
        const n = this._writerGeneration = (this._writerGeneration || 0) + 1;
        this.hanziWriter = t(r, {
            id: "hz-writer",
            page: this,
            character: this.data.words[i],
            padding: 5,
            showCharacter: !1,
            showOutline: !0,
            showHintAfterMisses: 1,
            strokeAnimationSpeed: .5,
            delayBetweenLoops: 3e3,
            onLoadCharDataError: () => {
                n !== this._writerGeneration || this._audioPageHidden || this._audioPageDisposed || (this.hanziWriter && this.hanziWriter.destroy(), 
                this.hanziWriter = null, wx.showToast({
                    title: "笔顺加载失败，请重试",
                    icon: "none"
                }));
            },
            charDataLoader: (t, i, n) => {
                const r = this.wordDataMap.get(t);
                r ? i(r) : a.get(e(t), {}, {
                    noAuth: !0
                }).then(a => {
                    if (!a || !Array.isArray(a.strokes) || !a.strokes.length) throw new Error("Invalid stroke data");
                    this.wordDataMap.set(t, a), i(a);
                }).catch(n);
            }
        });
    },
    bindTextareaInput: function(t) {
        var i = t.detail.value.length, a = "";
        i >= this.data.textareaMaxlength && (a = "textarea-tips"), this.setData({
            textareaCounter: i,
            textareaContent: t.detail.value,
            textareaTips: a
        });
    },
    bindQuizBtn: function(t) {
        this.renderSelectedWord();
    },
    bindSubmitBtn: function(t) {
        var i = this, a = i.data.textareaContent;
        if (console.log("输入内容：", a), "" != a) {
            var e = a.match(/[\u4e00-\u9fa5]/g);
            if (console.log("查询内容：", e), !e) return;
            a = e.join(""), i.writerMap = new Map();
            for (var n = [], r = 0; r < a.length && !(r >= i.data.hz_writer_size); r++) n.push(a.charAt(r));
            i.setData({
                hz_writer_index: 0,
                words: n
            }), i.selectWord();
        }
    },
    clean: function(t) {
        this.setData({
            textareaContent: ""
        });
    },
    radioChange(t) {
        this.setData({
            radioValue: t.detail.value
        }), this.renderSelectedWord();
    },
    warnToast: function() {
        var t = this;
        t.setData({
            warnToastDisplay: "block"
        }), setTimeout(function() {
            t.setData({
                warnToastDisplay: "none"
            });
        }, 2e3);
    },
    initData1: function(t) {
        this.initData(t);
    },
    initData: function(t) {
        var i = this;
        this._dataWord = t;
        var n = "hanzi_data_own_v1_" + t;
        try {
            var r = wx.getStorageSync(n);
            if (r && r.timestamp) {
                var s = new Date().getTime(), o = r.timestamp;
                if (s - o < 6048e5) return console.log("使用缓存数据:", t), void i.processHanziData(r.data);
                console.log("缓存已过期，删除缓存:", t), wx.removeStorageSync(n);
            }
        } catch (t) {
            t = t;
            console.log("读取缓存失败:", t);
        }
        return console.log("请求接口数据:", t), a.get(e(t), {}, {
            noAuth: !0
        }).then(function(a) {
            if (a && a.strokes) {
                var e = {
                    word: t,
                    bishunList: a.strokes,
                    duyinMap: {},
                    pinyinMap: {}
                };
                try {
                    var r = {
                        data: e,
                        timestamp: new Date().getTime()
                    };
                    wx.setStorageSync(n, r), console.log("数据已缓存:", t);
                } catch (t) {
                    t = t;
                    console.log("缓存保存失败:", t);
                }
                i._audioPageDisposed || i._dataWord !== t || i.processHanziData(e);
            }
        }).catch(function(t) {
            console.error("请求失败:", t);
        });
    },
    processHanziData: function(t) {
        const i = n(t.word);
        t = {
            ...t,
            duyinMap: {
                ...t.duyinMap,
                ...i.duyinMap
            },
            pinyinMap: {
                ...t.pinyinMap,
                ...i.pinyinMap
            }
        };
        var a = [];
        for (var e in t.duyinMap) a.push({
            pinyin: e,
            url: t.duyinMap[e]
        });
        console.log(a);
        var r = [];
        for (var e in t.pinyinMap) r.push({
            pinyin: e,
            phraseList: t.pinyinMap[e]
        });
        console.log(r);
        for (var o = [], h = 0; h < t.bishunList.length; h++) {
            var d = '<svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="22px" height="22px">';
            d += '<g transform="translate(0, 22) scale(0.024, -0.024)">';
            for (var l = 0; l <= h; l++) {
                d += '<path d="{path}" style="fill: {fontColor};"></path>'.replace("{path}", t.bishunList[l]).replace("{fontColor}", l == h ? "red" : "grey");
            }
            d += "</g></svg>", o.push("data:image/svg+xml;base64," + s.btoa(d));
        }
        console.log(o), this.setData({
            word: t,
            duyinMap: t.duyinMap,
            bishunList: o,
            duyinList: a,
            pinyinList: r
        });
    },
    mp3play(t) {
        const a = t.currentTarget.dataset.pinyin;
        i.playPageAudio(this, wx, "pronunciation", this.data.duyinMap[a], {
            useWebAudioImplement: !1
        });
    },
    selectTextbook: function(t) {
        console.log("选择课本"), wx.navigateTo({
            url: "/pages-hanzi-tools/pages/bihua/textbook"
        });
    },
    toggleAutoPinyin: function() {
        this.setData({
            autoPinyinEnabled: !this.data.autoPinyinEnabled
        }), wx.showToast({
            title: this.data.autoPinyinEnabled ? "已开启自动读音" : "已关闭自动读音",
            icon: "success",
            duration: 1500
        });
    },
    autoPlayPinyin(t) {
        const a = this._wordRequest;
        clearTimeout(this._pinyinTimer), this._pinyinTimer = setTimeout(() => {
            if (a !== this._wordRequest || !this.data.autoPinyinEnabled || !this.data.word || this.data.word.word !== t) return;
            const e = this.data.duyinList && this.data.duyinList[0];
            e && i.playPageAudio(this, wx, "pronunciation", e.url, {
                useWebAudioImplement: !1
            });
        }, 1300);
    }
});