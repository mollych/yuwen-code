try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin3/img3/8-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 580,
                    y: 60
                }, {
                    x: 700,
                    y: 140
                } ],
                param: {
                    text: "擦桌子",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 580,
                    y: 140
                }, {
                    x: 700,
                    y: 200
                } ],
                param: {
                    text: "折纸",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 580,
                    y: 200
                }, {
                    x: 700,
                    y: 270
                } ],
                param: {
                    text: "读书",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 345
                }, {
                    x: 320,
                    y: 430
                } ],
                param: {
                    text: "桌",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 345
                }, {
                    x: 375,
                    y: 430
                } ],
                param: {
                    text: "纸",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 375,
                    y: 345
                }, {
                    x: 425,
                    y: 430
                } ],
                param: {
                    text: "读",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 425,
                    y: 345
                }, {
                    x: 495,
                    y: 430
                } ],
                param: {
                    text: "书",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 540
                }, {
                    x: 530,
                    y: 620
                } ],
                param: {
                    text: "绕口令",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 620
                }, {
                    x: 530,
                    y: 690
                } ],
                param: {
                    text: "四是四，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 690
                }, {
                    x: 530,
                    y: 750
                } ],
                param: {
                    text: "十是十。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 750
                }, {
                    x: 530,
                    y: 800
                } ],
                param: {
                    text: "十四是十四，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 800
                }, {
                    x: 530,
                    y: 855
                } ],
                param: {
                    text: "四十是四十。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 855
                }, {
                    x: 530,
                    y: 920
                } ],
                param: {
                    text: "四十不是十四，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 920
                }, {
                    x: 530,
                    y: 980
                } ],
                param: {
                    text: "十四不是四十。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/08/er07.mp3"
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