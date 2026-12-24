try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: t["/dupinyin3/img3/yd3-1.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 65,
                    y: 910
                }, {
                    x: 240,
                    y: 1040
                } ],
                param: {
                    text: "c",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/c.mp3"
                }
            }, {
                coords: [ {
                    x: 270,
                    y: 910
                }, {
                    x: 430,
                    y: 1040
                } ],
                param: {
                    text: "s",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/s.mp3"
                }
            }, {
                coords: [ {
                    x: 460,
                    y: 910
                }, {
                    x: 610,
                    y: 1040
                } ],
                param: {
                    text: "x",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/x.mp3"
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
        var r = t.detail.param;
        null != r && r.text && (this.currentAudio && this.currentAudio.stop(), this.currentAudio = wx.createInnerAudioContext(), 
        this.currentAudio.autoplay = !0, this.currentAudio.src = r.mp3url, this.currentAudio.onPlay(function() {
            return console.log("开始播放");
        }), this.currentAudio.onError(function(t) {
            return console.log(t.errMsg, t.errCode);
        }));
    },
    goto_pages: function(t) {
        var r = t.target.dataset.url;
        wx.reLaunch({
            url: r
        });
    },
    onShareAppMessage: function() {},
    outside: function() {
        wx.hideToast();
    }
});