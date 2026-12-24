try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = wx.createInnerAudioContext(), {
    getAnalysisData: e
} = require("../../../ED6129C720666E4F8B0741C07ADBF977.js"), i = "pinyinAnalysisCelebrated:";

let a = {};

Page({
    data: {
        value: "",
        text: "",
        pinyin: "",
        hanzi: "",
        img: "",
        yaoling: "",
        s1: "",
        s2: "",
        s3: "",
        s4: "",
        xie: "",
        playing: "",
        isPageVisible: !0,
        audioPlayState: null,
        stepsDone: [ !1, !1, !1, !1, !1 ],
        exploredCount: 0,
        hintActive: !0,
        guidePlaying: !1,
        celebrate: !1,
        celebrated: !1
    },
    onShareAppMessage(t) {
        const e = {
            title: "拼音发音天天练",
            path: "/pages/index/index",
            success(t) {
                "shareAppMessage:ok" == t.errMsg && console.log("转发成功");
            },
            fail(t) {
                "shareAppMessage:fail cancel" != t.errMsg && console.log(t.errMsg);
            }
        };
        if ("button" === t.from) {
            const {
                name: i
            } = t.target.dataset;
            console.log(i), e.path = "/pages/index/index";
        }
        return e;
    },
    onLoad(t) {
        const {
            word: s
        } = t;
        console.log(s), a = e(s), a ? (this.setData({
            s1: a.s1,
            s2: a.s2,
            s3: a.s3,
            s4: a.s4,
            value: a.value,
            pinyin: a.pinyin,
            text: a.text,
            hanzi: a.hanzi,
            img: a.img,
            xie: a.xie,
            yaoling: a.yaoling,
            stepsDone: [ !1, !1, !1, !1, !1 ],
            exploredCount: 0,
            hintActive: !0,
            guidePlaying: !1,
            celebrate: !1,
            celebrated: !0 === wx.getStorageSync(i + a.value)
        }), /* __DECOMP_FIX__: pinyin 字体已由 app.wxss @font-face 全局加载 */ void 0) : console.error(`没有找到 ${s} 的数据`);
    },
    onShow() {
        this.setData({
            isPageVisible: !0
        }), this.data.audioPlayState && this.resumeAudio();
    },
    onHide() {
        this.setData({
            isPageVisible: !1
        }), this.stopGuide(), this.pauseAudio();
    },
    onUnload() {
        this.stopGuide(), this.stopAudio();
    },
    pauseAudio() {
        t && !t.paused && (this.setData({
            audioPlayState: {
                src: t.src,
                currentTime: t.currentTime,
                playing: this.data.playing
            }
        }), t.pause(), this.setData({
            playing: ""
        }));
    },
    resumeAudio() {
        if (this.data.audioPlayState && this.data.isPageVisible) {
            const {
                src: e,
                currentTime: i,
                playing: a
            } = this.data.audioPlayState;
            t.src = e, t.seek(i), t.play(), this.setData({
                playing: a,
                audioPlayState: null
            });
        }
    },
    stopAudio() {
        t && (t.stop(), this.setData({
            playing: "",
            audioPlayState: null
        }));
    },
    d1() {
        this.playAudioWithEffect(a.d1, "main");
    },
    tone1() {
        this.playAudioWithEffect(a.d1, "tone1");
    },
    tone2() {
        this.playAudioWithEffect(a.d2, "tone2");
    },
    tone3() {
        this.playAudioWithEffect(a.d3, "tone3");
    },
    tone4() {
        this.playAudioWithEffect(a.d4, "tone4");
    },
    playAudio(e) {
        t.src = e, t.play();
    },
    playAudioWithEffect(e, i) {
        this.data.isPageVisible && (this.data.guidePlaying && this.stopGuide(), 
        this.setData({
            playing: i,
            hintActive: !1
        }), this.markExplored(i), this.checkCelebrate(), setTimeout(() => {
            this.setData({
                playing: ""
            });
        }, 800), t.src = e, t.play(), t.onPlay(() => {
            console.log("播放开始:", i);
        }), t.onError(t => {
            console.log("播放错误:", t), this.setData({
                playing: ""
            });
        }));
    },
    guideRead() {
        if (this.data.guidePlaying) return void this.stopGuide();
        this.stopAudio();
        const t = [ {
            src: a.d1,
            type: "main"
        }, {
            src: a.d1,
            type: "tone1"
        }, {
            src: a.d2,
            type: "tone2"
        }, {
            src: a.d3,
            type: "tone3"
        }, {
            src: a.d4,
            type: "tone4"
        } ];
        this.setData({
            guidePlaying: !0,
            hintActive: !1
        });
        let e = 0;
        const i = () => {
            if (!this.data.guidePlaying) return;
            if (e >= t.length) return this.setData({
                guidePlaying: !1,
                playing: ""
            }), void this.checkCelebrate();
            const a = t[e++];
            this.setData({
                playing: a.type
            }), this.markExplored(a.type);
            const s = wx.createInnerAudioContext();
            this.guideCtx = s, s.src = a.src, s.play();
            const n = () => {
                s.destroy(), this.guideCtx === s && (this.guideCtx = null), this.data.guidePlaying && setTimeout(i, 550);
            };
            s.onEnded(n), s.onError(n);
        };
        i();
    },
    stopGuide() {
        if (this.guideCtx) {
            try {
                this.guideCtx.stop(), this.guideCtx.destroy();
            } catch (t) {}
            this.guideCtx = null;
        }
        (this.data.guidePlaying || this.data.playing) && this.setData({
            guidePlaying: !1,
            playing: ""
        });
    },
    markExplored(t) {
        const e = {
            main: 0,
            tone1: 1,
            tone2: 2,
            tone3: 3,
            tone4: 4
        }[t];
        if (void 0 === e || this.data.stepsDone[e]) return;
        const i = this.data.stepsDone.slice();
        i[e] = !0;
        const a = i.filter(Boolean).length;
        this.setData({
            stepsDone: i,
            exploredCount: a
        });
    },
    checkCelebrate() {
        if (this.data.exploredCount >= 5 && !this.data.celebrated) {
            wx.setStorageSync(i + this.data.value, !0), this.setData({
                celebrated: !0,
                celebrate: !0
            });
            const t = wx.createInnerAudioContext();
            t.src = "/static/mp3/right0.mp3", t.play(), t.onEnded(() => t.destroy()), 
            t.onError(() => t.destroy()), setTimeout(() => {
                this.setData({
                    celebrate: !1
                });
            }, 2600);
        }
    }
});