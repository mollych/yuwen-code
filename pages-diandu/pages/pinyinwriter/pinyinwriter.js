try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const {
    getWritingList: t
} = require("../../../ED6129C720666E4F8B0741C07ADBF977.js"), i = require("../../../48E46C8420666E4F2E8204833B150A77.js");

Page({
    data: {
        words: [],
        mp3: "",
        imgUrl: "",
        currentWord: "",
        hz_writer_index: 0,
        switch_key: ""
    },
    pinyinList: [],
    yunmuList: t("yunmu"),
    shengmuList: t("shengmu"),
    onLoad: function(t) {
        const i = t.key || "yunmu";
        this.pinyinList = "shengmu" === i ? this.shengmuList : this.yunmuList, /* __DECOMP_FIX__: pinyin 字体已由 app.wxss @font-face 全局加载 */ void 0, this.setData({
            switch_key: i,
            words: this.pinyinList
        }), this.setPinyinWriter(0, 500);
    },
    setPinyinWriter: function(t, i) {
        clearTimeout(this._playTimer);
        const n = this._playRequest = (this._playRequest || 0) + 1, s = this.data.words[t];
        this.setData({
            mp3: s.mp3,
            currentWord: s.word,
            hz_writer_index: t,
            imgUrl: `${s.gif}?t=${Date.now()}`
        }), i && i > 0 ? this._playTimer = setTimeout(() => {
            n === this._playRequest && this.play(s.mp3);
        }, i) : this.play(s.mp3);
    },
    labelbindtap: function(t) {
        const i = t.currentTarget.dataset.index;
        this.setPinyinWriter(i, 0);
    },
    prevWord: function() {
        const t = this.data.words.length;
        if (!t) return;
        const i = (this.data.hz_writer_index - 1 + t) % t;
        this.setPinyinWriter(i, 0);
    },
    nextWord: function() {
        const t = this.data.words.length;
        if (!t) return;
        const i = (this.data.hz_writer_index + 1) % t;
        this.setPinyinWriter(i, 0);
    },
    replayGif: function() {
        this.setPinyinWriter(this.data.hz_writer_index, 0);
    },
    switchbindtap: function(t) {
        const i = t.currentTarget.dataset.key;
        console.log("key:" + i), this.pinyinList = "shengmu" === i ? this.shengmuList : this.yunmuList, 
        this.setData({
            switch_key: i,
            words: this.pinyinList
        }), this.setPinyinWriter(0, 300);
    },
    mp3play: function(t) {
        const i = t.currentTarget.dataset.mp3;
        this.play(i);
    },
    play: function(t) {
        i.playPageAudio(this, wx, "pronunciation", t);
    },
    onReady: function() {},
    onShow: function() {
        i.showPageAudio(this);
    },
    onHide: function() {
        this._playRequest = (this._playRequest || 0) + 1, clearTimeout(this._playTimer), 
        i.hidePageAudio(this);
    },
    onUnload: function() {
        this.onHide(), i.disposePageAudio(this);
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return {
            title: "拼音笔顺书写 · 一笔一笔学写字",
            path: "/pages-diandu/pages/pinyinwriter/pinyinwriter?key=" + this.data.switch_key
        };
    }
});