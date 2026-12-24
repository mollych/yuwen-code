try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin2/img2/5-2.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 560,
                    y: 70
                }, {
                    x: 690,
                    y: 130
                } ],
                param: {
                    text: "哥哥",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/ci01.mp3"
                }
            }, {
                coords: [ {
                    x: 560,
                    y: 130
                }, {
                    x: 690,
                    y: 200
                } ],
                param: {
                    text: "弟弟",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/ci02.mp3"
                }
            }, {
                coords: [ {
                    x: 560,
                    y: 200
                }, {
                    x: 690,
                    y: 260
                } ],
                param: {
                    text: "画画",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/ci03.mp3"
                }
            }, {
                coords: [ {
                    x: 560,
                    y: 260
                }, {
                    x: 690,
                    y: 320
                } ],
                param: {
                    text: "荷花",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/ci04.mp3"
                }
            }, {
                coords: [ {
                    x: 260,
                    y: 370
                }, {
                    x: 320,
                    y: 460
                } ],
                param: {
                    text: "哥",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/zi01.mp3"
                }
            }, {
                coords: [ {
                    x: 320,
                    y: 370
                }, {
                    x: 370,
                    y: 460
                } ],
                param: {
                    text: "弟",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/zi02.mp3"
                }
            }, {
                coords: [ {
                    x: 370,
                    y: 370
                }, {
                    x: 430,
                    y: 460
                } ],
                param: {
                    text: "画",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/zi03.mp3"
                }
            }, {
                coords: [ {
                    x: 430,
                    y: 370
                }, {
                    x: 490,
                    y: 460
                } ],
                param: {
                    text: "花",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/zi04.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 560
                }, {
                    x: 580,
                    y: 640
                } ],
                param: {
                    text: "说话",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 640
                }, {
                    x: 580,
                    y: 710
                } ],
                param: {
                    text: "小溪流说话，哗哗，哗哗。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 710
                }, {
                    x: 580,
                    y: 770
                } ],
                param: {
                    text: "小雨点说话，沙沙，沙沙。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 770
                }, {
                    x: 580,
                    y: 825
                } ],
                param: {
                    text: "小鸽子说话，咕咕，咕咕。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 825
                }, {
                    x: 580,
                    y: 880
                } ],
                param: {
                    text: "小鸭子说话，嘎嘎，嘎嘎。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 880
                }, {
                    x: 580,
                    y: 940
                } ],
                param: {
                    text: "小花猫说话，喵喵，喵喵。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 130,
                    y: 940
                }, {
                    x: 580,
                    y: 1e3
                } ],
                param: {
                    text: "小青蛙说话，呱呱，呱呱。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/2/05/er07.mp3"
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