try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../../48E46C8420666E4F2E8204833B150A77.js"), {
    resolveAudio: e
} = require("../../../328596B520666E4F54E3FEB2E8CBF977.js"), n = require("../../476EEE9220666E4F21088695A43CF977.js"), {
    groups: i
} = require("../../../ED6129C720666E4F8B0741C07ADBF977.js"), {
    getBasic: s
} = require("../../../328596B520666E4F54E3FEB2E8CBF977.js"), a = [ ...i.shengmu, ...i.yunmu, ...i.zhengti ].map(t => s(t).pinyin);

getApp();

console.log("https://www.wenyuanjia.com/static/wechat/pinyinHanzi/pindu//x.mp3"), 
Page({
    data: {
        courseNum: 0,
        course: {},
        curItem: {},
        curItemIndex: 0,
        curNext: 1,
        url: "",
        curToneIndex: 0,
        curTonePlay: -1,
        curToneType: 0,
        curTone: {},
        questionPinyin: [],
        curQuestinoPinyinIndex: 0,
        questionList: [],
        curWord: {},
        curItemType: "1"
    },
    onLoad: function(t) {
        t.courseNum && this.setData({
            courseNum: t.courseNum,
            url: ""
        }), this.setData({
            course: n.courseList[this.data.courseNum]
        }), this.checkCurrentToneType(), this.initQuestionPinyin(), this.playPinyin();
    },
    initQuestionPinyin: function() {
        const t = [];
        t[0] = {
            py: this.data.curItem.py,
            url: this.data.curItem.src
        };
        for (let e = 0; e < this.data.course.items.length; e++) {
            const n = this.data.course.items[e];
            this.data.curItem.py !== n.py && t.push({
                py: n.py,
                url: n.src
            });
        }
        this.setData({
            questionPinyin: t
        }), this.initQuestionList();
    },
    initQuestionList: function() {
        const t = [], e = this.data.questionPinyin[this.data.curQuestinoPinyinIndex];
        let n = 0;
        for (let i = 0; i < a.length; i++) {
            const s = a[i];
            s === e.py && (n = t.length), t.push({
                word: s
            });
        }
        const i = t.length;
        let s = Math.max(0, n - 1), u = s + 2;
        u >= i && (u = i - 1, s = Math.max(0, u - 2));
        const o = [];
        for (let e = s; e <= u; e++) {
            const n = t[e];
            n.flag = 2, n.active = 0, o.push(n);
        }
        const c = {
            word: e.py,
            flag: 1,
            active: 0
        };
        o.push(c), this.setData({
            curWord: c
        }), this.shuffleArray(o), this.shuffleArray(o), this.setData({
            questionList: o
        });
    },
    shuffleArray: function(t) {
        return t.sort(() => Math.random() - .5);
    },
    startPindu: function() {
        const t = 0 === this.data.curToneType ? 0 : 1;
        this.setData({
            curTonePlay: t
        }), this.pinduPlay();
    },
    pinduPlay: function() {
        const n = this;
        let i = "";
        const s = this.data.curTone, a = this.data.curTonePlay;
        switch (console.log(s, a), a) {
          case 0:
          case 4:
            i = s.src + ".mp3";
            break;

          case 1:
            i = s.ys + ".mp3";
            break;

          case 2:
            i = s.es + ".mp3";
            break;

          case 3:
            i = s.ss + ".mp3";
        }
        i.length > 4 && t.playPageAudio(this, wx, "tone", e(i, "pages-diandu"), {
            onEnded: () => {
                if (n.data.curToneType > 0) {
                    let t = a < n.data.curToneType ? a + 1 : a === n.data.curToneType ? 4 : -1;
                    n.setData({
                        curTonePlay: t
                    }), t > 0 && n.pinduPlay();
                } else n.setData({
                    curTonePlay: -1
                });
            },
            onError: () => this.setData({
                curTonePlay: -1
            })
        });
    },
    playPinyin: function() {
        t.playPageAudio(this, wx, "main", e(this.data.curItem.src, "pages-diandu"));
    },
    checkCurrentToneType: function() {
        const t = this.data.course.items[this.data.curItemIndex], e = t.tone[this.data.curToneIndex];
        let n = 0;
        n = 0 === e.y.length ? 0 : 0 === e.e.length ? 1 : 0 === e.s.length ? 2 : 3, 
        this.setData({
            curToneType: n,
            curTone: e,
            curItem: t,
            curTonePlay: -1
        }), this.checkZhengti();
    },
    setCurTone: function(t) {
        const e = t.currentTarget.dataset.index;
        this.setData({
            curToneIndex: e
        }), this.checkCurrentToneType(), this.startPindu();
    },
    setItemIndex: function(t) {
        this.cleanupAudio();
        const e = t.currentTarget.dataset.index;
        this.setData({
            curItemIndex: e,
            curToneIndex: 0,
            curTonePlay: -1,
            curNext: 1
        }), this.checkCurrentToneType(), this.checkZhengti(), this.playPinyin();
    },
    checkZhengti: function() {
        const t = this.data.course.items[this.data.curItemIndex].py, e = [ "zhi", "chi", "shi", "ri", "zi", "ci", "si", "yi", "wu", "yu", "ye", "yue", "yuan", "yin", "yun", "ying" ].indexOf(t) >= 0 ? "2" : "1";
        this.setData({
            curItemType: e
        });
    },
    setNext: function(t) {
        this.cleanupAudio();
        const e = t.currentTarget.dataset.num;
        this.setData({
            curNext: e
        }), 4 === e && (this.initQuestionPinyin(), this.playQuestionVoice());
    },
    playQuestionVoice: function() {
        const n = this.data.questionPinyin[this.data.curQuestinoPinyinIndex].url;
        t.playPageAudio(this, wx, "question", e(n, "pages-diandu"));
    },
    check: function(e) {
        const n = this, i = e.currentTarget.dataset.index;
        let s = 0;
        const a = this.data.questionList;
        a.forEach((t, e) => {
            e === i ? (a[e].active = t.flag, s = t.flag) : a[e].active = 0;
        }), this.setData({
            questionList: a
        }), t.playPageAudio(this, wx, "question", 1 === s ? "/pages-diandu/mp3/success.mp3" : "/pages-diandu/mp3/fail.mp3", {
            onEnded: () => {
                if (1 === s) {
                    const t = n.data.curQuestinoPinyinIndex < n.data.questionPinyin.length - 1 ? n.data.curQuestinoPinyinIndex + 1 : 0;
                    n.setData({
                        curQuestinoPinyinIndex: t
                    }), n.initQuestionList(), n.playQuestionVoice();
                }
            }
        });
    },
    cleanupAudio: function() {
        t.stopPageAudio(this), this.setData({
            curTonePlay: -1
        });
    },
    onReady: function() {},
    onShow: function() {
        t.showPageAudio(this);
    },
    onHide: function() {
        t.hidePageAudio(this), this.cleanupAudio();
    },
    onUnload: function() {
        t.disposePageAudio(this), this.cleanupAudio();
    },
    onPullDownRefresh: function() {
        wx.stopPullDownRefresh();
    },
    onReachBottom: function() {},
    onShareAppMessage: function() {
        return {
            title: `拼音打卡：第${parseInt(this.data.courseNum) + 1}天`,
            path: `/pages-diandu/pages/course/detail?courseNum=${this.data.courseNum}`,
            imageUrl: ""
        };
    },
    onShareTimeline: function() {
        return {
            title: `拼音打卡：第${parseInt(this.data.courseNum) + 1}天`,
            query: `courseNum=${this.data.courseNum}`,
            imageUrl: ""
        };
    }
});