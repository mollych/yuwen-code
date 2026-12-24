try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const {
    getBasicList: t
} = require("../../../ED6129C720666E4F8B0741C07ADBF977.js");

Page({
    noop: function() {},
    data: {
        title: "整体认读练习",
        active: "",
        playing: "",
        pageDesc: "",
        autoPlay: !1,
        playMode: "all",
        currentIndex: 0,
        autoPlayTimer: null,
        currentRepeat: 0,
        maxRepeats: 3,
        repeatOptions: [ 1, 2, 3, 5, 10 ],
        showRepeatPicker: !1,
        currentAudioContext: null,
        yunmuList: t("zhengti")
    },
    onShareAppMessage: () => ({
        title: "整体认读",
        path: "/pages-diandu/pages/zhengtirendu/zhengtirendu"
    }),
    onLoad: function(t) {
        /* __DECOMP_FIX__: pinyin 字体已由 app.wxss @font-face 全局加载 */ void 0;
    },
    onHide: function() {
        this.stopAutoPlay(), this.setData({
            autoPlay: !1
        });
    },
    jiexi: function(t) {
        const {
            idx: e,
            mp3: a,
            word: i
        } = t.currentTarget.dataset, o = this.data.yunmuList[e].desc;
        console.log(e, a, i, o), this.setData({
            active: i,
            playing: i,
            pageDesc: o
        }), wx.navigateTo({
            url: "/pages-diandu/pages/jiexi/jiexi?idx=" + e + "&mp3=" + a + "&word=" + i + "&desc=" + o
        });
    },
    mp3play: function(t) {
        const e = new Date().getTime();
        if (e - this.lastSearchTime <= 500) return;
        this.lastSearchTime = e;
        const {
            idx: a,
            mp3: i,
            word: o
        } = t.currentTarget.dataset, n = this.data.yunmuList[a].desc;
        if (console.log(a, i, o, n), this.data.autoPlay) return this.setData({
            currentIndex: a,
            currentRepeat: 0,
            pageDesc: n
        }), void this.playCurrentAudio();
        this.data.currentAudioContext && (this.data.currentAudioContext.stop(), 
        this.data.currentAudioContext.destroy()), this.setData({
            active: o,
            playing: o,
            pageDesc: n,
            currentIndex: a
        }), setTimeout(() => {
            this.setData({
                playing: ""
            });
        }, 800);
        const s = wx.createInnerAudioContext({
            useWebAudioImplement: !0
        });
        s.autoplay = !0, s.src = i, this.setData({
            currentAudioContext: s
        }), s.onPlay(() => console.log("手动播放开始:", o)), s.onCanplay(() => console.log("onCanplay")), 
        s.onEnded(() => {
            this.data.currentAudioContext === s && this.data.currentAudioContext === s && (s.destroy(), 
            this.setData({
                currentAudioContext: null
            }));
        }), s.onError(t => {
            this.data.currentAudioContext === s && (console.log(t.errCode), console.log(t.errMsg), 
            this.data.currentAudioContext === s && (s.destroy(), this.setData({
                currentAudioContext: null
            })), this.setData({
                playing: "",
                active: ""
            }));
        });
    },
    startPractice: function() {
        const t = this.generateShengmuQuestions();
        wx.navigateTo({
            url: `/pages-diandu/pages/lianxi-4/lianxi?type=shengmu&title=${this.data.title}&totalCount=${t.length}&questions=${encodeURIComponent(JSON.stringify(t))}`
        });
    },
    generateShengmuQuestions: function() {
        const t = [], e = this.data.yunmuList;
        return this.shuffleArray([ ...e ]).slice(0, 10).forEach((a, i) => {
            const o = e.filter(t => t.word !== a.word).map(t => t.word).sort(() => Math.random() - .5).slice(0, 3);
            t.push({
                id: i + 1,
                question: a.word,
                answer: a.word,
                audio: a.mp3,
                distractors: o,
                explanation: a.desc
            });
        }), t;
    },
    shuffleArray: function(t) {
        const e = [ ...t ];
        for (let t = e.length - 1; t > 0; t--) {
            const a = Math.floor(Math.random() * (t + 1));
            [ e[t], e[a] ] = [ e[a], e[t] ];
        }
        return e;
    },
    toggleAutoPlay: function(t) {
        const e = t.detail.value;
        this.setData({
            autoPlay: e
        }), e ? this.startAutoPlay() : this.stopAutoPlay();
    },
    switchPlayMode: function() {
        const t = "all" === this.data.playMode ? "single" : "all";
        this.setData({
            playMode: t
        }), this.data.autoPlay && (this.data.currentAudioContext && (this.data.currentAudioContext.stop(), 
        this.data.currentAudioContext.destroy(), this.setData({
            currentAudioContext: null
        })), this.setData({
            currentRepeat: 0
        }), this.playCurrentAudio());
    },
    startAutoPlay: function() {
        this.data.autoPlayTimer && clearInterval(this.data.autoPlayTimer), this.setData({
            currentRepeat: 0
        }), this.playCurrentAudio();
    },
    stopAutoPlay: function() {
        this._audioRun = (this._audioRun || 0) + 1, this.data.autoPlayTimer && (clearInterval(this.data.autoPlayTimer), 
        this.setData({
            autoPlayTimer: null
        })), this.data.currentAudioContext && (this.data.currentAudioContext.stop(), 
        this.data.currentAudioContext.destroy(), this.setData({
            currentAudioContext: null
        })), this.setData({
            playing: "",
            active: ""
        });
    },
    playCurrentAudio: function() {
        const t = this._audioRun = (this._audioRun || 0) + 1, {
            currentIndex: e,
            yunmuList: a,
            currentRepeat: i,
            maxRepeats: o
        } = this.data, n = a[e];
        this.data.currentAudioContext && (this.data.currentAudioContext.stop(), 
        this.data.currentAudioContext.destroy()), this.setData({
            active: n.word,
            playing: n.word
        }), setTimeout(() => {
            this.setData({
                playing: ""
            });
        }, 800);
        const s = wx.createInnerAudioContext({
            useWebAudioImplement: !0
        });
        s.autoplay = !0, s.src = n.mp3, this.setData({
            currentAudioContext: s
        }), s.onPlay(() => console.log(`自动播放开始: ${n.word} (第${i + 1}遍)`)), s.onEnded(() => {
            if (this.data.currentAudioContext !== s) return;
            if (this.data.currentAudioContext === s && (s.destroy(), this.setData({
                currentAudioContext: null
            })), !this.data.autoPlay) return;
            const e = i + 1;
            e < o ? (this.setData({
                currentRepeat: e
            }), setTimeout(() => {
                this.data.autoPlay && t === this._audioRun && this.playCurrentAudio();
            }, 600)) : (this.setData({
                currentRepeat: 0
            }), setTimeout(() => {
                this.data.autoPlay && t === this._audioRun && ("single" === this.data.playMode ? this.playCurrentAudio() : this.playNextAudio());
            }, 2e3));
        }), s.onError(e => {
            this.data.currentAudioContext === s && (console.log(e.errCode), console.log(e.errMsg), 
            this.data.currentAudioContext === s && (s.destroy(), this.setData({
                currentAudioContext: null
            })), this.setData({
                playing: "",
                active: ""
            }), this.data.autoPlay && t === this._audioRun && setTimeout(() => {
                this.data.autoPlay && t === this._audioRun && this.playNextAudio();
            }, 1e3));
        });
    },
    playNextAudio: function() {
        let {
            currentIndex: t,
            yunmuList: e
        } = this.data;
        t++, t >= e.length && (t = 0), this.setData({
            currentIndex: t,
            currentRepeat: 0
        }), this.playCurrentAudio();
    },
    onUnload: function() {
        this.stopAutoPlay(), this.data.currentAudioContext && (this.data.currentAudioContext.stop(), 
        this.data.currentAudioContext.destroy(), this.setData({
            currentAudioContext: null
        }));
    },
    showRepeatSelector: function() {
        this.setData({
            showRepeatPicker: !0
        });
    },
    hideRepeatSelector: function() {
        this.setData({
            showRepeatPicker: !1
        });
    },
    selectRepeatCount: function(t) {
        const e = t.currentTarget.dataset.count;
        this.setData({
            maxRepeats: e,
            showRepeatPicker: !1
        }), this.data.autoPlay && (this.stopAutoPlay(), this.setData({
            currentRepeat: 0
        }), this.startAutoPlay());
    }
});