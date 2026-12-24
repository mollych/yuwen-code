try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const {
    getTextbooks: t
} = require("../../FC288CF520666E4F9A4EE4F222910A77.js"), e = getApp();

Page({
    data: {
        textbookList: [],
        grades: [ "一年级上册", "一年级下册", "二年级上册", "二年级下册", "三年级上册", "三年级下册" ],
        grade_index: 0
    },
    onLoad: function() {
        this.loadTextbookList();
    },
    loadTextbookList: function() {
        this.setData({
            textbookList: t(this.data.grade_index)
        });
    },
    submit: function(t) {
        const e = Number(t.currentTarget.dataset.id), a = this.data.textbookList.find(t => t.id === e), o = getCurrentPages(), i = o[o.length - 2];
        a && i && (i.setData({
            textareaContent: a.word
        }), i.bindSubmitBtn(), wx.navigateBack());
    },
    onGradeSelect: function(t) {
        const e = t.currentTarget.dataset.index;
        this.setData({
            grade_index: e
        }), this.loadTextbookList();
    },
    onShareAppMessage: () => ({
        title: "和宝宝一起学识字",
        path: `/pages-hanzi-tools/pages/bihua/textbook?ft=${e.globalData.token}`
    }),
    onShareTimeline: () => ({
        title: "和宝宝一起学识字",
        query: `ft=${e.globalData.token}`,
        imageUrl: ""
    })
});