try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin3/img3/9-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 560,
                    y: 65
                }, {
                    x: 680,
                    y: 130
                } ],
                param: {
                    text: "鱼",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 560,
                    y: 130
                }, {
                    x: 680,
                    y: 190
                } ],
                param: {
                    text: "鸭子",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 560,
                    y: 190
                }, {
                    x: 680,
                    y: 250
                } ],
                param: {
                    text: "乌鸦",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 560,
                    y: 250
                }, {
                    x: 680,
                    y: 320
                } ],
                param: {
                    text: "蚂蚁",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/ci04.mp3"
                }
            }, {
                coords: [ {
                    x: 260,
                    y: 375
                }, {
                    x: 320,
                    y: 460
                } ],
                param: {
                    text: "鱼",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 375
                }, {
                    x: 380,
                    y: 460
                } ],
                param: {
                    text: "鸭",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 380,
                    y: 375
                }, {
                    x: 440,
                    y: 460
                } ],
                param: {
                    text: "乌",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 440,
                    y: 375
                }, {
                    x: 500,
                    y: 460
                } ],
                param: {
                    text: "鸦",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 568
                }, {
                    x: 620,
                    y: 650
                } ],
                param: {
                    text: "哪座房子最漂亮",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 650
                }, {
                    x: 620,
                    y: 720
                } ],
                param: {
                    text: "一座房，两座房，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 720
                }, {
                    x: 620,
                    y: 780
                } ],
                param: {
                    text: "青青的瓦，白白的墙，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 780
                }, {
                    x: 620,
                    y: 830
                } ],
                param: {
                    text: "三座房，四座房，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 830
                }, {
                    x: 620,
                    y: 890
                } ],
                param: {
                    text: "房前花果香，屋后树成行。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 890
                }, {
                    x: 620,
                    y: 950
                } ],
                param: {
                    text: "哪座房子最漂亮？",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 160,
                    y: 950
                }, {
                    x: 620,
                    y: 1010
                } ],
                param: {
                    text: "要数我们的小学堂。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/09/er07.mp3"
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