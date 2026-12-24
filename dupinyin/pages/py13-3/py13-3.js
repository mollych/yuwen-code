try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: t["/dupinyin5/img5/13-3.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 220,
                    y: 130
                }, {
                    x: 560,
                    y: 200
                } ],
                param: {
                    text: "家",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 200
                }, {
                    x: 560,
                    y: 270
                } ],
                param: {
                    text: "蓝天是白云的家，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 270
                }, {
                    x: 560,
                    y: 325
                } ],
                param: {
                    text: "树林是小鸟的家，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 325
                }, {
                    x: 560,
                    y: 380
                } ],
                param: {
                    text: "小河是鱼儿的家，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 380
                }, {
                    x: 560,
                    y: 430
                } ],
                param: {
                    text: "泥土是种子的家。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 430
                }, {
                    x: 560,
                    y: 490
                } ],
                param: {
                    text: "我们是祖国的花朵，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 220,
                    y: 490
                }, {
                    x: 560,
                    y: 560
                } ],
                param: {
                    text: "祖国就是我们的家。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/13/er07.mp3"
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