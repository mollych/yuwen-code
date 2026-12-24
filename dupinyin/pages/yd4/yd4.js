try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin5/img5/yd4-2.jpg"],
        mapHrefAreas: {
            circle: [ {
                coords: {
                    x: 80,
                    y: 828
                },
                r: 40,
                param: {
                    text: "yǎn 眼",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/yan3.mp3"
                }
            }, {
                coords: {
                    x: 195,
                    y: 828
                },
                r: 40,
                param: {
                    text: "yuǎn 远",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/yuan3.mp3"
                }
            }, {
                coords: {
                    x: 310,
                    y: 828
                },
                r: 40,
                param: {
                    text: "yīn 音",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/yin1.mp3"
                }
            }, {
                coords: {
                    x: 415,
                    y: 828
                },
                r: 40,
                param: {
                    text: "yīng 英",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ying1.mp3"
                }
            }, {
                coords: {
                    x: 540,
                    y: 828
                },
                r: 40,
                param: {
                    text: "jiǎn 检",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/jian3.mp3"
                }
            }, {
                coords: {
                    x: 645,
                    y: 828
                },
                r: 40,
                param: {
                    text: "juǎn 卷：卷帘子",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/juan3.mp3"
                }
            }, {
                coords: {
                    x: 130,
                    y: 930
                },
                r: 40,
                param: {
                    text: "zuān 钻",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/zuan1.mp3"
                }
            }, {
                coords: {
                    x: 240,
                    y: 930
                },
                r: 40,
                param: {
                    text: "zhuān 专",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/zhuan1.mp3"
                }
            }, {
                coords: {
                    x: 390,
                    y: 930
                },
                r: 40,
                param: {
                    text: "chán 蝉",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/chan2.mp3"
                }
            }, {
                coords: {
                    x: 485,
                    y: 930
                },
                r: 40,
                param: {
                    text: "chuán 船",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/chuan2.mp3"
                }
            }, {
                coords: {
                    x: 585,
                    y: 930
                },
                r: 40,
                param: {
                    text: "chuáng 床",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/chuang2.mp3"
                }
            } ],
            rect: []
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
    onLoad: function() {
        this.setData({
            hrefAreaColor: "blue",
            noHrefAreaColor: "red"
        });
    },
    changeMode: function(n) {
        console.log("模式切换：", n.detail.value), this.setData({
            mode: n.detail.value
        });
    },
    radioChange: function(n) {
        console.log("图片切换：", n.detail.value), this.setData({
            imgSrc: n.detail.value
        });
    },
    inside: function(n) {
        var t = n.detail.param;
        if (null != t && t.text) {
            this.currentAudio && (this.currentAudio.stop(), this.currentAudio.destroy());
            var r = wx.createInnerAudioContext();
            r.autoplay = !0, r.src = t.mp3url, this.currentAudio = r, r.onPlay(function() {
                return console.log("音频开始播放");
            }), r.onError(function(n) {
                return console.log("音频错误：", n);
            });
        }
    },
    outside: function(n) {
        console.log("外部点击：", n), wx.hideToast();
    },
    goto_pages1: function(n) {
        var t = n.target.dataset.url;
        console.log("跳转到页面（Tab）：", t), wx.switchTab({
            url: t
        });
    },
    goto_pages: function(n) {
        var t = n.target.dataset.url;
        console.log("跳转到页面（重启）：", t), wx.reLaunch({
            url: t
        });
    },
    onShareAppMessage: function() {
        return {
            title: "分享标题",
            path: "/pages/index/index"
        };
    }
});