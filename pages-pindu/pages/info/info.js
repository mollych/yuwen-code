try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const {
    resolveAudio
} = require("../../../328596B520666E4F54E3FEB2E8CBF977.js"), audio = require("../../../48E46C8420666E4F2E8204833B150A77.js"), initials = require("../../5851083720666E4F3E37603002A20A77.js"), {
    pdList
} = require("../../5995A2C320666E4F3FF3CAC4E1C20A77.js");

Page({
    data: {
        curSmIndex: 0,
        typeList: [ "双拼", "三拼", "全部" ],
        curType: 0,
        smList: [],
        pyList: [],
        curPyIndex: 0,
        curYinjieIndex: -1,
        curYinjie: {},
        rightHeight: 0
    },

    onLoad: function () {
        this.getStorageData();
        this.initSmList();
        this.getData();
        this.startPlay();
    },

    initSmList: function () {
        this.setData({
            smList: initials.map(function (e) {
                return e.e;
            })
        });
    },

    setStorageData: function () {
        wx.setStorageSync("pinDuCurType", this.data.curType);
        wx.setStorageSync("pinDuCurSmIndex", this.data.curSmIndex);
        wx.setStorageSync("pinDuCurPyIndex", this.data.curPyIndex);
    },

    getStorageData: function () {
        const type = parseInt(wx.getStorageSync("pinDuCurType") || 0);
        const smIndex = parseInt(wx.getStorageSync("pinDuCurSmIndex") || 0);
        const pyIndex = parseInt(wx.getStorageSync("pinDuCurPyIndex") || 0);
        this.setData({
            curPyIndex: pyIndex,
            curType: type,
            curSmIndex: smIndex
        });
    },

    toPinyin: function (e) {
        this.switchToPinyin(e.currentTarget.dataset.index);
    },

    before: function () {
        this.switchToPinyin(Math.max(0, this.data.curPyIndex - 1));
    },

    next: function () {
        this.switchToPinyin((this.data.curPyIndex + 1) % this.data.pyList.length);
    },

    switchToPinyin: function (index) {
        this.setData({
            curPyIndex: index,
            curYinjieIndex: -1,
            curYinjie: this.data.pyList[index]
        });
        this.startPlay();
    },

    startPlay: function () {
        console.log('startPlay-----')
        this.playVoice(0);
    },

    playVoice: function (index) {
        console.log('playVoice----', index, this)
        this.setStorageData();
        this.setData({
            curYinjieIndex: index
        });
        audio.playPageAudio(this, wx, "spelling", this.getAudioPath(index, this.data.curYinjie), {
            onEnded: () => this.handlePlayEnded(index),
            onError: () => this.stopAudio()
        });
    },

    getAudioPath: function (index, yinjie) {
        console.log('getAudioPath----', index, yinjie)
        if (0 === index) return resolveAudio(this.data.smList[this.data.curSmIndex]);
        if (1 === index) return resolveAudio(yinjie.es);
        if (2 === index) return resolveAudio(yinjie.ss);
        if (3 === index) return resolveAudio(yinjie.ps);
        return "";
    },

    handlePlayEnded: function (index) {
        if (3 === index) {
            this.setData({
                curYinjieIndex: -1
            });
            return;
        }
        if (1 === index && !this.data.curYinjie.s) {
            this.playVoice(3);
            return;
        }
        this.playVoice(index + 1);
    },

    getData: function () {
        this.stopAudio();
        const {
            curType,
            curSmIndex,
            curPyIndex
        } = this.data;
        const item = pdList[curSmIndex] || {
            e: [],
            s: []
        };
        const pyList = 0 === curType ? item.e : 1 === curType ? item.s : 2 === curType ? item.e.concat(item.s) : [];
        this.setData({
            pyList: pyList,
            curYinjie: pyList[curPyIndex]
        });
        this.cleanActive();
    },

    cleanActive: function () {
        const pyList = this.data.pyList;
        pyList.forEach(function (e) {
            e.active = 2;
        });
        this.setData({
            pyList: pyList
        });
    },

    setActive: function (e) {},

    pinyinChange: function (e) {
        this.setData({
            curSmIndex: e.detail.value,
            curPyIndex: 0
        });
        this.setStorageData();
        this.getData();
    },

    typeChange: function (e) {
        this.setData({
            curType: e.detail.value,
            curPyIndex: 0
        });
        this.setStorageData();
        this.getData();
    },

    switchToAll: function () {
        this.switchToType(2);
    },

    switchToShuangpin: function () {
        this.switchToType(0);
    },

    switchToSanpin: function () {
        this.switchToType(1);
    },

    switchToType: function (type) {
        this.setData({
            curType: type,
            curPyIndex: 0
        });
        this.setStorageData();
        this.getData();
        const request = this._playRequest;
        this._playTimer = setTimeout(() => {
            request === this._playRequest && this.startPlay();
        }, 100);
    },

    onReady: function () {
        wx.createSelectorQuery().select(".right").boundingClientRect((rect) => {
            this.setData({
                rightHeight: rect.height,
                curPyIndex: this.data.curPyIndex
            });
        }).exec();
    },

    onShow: function () {
        audio.showPageAudio(this);
    },

    onHide: function () {
        audio.hidePageAudio(this);
        this.stopAudio();
    },

    onUnload: function () {
        audio.disposePageAudio(this);
        this.stopAudio();
    },

    stopAudio: function () {
        clearTimeout(this._playTimer);
        this._playRequest = (this._playRequest || 0) + 1;
        audio.stopPageAudio(this);
        this.setData({
            curYinjieIndex: -1
        });
    },

    onPullDownRefresh: function () {},

    onReachBottom: function () {},

    onShareAppMessage: function () {
        return {
            title: "读点读,发音练习"
        };
    },

    onShareTimeline: function () {
        return {
            title: "拼读点读,发音练习"
        };
    }
});
