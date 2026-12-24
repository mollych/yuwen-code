try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin2/img2/6-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 520,
                    y: 70
                }, {
                    x: 690,
                    y: 140
                } ],
                param: {
                    text: "打鼓",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 520,
                    y: 140
                }, {
                    x: 690,
                    y: 205
                } ],
                param: {
                    text: "下棋",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 520,
                    y: 205
                }, {
                    x: 690,
                    y: 280
                } ],
                param: {
                    text: "搭积木",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 350
                }, {
                    x: 320,
                    y: 420
                } ],
                param: {
                    text: "打",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 350
                }, {
                    x: 370,
                    y: 420
                } ],
                param: {
                    text: "棋",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 370,
                    y: 350
                }, {
                    x: 420,
                    y: 420
                } ],
                param: {
                    text: "积",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 420,
                    y: 350
                }, {
                    x: 490,
                    y: 420
                } ],
                param: {
                    text: "木",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 550
                }, {
                    x: 550,
                    y: 635
                } ],
                param: {
                    text: "在一起",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 635
                }, {
                    x: 550,
                    y: 695
                } ],
                param: {
                    text: "小黄鸡，小黑鸡，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 695
                }, {
                    x: 550,
                    y: 752
                } ],
                param: {
                    text: "欢欢喜喜在一起。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 752
                }, {
                    x: 550,
                    y: 810
                } ],
                param: {
                    text: "刨刨土，捉捉虫，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 810
                }, {
                    x: 550,
                    y: 880
                } ],
                param: {
                    text: "青草地上做游戏。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/06/er05.mp3"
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
    changeMode: function(n) {
        this.setData({
            mode: n.detail.value
        });
    },
    radioChange: function(n) {
        this.setData({
            imgSrc: n.detail.value
        });
    },
    inside: function(n) {
        var t = n.detail.param;
        null != t && t.text && (this.currentAudio && this.currentAudio.stop(), this.currentAudio = wx.createInnerAudioContext(), 
        this.currentAudio.autoplay = !0, this.currentAudio.src = t.mp3url, this.currentAudio.onPlay(function() {
            return console.log("开始播放");
        }), this.currentAudio.onError(function(n) {
            return console.log(n.errMsg, n.errCode);
        }));
    },
    goto_pages: function(n) {
        var t = n.target.dataset.url;
        wx.reLaunch({
            url: t
        });
    },
    onShareAppMessage: function() {},
    outside: function() {
        wx.hideToast();
    }
});