try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const t = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: t["/dupinyin2/img2/yd2-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 20,
                    y: 65
                }, {
                    x: 301,
                    y: 180
                } ],
                param: {
                    text: "là bǐ 蜡笔",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/la4bi3.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 65
                }, {
                    x: 430,
                    y: 180
                } ],
                param: {
                    text: "b-d",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/b-d.mp3"
                }
            }, {
                coords: [ {
                    x: 450,
                    y: 65
                }, {
                    x: 700,
                    y: 180
                } ],
                param: {
                    text: "dà mǐ 大米",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/da4mi3.mp3"
                }
            }, {
                coords: [ {
                    x: 20,
                    y: 200
                }, {
                    x: 305,
                    y: 360
                } ],
                param: {
                    text: "fú tī 扶梯",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/fu2ti1.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 200
                }, {
                    x: 430,
                    y: 360
                } ],
                param: {
                    text: "f-t",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/f-t.mp3"
                }
            }, {
                coords: [ {
                    x: 454,
                    y: 200
                }, {
                    x: 700,
                    y: 360
                } ],
                param: {
                    text: "dì dú 地图",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/di4tu2.mp3"
                }
            }, {
                coords: [ {
                    x: 330,
                    y: 480
                }, {
                    x: 430,
                    y: 540
                } ],
                param: {
                    text: "u",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/u.mp3"
                }
            }, {
                coords: [ {
                    x: 330,
                    y: 540
                }, {
                    x: 430,
                    y: 600
                } ],
                param: {
                    text: "a",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/a.mp3"
                }
            }, {
                coords: [ {
                    x: 330,
                    y: 600
                }, {
                    x: 430,
                    y: 670
                } ],
                param: {
                    text: "i",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/i.mp3"
                }
            }, {
                coords: [ {
                    x: 120,
                    y: 732
                }, {
                    x: 390,
                    y: 810
                } ],
                param: {
                    text: "画",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 120,
                    y: 810
                }, {
                    x: 390,
                    y: 880
                } ],
                param: {
                    text: "远看山有色，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 120,
                    y: 880
                }, {
                    x: 390,
                    y: 940
                } ],
                param: {
                    text: "近听水无声。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 120,
                    y: 940
                }, {
                    x: 390,
                    y: 1e3
                } ],
                param: {
                    text: "春去花还在，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 120,
                    y: 1e3
                }, {
                    x: 390,
                    y: 1060
                } ],
                param: {
                    text: "人来鸟不惊。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/yd02/er05.mp3"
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