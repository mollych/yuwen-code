try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin3/img3/7-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 540,
                    y: 100
                }, {
                    x: 680,
                    y: 160
                } ],
                param: {
                    text: "字",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 540,
                    y: 160
                }, {
                    x: 680,
                    y: 215
                } ],
                param: {
                    text: "词",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 540,
                    y: 215
                }, {
                    x: 680,
                    y: 280
                } ],
                param: {
                    text: "句子",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 230,
                    y: 355
                }, {
                    x: 300,
                    y: 435
                } ],
                param: {
                    text: "字",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 300,
                    y: 355
                }, {
                    x: 350,
                    y: 435
                } ],
                param: {
                    text: "词",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 350,
                    y: 355
                }, {
                    x: 400,
                    y: 435
                } ],
                param: {
                    text: "句",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 400,
                    y: 355
                }, {
                    x: 465,
                    y: 435
                } ],
                param: {
                    text: "子",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 550
                }, {
                    x: 520,
                    y: 635
                } ],
                param: {
                    text: "过桥",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 635
                }, {
                    x: 520,
                    y: 700
                } ],
                param: {
                    text: "数学题，一道道，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 700
                }, {
                    x: 520,
                    y: 755
                } ],
                param: {
                    text: "等号就像一座桥。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 755
                }, {
                    x: 520,
                    y: 810
                } ],
                param: {
                    text: "做对了，走过桥,",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 810
                }, {
                    x: 520,
                    y: 865
                } ],
                param: {
                    text: "做错了，过不了。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 865
                }, {
                    x: 520,
                    y: 920
                } ],
                param: {
                    text: "想一想，算一算，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 200,
                    y: 920
                }, {
                    x: 520,
                    y: 990
                } ],
                param: {
                    text: "快快乐乐过了桥。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/07/er07.mp3"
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