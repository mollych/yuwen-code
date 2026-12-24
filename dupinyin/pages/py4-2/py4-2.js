try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin2/img2/4-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 580,
                    y: 70
                }, {
                    x: 706,
                    y: 150
                } ],
                param: {
                    text: "大地",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 580,
                    y: 150
                }, {
                    x: 706,
                    y: 220
                } ],
                param: {
                    text: "马路",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 580,
                    y: 220
                }, {
                    x: 706,
                    y: 300
                } ],
                param: {
                    text: "泥土",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 230,
                    y: 380
                }, {
                    x: 295,
                    y: 475
                } ],
                param: {
                    text: "大",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 295,
                    y: 380
                }, {
                    x: 360,
                    y: 475
                } ],
                param: {
                    text: "马",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 360,
                    y: 380
                }, {
                    x: 420,
                    y: 475
                } ],
                param: {
                    text: "路",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 420,
                    y: 380
                }, {
                    x: 490,
                    y: 475
                } ],
                param: {
                    text: "土",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 632
                }, {
                    x: 500,
                    y: 730
                } ],
                param: {
                    text: "小白兔",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 730
                }, {
                    x: 500,
                    y: 805
                } ],
                param: {
                    text: "小白兔，穿皮袄，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 805
                }, {
                    x: 500,
                    y: 870
                } ],
                param: {
                    text: "耳朵长，尾巴小。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 870
                }, {
                    x: 500,
                    y: 940
                } ],
                param: {
                    text: "三瓣嘴，胡子翘，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 940
                }, {
                    x: 500,
                    y: 1006
                } ],
                param: {
                    text: "一动一动总在笑。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/04/er05.mp3"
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