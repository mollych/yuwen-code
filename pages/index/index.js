var MyNavigate = require("../../FDDC15A220666E4F9BBA7DA5AD650A77.js").MyNavigate;

Page({
    data: {
        products: [],
        isAuto: false,
        subjects: [
            {
                id: "chinese",
                title: "语文",
                current: true
            },
            {
                id: "math",
                title: "数学",
                type: "app",
                appId: "wxc6110ab55291081a",
                path: "pages/index/index"
            },
            {
                id: "english",
                title: "英语",
                type: "app",
                appId: "wx275eba8a98290302",
                path: "pages/index/index"
            }
        ]
    },

    onLoad: function () {
        var app = getApp();
        this.setData({ isAuto: app.globalData.isAuto });
        console.log(app.globalData.systemInfo.statusBarHeight);
    },

    onReady: function () {},

    onShow: function () {
        // 首页童趣暖色配色（与 index.json 一致），覆盖其它页面可能残留的导航条颜色
        wx.setNavigationBarColor({
            frontColor: "#ffffff",
            backgroundColor: "#F5A623"
        });
        this.setData({ isAuto: getApp().globalData.isAuto });
    },

    // 点击顶部学科入口：仅外部小程序跳转（语文为当前小程序）
    openSubject: function (e) {
        var subject = this.data.subjects[e.currentTarget.dataset.index];
        if (subject && subject.type === "app") {
            MyNavigate(subject);
        }
    },

    showTips: function () {
        wx.showToast({
            title: "功能开发中",
            icon: "error"
        });
    },

    onShareAppMessage: function () {
        return {
            title: "和宝宝一起学拼音",
            path: "/pages/index/index?ft=" + getApp().globalData.token
        };
    },

    onShareTimeline: function () {
        return {
            title: "和宝宝一起学拼音",
            query: "ft=" + getApp().globalData.token,
            imageUrl: ""
        };
    }
});
