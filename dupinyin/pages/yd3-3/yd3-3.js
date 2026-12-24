try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin3/img3/yd3-3.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 290,
                    y: 115
                }, {
                    x: 590,
                    y: 240
                } ],
                param: {
                    text: "谁会飞",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 240
                }, {
                    x: 590,
                    y: 315
                } ],
                param: {
                    text: "谁会飞?",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 315
                }, {
                    x: 590,
                    y: 370
                } ],
                param: {
                    text: "鸟会飞。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 370
                }, {
                    x: 590,
                    y: 430
                } ],
                param: {
                    text: "鸟儿怎样飞?",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 430
                }, {
                    x: 590,
                    y: 490
                } ],
                param: {
                    text: "扇扇翅膀去又回。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 490
                }, {
                    x: 590,
                    y: 570
                } ],
                param: {
                    text: "谁会跑?",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er06.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 570
                }, {
                    x: 590,
                    y: 630
                } ],
                param: {
                    text: "马会跑",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er07.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 630
                }, {
                    x: 590,
                    y: 685
                } ],
                param: {
                    text: "马儿怎样跑?",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er08.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 685
                }, {
                    x: 590,
                    y: 745
                } ],
                param: {
                    text: "四脚腾空仰天叫。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er09.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 745
                }, {
                    x: 590,
                    y: 830
                } ],
                param: {
                    text: "谁会游?",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er10.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 830
                }, {
                    x: 590,
                    y: 880
                } ],
                param: {
                    text: "鱼会游。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er11.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 880
                }, {
                    x: 590,
                    y: 945
                } ],
                param: {
                    text: "鱼儿怎样游?",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er12.mp3"
                }
            }, {
                coords: [ {
                    x: 290,
                    y: 945
                }, {
                    x: 590,
                    y: 1005
                } ],
                param: {
                    text: "摇摇尾巴摆摆头。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/3/yd03/er13.mp3"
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