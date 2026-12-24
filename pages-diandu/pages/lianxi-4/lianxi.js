try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = getApp(), e = require("../../76D1262020666E4F10B74E27544CF977.js"), {
    getReadingAudio: a
} = require("../../../328596B520666E4F54E3FEB2E8CBF977.js"), {
    decodeShareValue: i,
    readShareJSON: n,
    readPracticeResult: r
} = require("../../6D35E04320666E4F0B538844125CF977.js");

Page({
    data: {
        practiceType: "",
        practiceTitle: "",
        questions: [],
        currentQuestionIndex: 0,
        currentQuestion: null,
        currentOptions: [],
        totalCount: 0,
        correctCount: 0,
        answerRecords: [],
        practiceStartTime: null,
        isCompleted: !1,
        showResultModal: !1,
        practiceResult: null,
        isSharedResult: !1,
        bookIndex: 0,
        unitIndex: 0,
        fontIndex: 0,
        fontArray: [],
        currentFontArray: [],
        currentFont: null,
        currentPinYin: "",
        unitDataArray: [],
        otherFontArray: [],
        fontCount: 0
    },
    onLoad: function(t = {}) {
        const e = r(t.data);
        if (e) return void this.setData({
            practiceType: e.practiceType,
            practiceTitle: e.practiceTitle,
            practiceResult: e,
            isSharedResult: !0,
            isCompleted: !0,
            showResultModal: !0
        });
        const a = n(t.questions);
        if (t.type && Array.isArray(a) && a.length && a.every(t => t && "string" == typeof t.answer && Array.isArray(t.distractors))) this.initPracticeMode(t); else {
            const e = Number(t.bookIndex), a = Number(t.index);
            this.setData({
                bookIndex: Number.isInteger(e) && e >= 0 ? e : 0,
                unitIndex: Number.isInteger(a) && a >= 0 ? a : 0
            }), this.loadUnitData();
        }
    },
    initPracticeMode: function(t) {
        const e = n(t.questions);
        this.setData({
            practiceType: t.type,
            practiceTitle: i(t.title) || "练习",
            questions: e,
            totalCount: parseInt(t.totalCount) || e.length,
            correctCount: 0,
            answerRecords: [],
            currentQuestionIndex: 0,
            practiceStartTime: new Date(),
            isCompleted: !1,
            practiceResult: null,
            isSharedResult: !1,
            showResultModal: !1
        }), this.loadCurrentQuestion();
    },
    loadCurrentQuestion: function() {
        const t = this.data.questions[this.data.currentQuestionIndex];
        if (!t) return void this.completePractice();
        const e = [ t.answer, ...t.distractors ], a = this.shuffleArray(e).map(t => ({
            text: t,
            resultStatus: 0
        }));
        this.setData({
            currentQuestion: t,
            currentOptions: a,
            currentPinYin: t.question
        }), t.audio && this.playQuestionAudio(t.audio);
    },
    playQuestionAudio: function(t) {
        let e;
        if (t && t.currentTarget && t.currentTarget.dataset.audio ? e = t.currentTarget.dataset.audio : "string" == typeof t ? e = t : this.data.currentQuestion && this.data.currentQuestion.audio && (e = this.data.currentQuestion.audio), 
        e) {
            const t = wx.createInnerAudioContext();
            t.src = e, t.play(), t.onError(t => {
                console.log("音频播放失败:", t);
            });
        }
    },
    completePractice: function() {
        const t = this.data.practiceStartTime ? Math.round((new Date() - this.data.practiceStartTime) / 1e3) : 0, e = Math.round(this.data.correctCount / this.data.totalCount * 100), a = this.data.answerRecords.filter(t => !t.isCorrect), i = {
            practiceType: this.data.practiceType,
            practiceTitle: this.data.practiceTitle,
            totalCount: this.data.totalCount,
            correctCount: this.data.correctCount,
            correctRate: e,
            duration: t,
            completedTime: new Date().toLocaleString(),
            wrongQuestions: a,
            allRecords: this.data.answerRecords
        };
        this.setData({
            isCompleted: !0,
            showResultModal: !0,
            practiceResult: i
        }), this.savePracticeResult(i);
    },
    savePracticeResult: function(t) {
        const e = "practiceResults";
        let a = wx.getStorageSync(e) || [];
        a.unshift(t), a.length > 20 && (a = a.slice(0, 20)), wx.setStorageSync(e, a);
    },
    closeResultModal: function() {
        return this.data.isSharedResult || "function" != typeof getCurrentPages || getCurrentPages().length < 2 ? this.continuePractice() : (this.setData({
            showResultModal: !1
        }), void wx.navigateBack());
    },
    continuePractice: function() {
        this.data.isSharedResult ? wx.redirectTo({
            url: "/pages-diandu/pages/shengmu/shengmu"
        }) : this.data.practiceType && this.data.questions.length ? this.initPracticeMode({
            type: this.data.practiceType,
            title: encodeURIComponent(this.data.practiceTitle),
            questions: this.data.questions
        }) : (this.setData({
            showResultModal: !1,
            isCompleted: !1,
            practiceResult: null,
            fontIndex: 0
        }), this.loadUnitData());
    },
    practiceQuery() {
        return this.data.practiceType && this.data.questions.length ? `type=${encodeURIComponent(this.data.practiceType)}&title=${encodeURIComponent(this.data.practiceTitle)}&questions=${encodeURIComponent(JSON.stringify(this.data.questions))}` : `bookIndex=${this.data.bookIndex}&index=${this.data.unitIndex}`;
    },
    onShareAppMessage(e) {
        if (r(this.data.practiceResult)) {
            const t = this.data.practiceResult, e = {
                practiceType: t.practiceType,
                practiceTitle: t.practiceTitle,
                totalCount: t.totalCount,
                correctCount: t.correctCount,
                correctRate: t.correctRate,
                completedTime: t.completedTime
            };
            return {
                title: `我在${t.practiceTitle}中答对了${t.correctCount}/${t.totalCount}题，正确率${t.correctRate}%！`,
                path: `/pages-diandu/pages/lianxi-4/result?data=${encodeURIComponent(JSON.stringify(e))}`
            };
        }
        return this.data.practiceType ? {
            title: this.data.practiceTitle || "拼音练习",
            path: "/pages-diandu/pages/lianxi-4/lianxi?" + this.practiceQuery()
        } : {
            title: "和宝宝一起学识字",
            path: "/pages-renzi/pages/lianxi/lianxi?ft=" + t.globalData.token
        };
    },
    onShareTimeline() {
        if (r(this.data.practiceResult)) {
            const t = this.data.practiceResult, e = {
                practiceType: t.practiceType,
                practiceTitle: t.practiceTitle,
                totalCount: t.totalCount,
                correctCount: t.correctCount,
                correctRate: t.correctRate,
                completedTime: t.completedTime
            };
            return {
                title: `我在${t.practiceTitle}中答对了${t.correctCount}/${t.totalCount}题，正确率${t.correctRate}%！`,
                query: `data=${encodeURIComponent(JSON.stringify(e))}`,
                imageUrl: ""
            };
        }
        return this.data.practiceType ? {
            title: this.data.practiceTitle || "拼音练习",
            query: this.practiceQuery(),
            imageUrl: ""
        } : {
            title: "和宝宝一起学识字",
            query: this.practiceQuery(),
            imageUrl: ""
        };
    },
    loadUnitData: function() {
        const i = `PinYinShiZiData${this.data.bookIndex}`, r = wx.getStorageSync(i), s = n(r) || (t.globalData.pinyinShiziData || [])[this.data.bookIndex];
        if (Array.isArray(s) && s.length > 1 && s[this.data.unitIndex] && s.every(t => t && Array.isArray(t.content) && t.content.length)) return void this.setData({
            unitDataArray: s
        }, () => this.initializeUnit());
        const o = e.shengmu, c = o.values.slice(0, 10).map((t, e) => ({
            question: t,
            answer: t,
            audio: a(o.audioKeys[t]),
            distractors: [ 1, 2, 3 ].map(t => o.values[(e + t) % o.values.length])
        }));
        this.initPracticeMode({
            type: "shengmu",
            title: o.title,
            questions: c
        });
    },
    initializeUnit: function() {
        const t = this.data.unitDataArray[this.data.unitIndex];
        let e = this.data.unitIndex + 1;
        e >= this.data.unitDataArray.length && (e = this.data.unitIndex - 1), this.setData({
            otherFontArray: this.data.unitDataArray[e].content,
            fontArray: t.content,
            fontCount: t.content.length
        }, () => {
            this.initData();
        });
    },
    itemClick: function(t) {
        const e = t.currentTarget.dataset.index, a = wx.createInnerAudioContext();
        if (this.data.practiceType) {
            const t = this.data.currentOptions[e], i = t.text === this.data.currentQuestion.answer, n = {
                questionIndex: this.data.currentQuestionIndex,
                question: this.data.currentQuestion.answer,
                userAnswer: t.text,
                options: this.data.currentOptions.map(t => t.text),
                isCorrect: i,
                audioSrc: this.data.currentQuestion.audio || ""
            };
            if (i) {
                const t = Math.floor(4 * Math.random());
                a.src = "/static/mp3/right" + t + ".mp3", a.play(), this.setData({
                    [`currentOptions[${e}].resultStatus`]: 1,
                    correctCount: this.data.correctCount + 1
                }), setTimeout(() => {
                    this.nextQuestion();
                }, 1e3);
            } else {
                const t = Math.floor(4 * Math.random());
                a.src = "/static/mp3/wrong" + t + ".mp3", a.play(), this.setData({
                    [`currentOptions[${e}].resultStatus`]: 2
                }), this.data.answerRecords.some(t => t.questionIndex === n.questionIndex) || this.setData({
                    answerRecords: [ ...this.data.answerRecords, n ]
                });
            }
        } else if (this.data.currentFontArray[e].font === this.data.currentFont.font) {
            const t = Math.floor(4 * Math.random());
            a.src = "/static/mp3/right" + t + ".mp3", a.play();
            const i = [ ...this.data.unitDataArray ], n = i[this.data.unitIndex].content, r = n.findIndex(t => t.font === this.data.currentFont.font);
            -1 !== r && (n[r].practice = !0), this.setData({
                unitDataArray: i,
                "currentFont.practice": !0,
                [`currentFontArray[${e}].resultStatus`]: 1
            }), wx.setStorage({
                key: `PinYinShiZiData${this.data.bookIndex}`,
                data: JSON.stringify(i)
            }), this.data.fontIndex < this.data.fontCount - 1 ? setTimeout(() => {
                this.setData({
                    fontIndex: this.data.fontIndex + 1
                }), this.initData();
            }, 1e3) : setTimeout(() => {
                wx.navigateBack({
                    delta: 1
                });
            }, 1e3);
        } else {
            const t = Math.floor(4 * Math.random());
            a.src = "/static/mp3/wrong" + t + ".mp3", a.play(), this.setData({
                [`currentFontArray[${e}].resultStatus`]: 2
            });
        }
    },
    nextQuestion: function() {
        this.data.currentQuestionIndex < this.data.questions.length - 1 ? (this.setData({
            currentQuestionIndex: this.data.currentQuestionIndex + 1
        }), this.loadCurrentQuestion()) : this.completePractice();
    },
    initData: function() {
        this.resetFontStatus();
        const t = this.data.unitDataArray[this.data.unitIndex].content[this.data.fontIndex], e = t.pinyin.split(",");
        if (e.length > 0) {
            const [ a, i ] = e[0].split("@");
            this.setData({
                currentPinYin: a,
                currentFont: t
            }), this.playAudio(i);
        }
        this.generateOptions();
    },
    resetFontStatus: function() {},
    generateOptions: function() {
        let t = [ ...this.data.unitDataArray[this.data.unitIndex].content, ...this.data.otherFontArray ];
        const e = this.data.unitDataArray[this.data.unitIndex].content[this.data.fontIndex];
        t = t.filter(t => t.font !== e.font);
        const a = Math.floor(4 * Math.random());
        let i = [];
        for (let n = 0; n < 4; n++) if (n === a) i.push({
            ...e,
            resultStatus: 0
        }); else {
            const e = Math.floor(Math.random() * t.length);
            i.push({
                ...t[e],
                resultStatus: 0
            }), t.splice(e, 1);
        }
        this.setData({
            currentFontArray: i
        });
    },
    playAudio: function(t) {
        const e = wx.createInnerAudioContext();
        e.src = t, e.play();
    },
    shuffleArray: function(t) {
        const e = [ ...t ];
        for (let t = e.length - 1; t > 0; t--) {
            const a = Math.floor(Math.random() * (t + 1));
            [ e[t], e[a] ] = [ e[a], e[t] ];
        }
        return e;
    }
});