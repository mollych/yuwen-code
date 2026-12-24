try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: t["/dupinyin2/img2/yd2-1.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 20,
                    y: 960
                }, {
                    x: 190,
                    y: 1040
                } ],
                param: {
                    text: "dǎ-dà 打-大",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/da3-da4.mp3"
                }
            }, {
                coords: [ {
                    x: 190,
                    y: 960
                }, {
                    x: 380,
                    y: 1040
                } ],
                param: {
                    text: "mō-mǒ 摸-抹",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/mo1-mo3.mp3"
                }
            }, {
                coords: [ {
                    x: 380,
                    y: 960
                }, {
                    x: 550,
                    y: 1040
                } ],
                param: {
                    text: "bí-bǐ 鼻-比",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/bi2-bi3.mp3"
                }
            }, {
                coords: [ {
                    x: 550,
                    y: 960
                }, {
                    x: 700,
                    y: 1040
                } ],
                param: {
                    text: "pǔ-pù 普-瀑",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/pu3-pu4.mp3"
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