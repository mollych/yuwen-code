try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin5/img5/14-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 540,
                    y: 80
                }, {
                    x: 710,
                    y: 145
                } ],
                param: {
                    text: "游泳",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 540,
                    y: 145
                }, {
                    x: 710,
                    y: 205
                } ],
                param: {
                    text: "滑冰",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 540,
                    y: 205
                }, {
                    x: 710,
                    y: 265
                } ],
                param: {
                    text: "骑自行车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 540,
                    y: 265
                }, {
                    x: 710,
                    y: 330
                } ],
                param: {
                    text: "打乒乓球",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/ci04.mp3"
                }
            }, {
                coords: [ {
                    x: 270,
                    y: 360
                }, {
                    x: 320,
                    y: 450
                } ],
                param: {
                    text: "冰",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 360
                }, {
                    x: 370,
                    y: 450
                } ],
                param: {
                    text: "自",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 370,
                    y: 360
                }, {
                    x: 420,
                    y: 450
                } ],
                param: {
                    text: "行",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 420,
                    y: 360
                }, {
                    x: 470,
                    y: 450
                } ],
                param: {
                    text: "车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 500
                }, {
                    x: 520,
                    y: 580
                } ],
                param: {
                    text: "两只羊",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 580
                }, {
                    x: 520,
                    y: 650
                } ],
                param: {
                    text: "桥东走来一只羊，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 650
                }, {
                    x: 520,
                    y: 700
                } ],
                param: {
                    text: "桥西走来一只羊，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 700
                }, {
                    x: 520,
                    y: 760
                } ],
                param: {
                    text: "一起走到小桥上。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 760
                }, {
                    x: 520,
                    y: 810
                } ],
                param: {
                    text: "你也不肯让，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 810
                }, {
                    x: 520,
                    y: 860
                } ],
                param: {
                    text: "我也不肯让，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 860
                }, {
                    x: 520,
                    y: 930
                } ],
                param: {
                    text: "扑通掉进河中央。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/14/er07.mp3"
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