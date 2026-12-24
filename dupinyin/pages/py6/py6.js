try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
const n = require("../../11CC8EE120666E4F77AAE6E6E2EBF977.js");

getApp(), Page({
    data: {
        imgSrc: n["/dupinyin2/img2/6-1.jpg"],
        mapHrefAreas: {
            rect: [ {
                coords: [ {
                    x: 150,
                    y: 80
                }, {
                    x: 260,
                    y: 270
                } ],
                param: {
                    text: "j",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/j.mp3"
                }
            }, {
                coords: [ {
                    x: 280,
                    y: 80
                }, {
                    x: 400,
                    y: 270
                } ],
                param: {
                    text: "q",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/q.mp3"
                }
            }, {
                coords: [ {
                    x: 420,
                    y: 80
                }, {
                    x: 540,
                    y: 270
                } ],
                param: {
                    text: "x",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/x.mp3"
                }
            }, {
                coords: [ {
                    x: 10,
                    y: 735
                }, {
                    x: 150,
                    y: 820
                } ],
                param: {
                    text: "j-ī→jī 鸡",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ji1.mp3"
                }
            }, {
                coords: [ {
                    x: 150,
                    y: 735
                }, {
                    x: 320,
                    y: 820
                } ],
                param: {
                    text: "j-i-ā→jiā 家",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/jia1.mp3"
                }
            }, {
                coords: [ {
                    x: 10,
                    y: 820
                }, {
                    x: 75,
                    y: 920
                } ],
                param: {
                    text: "x-ì→qì 气",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/qi4.mp3"
                }
            }, {
                coords: [ {
                    x: 75,
                    y: 820
                }, {
                    x: 150,
                    y: 920
                } ],
                param: {
                    text: "x-ī→xī 西",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/xi1.mp3"
                }
            }, {
                coords: [ {
                    x: 150,
                    y: 820
                }, {
                    x: 225,
                    y: 920
                } ],
                param: {
                    text: "q-i-ā→qiā 掐",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/qia1.mp3"
                }
            }, {
                coords: [ {
                    x: 225,
                    y: 820
                }, {
                    x: 320,
                    y: 920
                } ],
                param: {
                    text: "x-i-á→xiá 霞",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/xia2.mp3"
                }
            }, {
                coords: [ {
                    x: 350,
                    y: 735
                }, {
                    x: 410,
                    y: 815
                } ],
                param: {
                    text: "j",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/j.mp3"
                }
            }, {
                coords: [ {
                    x: 350,
                    y: 815
                }, {
                    x: 410,
                    y: 860
                } ],
                param: {
                    text: "q",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/q.mp3"
                }
            }, {
                coords: [ {
                    x: 350,
                    y: 860
                }, {
                    x: 410,
                    y: 920
                } ],
                param: {
                    text: "x",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/x.mp3"
                }
            }, {
                coords: [ {
                    x: 420,
                    y: 815
                }, {
                    x: 460,
                    y: 865
                } ],
                param: {
                    text: "v",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ü.mp3"
                }
            }, {
                coords: [ {
                    x: 478,
                    y: 735
                }, {
                    x: 542,
                    y: 815
                } ],
                param: {
                    text: "j-ǖ→jū 居",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/ju1.mp3"
                }
            }, {
                coords: [ {
                    x: 478,
                    y: 815
                }, {
                    x: 542,
                    y: 860
                } ],
                param: {
                    text: "q-ǖ→qū 区",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/qu1.mp3"
                }
            }, {
                coords: [ {
                    x: 478,
                    y: 860
                }, {
                    x: 542,
                    y: 920
                } ],
                param: {
                    text: "x-ǖ→xū 需",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/xu1.mp3"
                }
            }, {
                coords: [ {
                    x: 10,
                    y: 980
                }, {
                    x: 180,
                    y: 1050
                } ],
                param: {
                    text: "j",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/j.mp3"
                }
            }, {
                coords: [ {
                    x: 280,
                    y: 980
                }, {
                    x: 440,
                    y: 1050
                } ],
                param: {
                    text: "q",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/q.mp3"
                }
            }, {
                coords: [ {
                    x: 530,
                    y: 980
                }, {
                    x: 690,
                    y: 1050
                } ],
                param: {
                    text: "x",
                    mp3url: "https://cdn.nbuu.net/pinyin/pindu/x.mp3"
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