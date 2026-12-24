try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: t["/dupinyin1/img1/3-1.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 80,
                    y: 80
                }, {
                    x: 200,
                    y: 260
                } ],
                param: {
                    text: "b",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/b.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 80
                }, {
                    x: 340,
                    y: 260
                } ],
                param: {
                    text: "p",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/p.mp3"
                }
            }, {
                coords: [ {
                    x: 360,
                    y: 80
                }, {
                    x: 500,
                    y: 260
                } ],
                param: {
                    text: "m",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/m.mp3"
                }
            }, {
                coords: [ {
                    x: 520,
                    y: 80
                }, {
                    x: 640,
                    y: 260
                } ],
                param: {
                    text: "f",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/f.mp3"
                }
            }, {
                coords: [ {
                    x: 109,
                    y: 680
                }, {
                    x: 590,
                    y: 820
                } ],
                param: {
                    text: "b-a→ba",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ba1.mp3"
                }
            }, {
                coords: [ {
                    x: 15,
                    y: 860
                }, {
                    x: 170,
                    y: 1060
                } ],
                param: {
                    text: "b-ā→bā 八：猪八戒",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ba1.mp3"
                }
            }, {
                coords: [ {
                    x: 190,
                    y: 860
                }, {
                    x: 350,
                    y: 1060
                } ],
                param: {
                    text: "b-á→bá 拔：拔萝卜",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ba2.mp3"
                }
            }, {
                coords: [ {
                    x: 370,
                    y: 860
                }, {
                    x: 520,
                    y: 1060
                } ],
                param: {
                    text: "b-ǎ→bǎ 靶：打靶",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ba3.mp3"
                }
            }, {
                coords: [ {
                    x: 540,
                    y: 860
                }, {
                    x: 700,
                    y: 1060
                } ],
                param: {
                    text: "b-à→bà 坝：大坝",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ba4.mp3"
                }
            } ]
        },
        mapNoHrefAreas: {
            circle: [],
            rect: [],
            poly: []
        },
        hrefAreaColor: "blue",
        noHrefAreaColor: "red"
    },
    currentAudio: null,
    onLoad: function() {},
    changeMode: function(t) {
        this.setData({
            mode: t.detail.value
        });
    },
    radioChange: function(t) {
        this.setData({
            imgSrc: t.detail.value
        });
    },
    inside: function(t) {
        var n = t.detail.param;
        null != n && n.text && (this.currentAudio && this.currentAudio.stop(), this.currentAudio = wx.createInnerAudioContext(), 
        this.currentAudio.autoplay = !0, this.currentAudio.src = n.mp3url, this.currentAudio.onPlay(function() {
            return console.log("开始播放");
        }), this.currentAudio.onError(function(t) {
            return console.log(t.errMsg, t.errCode);
        }));
    },
    goto_pages: function(t) {
        var n = t.target.dataset.url;
        wx.reLaunch({
            url: n
        });
    },
    onShareAppMessage: function() {},
    outside: function() {
        wx.hideToast();
    }
});