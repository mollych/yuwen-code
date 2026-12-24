try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin1/img1/2-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 110,
                    y: 165
                }, {
                    x: 227,
                    y: 240
                } ],
                param: {
                    text: "ī",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/i1.mp3"
                }
            }, {
                coords: [ {
                    x: 240,
                    y: 165
                }, {
                    x: 357,
                    y: 240
                } ],
                param: {
                    text: "í",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/i2.mp3"
                }
            }, {
                coords: [ {
                    x: 369,
                    y: 165
                }, {
                    x: 486,
                    y: 240
                } ],
                param: {
                    text: "ǐ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/i3.mp3"
                }
            }, {
                coords: [ {
                    x: 502,
                    y: 165
                }, {
                    x: 619,
                    y: 240
                } ],
                param: {
                    text: "ì",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/i4.mp3"
                }
            }, {
                coords: [ {
                    x: 110,
                    y: 261
                }, {
                    x: 227,
                    y: 336
                } ],
                param: {
                    text: "ū",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/u1.mp3"
                }
            }, {
                coords: [ {
                    x: 240,
                    y: 261
                }, {
                    x: 357,
                    y: 336
                } ],
                param: {
                    text: "ú",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/u2.mp3"
                }
            }, {
                coords: [ {
                    x: 369,
                    y: 261
                }, {
                    x: 486,
                    y: 336
                } ],
                param: {
                    text: "ǔ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/u3.mp3"
                }
            }, {
                coords: [ {
                    x: 502,
                    y: 261
                }, {
                    x: 619,
                    y: 336
                } ],
                param: {
                    text: "ù",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/u4.mp3"
                }
            }, {
                coords: [ {
                    x: 110,
                    y: 361
                }, {
                    x: 227,
                    y: 436
                } ],
                param: {
                    text: "ǖ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/v1.mp3"
                }
            }, {
                coords: [ {
                    x: 241,
                    y: 361
                }, {
                    x: 358,
                    y: 435
                } ],
                param: {
                    text: "ǘ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/v2.mp3"
                }
            }, {
                coords: [ {
                    x: 369,
                    y: 361
                }, {
                    x: 486,
                    y: 436
                } ],
                param: {
                    text: "ǚ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/v3.mp3"
                }
            }, {
                coords: [ {
                    x: 502,
                    y: 361
                }, {
                    x: 619,
                    y: 436
                } ],
                param: {
                    text: "ǜ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/v4.mp3"
                }
            }, {
                coords: [ {
                    x: 39,
                    y: 975
                }, {
                    x: 176,
                    y: 1053
                } ],
                param: {
                    text: "i",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/i.mp3"
                }
            }, {
                coords: [ {
                    x: 279,
                    y: 973
                }, {
                    x: 416,
                    y: 1051
                } ],
                param: {
                    text: "u",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/u.mp3"
                }
            }, {
                coords: [ {
                    x: 512,
                    y: 974
                }, {
                    x: 649,
                    y: 1052
                } ],
                param: {
                    text: "v",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ü.mp3"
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