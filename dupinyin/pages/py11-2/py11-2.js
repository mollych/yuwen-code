try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin4/img4/11-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 550,
                    y: 85
                }, {
                    x: 690,
                    y: 145
                } ],
                param: {
                    text: "小桥",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 550,
                    y: 145
                }, {
                    x: 690,
                    y: 200
                } ],
                param: {
                    text: "流水",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 550,
                    y: 200
                }, {
                    x: 690,
                    y: 260
                } ],
                param: {
                    text: "垂柳",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 550,
                    y: 260
                }, {
                    x: 690,
                    y: 324
                } ],
                param: {
                    text: "桃花",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/ci04.mp3"
                }
            }, {
                coords: [ {
                    x: 260,
                    y: 396
                }, {
                    x: 312,
                    y: 480
                } ],
                param: {
                    text: "小",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 312,
                    y: 396
                }, {
                    x: 359,
                    y: 480
                } ],
                param: {
                    text: "桥",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 359,
                    y: 396
                }, {
                    x: 410,
                    y: 480
                } ],
                param: {
                    text: "流",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 410,
                    y: 396
                }, {
                    x: 468,
                    y: 480
                } ],
                param: {
                    text: "柳",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 577
                }, {
                    x: 560,
                    y: 665
                } ],
                param: {
                    text: "欢迎台湾小朋友",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 665
                }, {
                    x: 560,
                    y: 730
                } ],
                param: {
                    text: "一只船，扬白帆，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 730
                }, {
                    x: 560,
                    y: 788
                } ],
                param: {
                    text: "漂呀漂呀到台湾。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 788
                }, {
                    x: 560,
                    y: 840
                } ],
                param: {
                    text: "接来台湾小朋友，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 840
                }, {
                    x: 560,
                    y: 896
                } ],
                param: {
                    text: "到我学校来参观。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 896
                }, {
                    x: 560,
                    y: 949
                } ],
                param: {
                    text: "伸出双手紧紧握，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 949
                }, {
                    x: 560,
                    y: 1008
                } ],
                param: {
                    text: "热情的话儿说不完。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/11/er07.mp3"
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