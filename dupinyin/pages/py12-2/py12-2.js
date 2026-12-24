try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin4/img4/12-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 520,
                    y: 64
                }, {
                    x: 680,
                    y: 128
                } ],
                param: {
                    text: "梅花开",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 520,
                    y: 128
                }, {
                    x: 680,
                    y: 190
                } ],
                param: {
                    text: "雪花飘",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 520,
                    y: 190
                }, {
                    x: 680,
                    y: 270
                } ],
                param: {
                    text: "夜色美",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 330
                }, {
                    x: 270,
                    y: 410
                } ],
                param: {
                    text: "开",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 270,
                    y: 330
                }, {
                    x: 320,
                    y: 410
                } ],
                param: {
                    text: "雪",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 330
                }, {
                    x: 370,
                    y: 410
                } ],
                param: {
                    text: "夜",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 370,
                    y: 330
                }, {
                    x: 425,
                    y: 410
                } ],
                param: {
                    text: "色",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 425,
                    y: 330
                }, {
                    x: 485,
                    y: 410
                } ],
                param: {
                    text: "美",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/zi05.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 515
                }, {
                    x: 490,
                    y: 610
                } ],
                param: {
                    text: "月儿弯弯",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 610
                }, {
                    x: 490,
                    y: 680
                } ],
                param: {
                    text: "月儿弯弯挂蓝天，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 680
                }, {
                    x: 490,
                    y: 730
                } ],
                param: {
                    text: "小溪弯弯出青山。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 730
                }, {
                    x: 490,
                    y: 790
                } ],
                param: {
                    text: "小河弯弯流入海，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 790
                }, {
                    x: 490,
                    y: 850
                } ],
                param: {
                    text: "山路弯弯到校园。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/er05.mp3"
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