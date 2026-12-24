try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const e = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: e["/dupinyin5/img5/yd4-4.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 160,
                    y: 265
                }, {
                    x: 560,
                    y: 370
                } ],
                param: {
                    text: "小鸟念书",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/erge.mp3"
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
    changeMode: function(e) {
        this.setData({
            mode: e.detail.value
        });
    },
    radioChange: function(e) {
        this.setData({
            imgSrc: e.detail.value
        });
    },
    inside: function(e) {
        var r = e.detail.param;
        null != r && r.text && (this.currentAudio && this.currentAudio.stop(), this.currentAudio = wx.createInnerAudioContext(), 
        this.currentAudio.autoplay = !0, this.currentAudio.src = r.mp3url, this.currentAudio.onPlay(function() {
            return console.log("开始播放");
        }), this.currentAudio.onError(function(e) {
            return console.log(e.errMsg, e.errCode);
        }));
    },
    goto_pages: function(e) {
        var r = e.target.dataset.url;
        wx.reLaunch({
            url: r
        });
    },
    onShareAppMessage: function() {},
    outside: function() {
        wx.hideToast();
    }
});