try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const {
    getCards: t
} = require("../../FC288CF520666E4F9A4EE4F222910A77.js"), s = require("../../../48E46C8420666E4F2E8204833B150A77.js"), i = getApp();

Page({
    data: {
        popImgSrc: "",
        curDuyin: "",
        showPopup: !1,
        list1: t("list1"),
        list2: t("list2"),
        list3: t("list3"),
        list4: t("list4"),
        list5: t("list5"),
        list6: t("list6"),
        list7: t("list7"),
        list8: t("list8"),
        list9: t("list9"),
        list10: t("list10"),
        list11: t("list11"),
        allList: []
    },
    onLoad() {
        this.setData({
            allList: [ ...this.data.list1, ...this.data.list2, ...this.data.list3, ...this.data.list4, ...this.data.list5, ...this.data.list6, ...this.data.list7, ...this.data.list8, ...this.data.list9, ...this.data.list10, ...this.data.list11 ]
        });
    },
    onShow() {
        this.cancelPopupClose(), s.showPageAudio(this), this.setData({
            showPopup: !1
        });
    },
    onHide() {
        this.cancelPopupClose(), s.hidePageAudio(this), this.setData({
            showPopup: !1
        });
    },
    onUnload() {
        this.cancelPopupClose(), s.disposePageAudio(this);
    },
    onShareAppMessage: t => ({
        title: "和宝宝一起学识字",
        path: "/pages-hanzi-tools/pages/renzi/renzi?ft=" + i.globalData.token
    }),
    onShareTimeline: () => ({
        title: "和宝宝一起学识字",
        query: "ft=" + i.globalData.token,
        imageUrl: ""
    }),
    clickImg(t) {
        this.cancelPopupClose(), console.log(t);
        const {
            src: s,
            duyin: i,
            id: a
        } = t.currentTarget.dataset;
        this.setData({
            curDuyin: i,
            popImgSrc: s,
            showPopup: !0
        }, () => this.read()), wx.setStorageSync("wordId", a);
    },
    read() {
        if (this.cancelPopupClose(), !this.data.showPopup) return;
        const t = this._popupCloseVersion;
        s.playPageAudio(this, wx, "character", this.data.curDuyin, {
            useWebAudioImplement: !1,
            onEnded: () => {
                this._popupCloseTimer = setTimeout(() => {
                    t === this._popupCloseVersion && this.closePop();
                }, 500);
            },
            onError: () => wx.showToast({
                title: "读音播放失败，请重试",
                icon: "none"
            })
        });
    },
    write() {
        this.closePop();
        var t = wx.getStorageSync("wordId");
        console.log(t);
        var s = "";
        for (let i of [ this.data.list1, this.data.list2, this.data.list3, this.data.list4, this.data.list5, this.data.list6, this.data.list7, this.data.list8, this.data.list9, this.data.list10, this.data.list11 ]) {
            let a = i.find(s => s.id === t);
            if (a) {
                s = a.word;
                break;
            }
        }
        wx.navigateTo({
            url: "/pages-hanzi-tools/pages/bihua/bihua?word=" + s
        });
    },
    cancelPopupClose() {
        this._popupCloseVersion = (this._popupCloseVersion || 0) + 1, this._popupCloseTimer && clearTimeout(this._popupCloseTimer), 
        this._popupCloseTimer = null;
    },
    closePop() {
        this.cancelPopupClose(), s.stopPageAudio(this, "character"), this.setData({
            showPopup: !1
        });
    }
});