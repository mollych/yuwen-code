try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin5/img5/yd4-3.jpg"],
        mapHrefAreas: {
            circle: [ {
                coords: {
                    x: 266,
                    y: 252
                },
                r: 30,
                param: {
                    text: "车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci01.mp3"
                }
            }, {
                coords: {
                    x: 130,
                    y: 219
                },
                r: 30,
                param: {
                    text: "火车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci02.mp3"
                }
            }, {
                coords: {
                    x: 91,
                    y: 267
                },
                r: 30,
                param: {
                    text: "马车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci03.mp3"
                }
            }, {
                coords: {
                    x: 120,
                    y: 322
                },
                r: 30,
                param: {
                    text: "汽车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci04.mp3"
                }
            }, {
                coords: {
                    x: 537,
                    y: 203
                },
                r: 30,
                param: {
                    text: "上车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci05.mp3"
                }
            }, {
                coords: {
                    x: 566,
                    y: 262
                },
                r: 30,
                param: {
                    text: "坐车",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci06.mp3"
                }
            }, {
                coords: {
                    x: 406,
                    y: 274
                },
                r: 30,
                param: {
                    text: "车站",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci07.mp3"
                }
            }, {
                coords: {
                    x: 388,
                    y: 338
                },
                r: 30,
                param: {
                    text: "车厢",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/ci08.mp3"
                }
            } ],
            rect: [ {
                coords: [ {
                    x: 108,
                    y: 470
                }, {
                    x: 175,
                    y: 536
                } ],
                param: {
                    text: "kǒu 口：门口",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/kou3.mp3"
                }
            }, {
                coords: [ {
                    x: 284,
                    y: 470
                }, {
                    x: 351,
                    y: 536
                } ],
                param: {
                    text: "rì 日：生日",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ri4.mp3"
                }
            }, {
                coords: [ {
                    x: 455,
                    y: 470
                }, {
                    x: 519,
                    y: 536
                } ],
                param: {
                    text: "mù 目：题目",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/mu4.mp3"
                }
            }, {
                coords: [ {
                    x: 593,
                    y: 470
                }, {
                    x: 657,
                    y: 535
                } ],
                param: {
                    text: "tián 田：田野",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/tian2.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 629
                }, {
                    x: 520,
                    y: 705
                } ],
                param: {
                    text: "悯农（其二）",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/er01.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 708
                }, {
                    x: 520,
                    y: 778
                } ],
                param: {
                    text: "唐 李绅",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/er02.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 780
                }, {
                    x: 520,
                    y: 846
                } ],
                param: {
                    text: "锄禾日当午，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/er03.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 848
                }, {
                    x: 520,
                    y: 906
                } ],
                param: {
                    text: "汗滴禾下土。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/er04.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 908
                }, {
                    x: 520,
                    y: 966
                } ],
                param: {
                    text: "谁知盘中餐，",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/er05.mp3"
                }
            }, {
                coords: [ {
                    x: 250,
                    y: 968
                }, {
                    x: 520,
                    y: 1028
                } ],
                param: {
                    text: "粒粒皆辛苦。",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/5/yd04/er06.mp3"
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