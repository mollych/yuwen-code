try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin1/img1/1-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 104,
                    y: 406
                }, {
                    x: 221,
                    y: 481
                } ],
                param: {
                    text: "ā",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a1.mp3"
                }
            }, {
                coords: [ {
                    x: 235,
                    y: 405
                }, {
                    x: 352,
                    y: 480
                } ],
                param: {
                    text: "á",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a2.mp3"
                }
            }, {
                coords: [ {
                    x: 363,
                    y: 406
                }, {
                    x: 480,
                    y: 481
                } ],
                param: {
                    text: "ǎ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a3.mp3"
                }
            }, {
                coords: [ {
                    x: 497,
                    y: 406
                }, {
                    x: 614,
                    y: 481
                } ],
                param: {
                    text: "à",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a4.mp3"
                }
            }, {
                coords: [ {
                    x: 104,
                    y: 502
                }, {
                    x: 221,
                    y: 577
                } ],
                param: {
                    text: "ō",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/o1.mp3"
                }
            }, {
                coords: [ {
                    x: 234,
                    y: 502
                }, {
                    x: 351,
                    y: 577
                } ],
                param: {
                    text: "ó",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/o2.mp3"
                }
            }, {
                coords: [ {
                    x: 363,
                    y: 501
                }, {
                    x: 480,
                    y: 576
                } ],
                param: {
                    text: "ǒ",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/o3.mp3"
                }
            }, {
                coords: [ {
                    x: 496,
                    y: 502
                }, {
                    x: 613,
                    y: 577
                } ],
                param: {
                    text: "ò",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/o4.mp3"
                }
            }, {
                coords: [ {
                    x: 104,
                    y: 602
                }, {
                    x: 221,
                    y: 677
                } ],
                param: {
                    text: "ē",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/e1.mp3"
                }
            }, {
                coords: [ {
                    x: 234,
                    y: 602
                }, {
                    x: 351,
                    y: 677
                } ],
                param: {
                    text: "é",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/e2.mp3"
                }
            }, {
                coords: [ {
                    x: 363,
                    y: 602
                }, {
                    x: 480,
                    y: 677
                } ],
                param: {
                    text: "ě",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/e3.mp3"
                }
            }, {
                coords: [ {
                    x: 496,
                    y: 602
                }, {
                    x: 613,
                    y: 677
                } ],
                param: {
                    text: "è",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/e4.mp3"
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
                    text: "a",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a.mp3"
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
                    text: "o",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/o.mp3"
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
                    text: "e",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/e.mp3"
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