try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin4/img4/12-1.jpg"],
        mapHrefAreas: {
            circle: [ {
                coords: {
                    x: 213,
                    y: 936
                },
                r: 36,
                param: {
                    text: "ie",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ie.mp3"
                }
            }, {
                coords: {
                    x: 99,
                    y: 930
                },
                r: 30,
                param: {
                    text: "piě 撇",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/pie3.mp3"
                }
            }, {
                coords: {
                    x: 128,
                    y: 875
                },
                r: 30,
                param: {
                    text: "dié 蝶",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/die2.mp3"
                }
            }, {
                coords: {
                    x: 183,
                    y: 847
                },
                r: 30,
                param: {
                    text: "bié 别",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/bie2.mp3"
                }
            }, {
                coords: {
                    x: 244,
                    y: 849
                },
                r: 30,
                param: {
                    text: "xié 鞋",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/xie2.mp3"
                }
            }, {
                coords: {
                    x: 300,
                    y: 875
                },
                r: 30,
                param: {
                    text: "qiē 切",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/qie1.mp3"
                }
            }, {
                coords: {
                    x: 323,
                    y: 930
                },
                r: 30,
                param: {
                    text: "jiě 姐",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/jie3.mp3"
                }
            }, {
                coords: {
                    x: 530,
                    y: 932
                },
                r: 36,
                param: {
                    text: "ve",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/üe.mp3"
                }
            }, {
                coords: {
                    x: 419,
                    y: 930
                },
                r: 33,
                param: {
                    text: "lvè 略",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/lve4.mp3"
                }
            }, {
                coords: {
                    x: 463,
                    y: 872
                },
                r: 33,
                param: {
                    text: "nvè 虐",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/nve4.mp3"
                }
            }, {
                coords: {
                    x: 530,
                    y: 845
                },
                r: 33,
                param: {
                    text: "jué 绝",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/jue2.mp3"
                }
            }, {
                coords: {
                    x: 598,
                    y: 872
                },
                r: 33,
                param: {
                    text: "quē 缺",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/que1.mp3"
                }
            }, {
                coords: {
                    x: 642,
                    y: 930
                },
                r: 33,
                param: {
                    text: "xué 学",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/xue2.mp3"
                }
            } ],
            rect: [ {
                coords: [ {
                    x: 90,
                    y: 76
                }, {
                    x: 240,
                    y: 180
                } ],
                param: {
                    text: "ie",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ie.mp3"
                }
            }, {
                coords: [ {
                    x: 268,
                    y: 76
                }, {
                    x: 425,
                    y: 180
                } ],
                param: {
                    text: "ve",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/üe.mp3"
                }
            }, {
                coords: [ {
                    x: 449,
                    y: 76
                }, {
                    x: 617,
                    y: 180
                } ],
                param: {
                    text: "er",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/er.mp3"
                }
            }, {
                coords: [ {
                    x: 90,
                    y: 185
                }, {
                    x: 240,
                    y: 298
                } ],
                param: {
                    text: "ye",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ye.mp3"
                }
            }, {
                coords: [ {
                    x: 268,
                    y: 185
                }, {
                    x: 425,
                    y: 298
                } ],
                param: {
                    text: "yue",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/yve.mp3"
                }
            }, {
                coords: [ {
                    x: 138,
                    y: 988
                }, {
                    x: 356,
                    y: 1050
                } ],
                param: {
                    text: "xiě zuò yè 写作业",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/xie3zuo4ye4.mp3"
                }
            }, {
                coords: [ {
                    x: 387,
                    y: 988
                }, {
                    x: 602,
                    y: 1050
                } ],
                param: {
                    text: "xiě zuò yè 写作业",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/book/4/12/xie3zuo4ye4.mp3"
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
            var e = wx.createInnerAudioContext();
            e.autoplay = !0, e.src = t.mp3url, this.currentAudio = e, e.onPlay(function() {
                return console.log("音频开始播放");
            }), e.onError(function(n) {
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