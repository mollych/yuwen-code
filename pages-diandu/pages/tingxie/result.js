try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
getApp();

Page({
    data: {
        resultData: null
    },
    onLoad: function(t) {
        if (this.audioCtx = wx.createInnerAudioContext(), t.data) try {
            const e = JSON.parse(decodeURIComponent(t.data));
            this.setData({
                resultData: e
            });
        } catch (t) {
            t = t;
            console.error("解析答题结果数据失败:", t), wx.showToast({
                title: "数据加载失败",
                icon: "none"
            });
        } else wx.showToast({
            title: "未找到答题数据",
            icon: "none"
        });
    },
    onUnload: function() {
        this.audioCtx && this.audioCtx.destroy();
    },
    playWrongAudio: function(t) {
        const e = t.currentTarget.dataset.src;
        e && this.audioCtx && (this.audioCtx.src = e, this.audioCtx.play());
    },
    startNewPractice: function() {
        const t = this.data.resultData && this.data.resultData.practiceType;
        t ? wx.navigateTo({
            url: `/pages-diandu/pages/tingxie/tingxie?o=${t}`
        }) : wx.switchTab({
            url: "/pages/index/index"
        });
    },
    onShareAppMessage: function() {
        const t = this.data.resultData;
        return t ? {
            title: `我在${t.practiceTitle}中答对了${t.correctCount}/${t.totalCount}题，正确率${t.correctRate}%！快来挑战吧！`,
            path: `/pages-diandu/pages/tingxie/result?data=${encodeURIComponent(JSON.stringify(t))}`
        } : {
            title: "拼音练习",
            path: "/pages/index/index"
        };
    },
    onShareTimeline: function() {
        const t = this.data.resultData;
        return t ? {
            title: `我在${t.practiceTitle}中答对了${t.correctCount}/${t.totalCount}题，正确率${t.correctRate}%！`,
            query: `data=${encodeURIComponent(JSON.stringify(t))}`
        } : {
            title: "拼音练习",
            query: ""
        };
    }
});