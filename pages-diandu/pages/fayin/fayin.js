try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const {
    getToneGroups: t
} = require("../../../ED6129C720666E4F8B0741C07ADBF977.js"), n = require("../../../48E46C8420666E4F2E8204833B150A77.js");

Page({
    data: {
        active: "",
        playing: "",
        pageDesc: "标调：有a别放过，没a找o、e，i、u，并列标在后。",
        currentTab: 0,
        tabList: [ {
            name: "单韵母",
            index: 0
        }, {
            name: "复韵母",
            index: 1
        }, {
            name: "鼻韵母",
            index: 2
        }, {
            name: "整体认读",
            index: 3
        } ],
        pinyinList: t()
    },
    onLoad: function(t) {
        this.loadCustomFont(), /* __DECOMP_FIX__: pinyin 字体已由 app.wxss @font-face 全局加载 */ void 0;
    },
    loadCustomFont: function() {
        /* __DECOMP_FIX__: pinyin 字体已由 app.wxss @font-face 全局加载 */ void 0;
    },
    switchTab: function(t) {
        const n = t.currentTarget.dataset.index;
        this.setData({
            currentTab: n,
            active: "",
            playing: ""
        });
    },
    getCurrentTabData: function() {
        return this.data.pinyinList[this.data.currentTab] || {
            data: []
        };
    },
    mp3play: function(t) {
        const n = new Date().getTime();
        if (n - this.lastPlayTime <= 500) return;
        this.lastPlayTime = n;
        const {
            audioUrl: i,
            title: e
        } = t.currentTarget.dataset;
        this.setData({
            playing: e,
            active: e
        }), this.scheduleResetPlaying(), this.playAudio(i);
    },
    scheduleResetPlaying: function() {
        setTimeout(() => {
            this.setData({
                playing: ""
            });
        }, 800);
    },
    playAudio: function(t) {
        n.playPageAudio(this, wx, "pronunciation", t, {
            onError: this.handleAudioError.bind(this)
        });
    },
    handleAudioError: function(t) {
        console.log(t.errCode), console.log(t.errMsg), this.setData({
            playing: "",
            active: ""
        });
    },
    onReady: function() {},
    onShow: function() {
        n.showPageAudio(this);
    },
    onHide: function() {
        n.hidePageAudio(this);
    },
    onUnload: function() {
        n.disposePageAudio(this);
    },
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});