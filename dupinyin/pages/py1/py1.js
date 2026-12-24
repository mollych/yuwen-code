try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: t["/dupinyin1/img1/1-1.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 120,
                    y: 80
                }, {
                    x: 260,
                    y: 260
                } ],
                param: {
                    text: "a",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 80
                }, {
                    x: 420,
                    y: 260
                } ],
                param: {
                    text: "o",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/o.mp3"
                }
            }, {
                coords: [ {
                    x: 450,
                    y: 80
                }, {
                    x: 580,
                    y: 260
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
        var e = t.detail.param;
        null != e && e.text && (this.currentAudio && this.currentAudio.stop(), this.currentAudio = wx.createInnerAudioContext(), 
        this.currentAudio.autoplay = !0, this.currentAudio.src = e.mp3url, this.currentAudio.onPlay(function() {
            return console.log("开始播放");
        }), this.currentAudio.onError(function(t) {
            return console.log(t.errMsg, t.errCode);
        }));
    },
    goto_pages: function(t) {
        var e = t.target.dataset.url;
        wx.reLaunch({
            url: e
        });
    },
    onShareAppMessage: function() {},
    outside: function() {
        wx.hideToast();
    }
});