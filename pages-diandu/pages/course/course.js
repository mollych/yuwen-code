try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../476EEE9220666E4F21088695A43CF977.js");

getApp();

Page({
    data: {
        list: []
    },
    onLoad: function(e) {
        this.setData({
            list: n.courseList || []
        });
    },
    toDetail: function(n) {
        const e = n.currentTarget.dataset.coursenum;
        null != e ? wx.navigateTo({
            url: `/pages-diandu/pages/course/detail?courseNum=${e}`
        }) : wx.showToast({
            title: "课程信息错误",
            icon: "none"
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {
        wx.stopPullDownRefresh();
    },
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return {
            title: "13天学会拼音",
            path: "/pages-diandu/pages/course/course",
            imageUrl: ""
        };
    },
    onShareTimeline: function() {
        return {
            title: "13天学会拼音",
            query: "",
            imageUrl: ""
        };
    }
});