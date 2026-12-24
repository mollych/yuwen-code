const e = e => (e = e.toString())[1] ? e : `0${e}`, o = function(e, o) {
    return Math.floor(Math.random() * (o - e + 1)) + e;
}, n = function(e) {
    const o = wx.createInnerAudioContext();
    o.autoplay = !0, o.src = e, o.volume = 1, o.onPlay(() => {
        console.log("开始播放");
    });
};

module.exports = {
    formatTime: o => {
        const n = o.getFullYear(), a = o.getMonth() + 1, t = o.getDate(), s = o.getHours(), r = o.getMinutes(), i = o.getSeconds();
        return `${[ n, a, t ].map(e).join("/")} ${[ s, r, i ].map(e).join(":")}`;
    },
    formatNumber: e,
    rightPlay: function() {
        const e = o(0, 3);
        n(`/static/mp3/right${e}.mp3`);
    },
    wrongPlay: function() {
        const e = o(0, 3);
        n(`/static/mp3/wrong${e}.mp3`);
    },
    randomNum: o,
    mp3play: n,
    MyNavigate: function(e) {
        switch (e.type) {
          case "app":
            wx.navigateToMiniProgram({
                appId: e.appId,
                path: e.path,
                extraData: e.extraData,
                envVersion: e.envVersion || "release",
                success: function(e) {
                    console.log("跳转到小程序成功");
                },
                fail: function(e) {
                    console.error("跳转到小程序失败", e);
                }
            });
            break;

          case "navigate":
            wx.navigateTo({
                url: e.path
            });
            break;

          case "tabbar":
            wx.switchTab({
                url: e.path,
                success: function(e) {
                    console.log("跳转到 TabBar 页面成功");
                },
                fail: function(e) {
                    console.error("跳转到 TabBar 页面失败", e);
                }
            });
            break;

          case "webview":
            wx.navigateTo({
                url: `/pages/webview/webview?url=${encodeURIComponent(e.path)}`
            });
            break;

          case "videoIndex":
            wx.openChannelsUserProfile({
                finderUserName: e.finderUserName,
                success: function(e) {
                    console.log("打开视频号主页成功");
                },
                fail: function(e) {
                    console.error("打开视频号主页失败", e);
                }
            });
            break;

          case "video":
            wx.openChannelsActivity({
                finderUserName: e.finderUserName,
                feedId: e.feedId,
                success: function(e) {
                    console.log("打开视频号动态成功");
                },
                fail: function(e) {
                    console.error("打开视频号动态失败", e);
                }
            });
            break;

          default:
            console.log("未知类型:", e.type);
        }
    },
    pinyin2duyin: (e = "") => {
        const o = {
            "ā": {
                base: "a",
                tone: "1"
            },
            "á": {
                base: "a",
                tone: "2"
            },
            "ǎ": {
                base: "a",
                tone: "3"
            },
            "à": {
                base: "a",
                tone: "4"
            },
            "ē": {
                base: "e",
                tone: "1"
            },
            "é": {
                base: "e",
                tone: "2"
            },
            "ě": {
                base: "e",
                tone: "3"
            },
            "è": {
                base: "e",
                tone: "4"
            },
            "ī": {
                base: "i",
                tone: "1"
            },
            "í": {
                base: "i",
                tone: "2"
            },
            "ǐ": {
                base: "i",
                tone: "3"
            },
            "ì": {
                base: "i",
                tone: "4"
            },
            "ō": {
                base: "o",
                tone: "1"
            },
            "ó": {
                base: "o",
                tone: "2"
            },
            "ǒ": {
                base: "o",
                tone: "3"
            },
            "ò": {
                base: "o",
                tone: "4"
            },
            "ū": {
                base: "u",
                tone: "1"
            },
            "ú": {
                base: "u",
                tone: "2"
            },
            "ǔ": {
                base: "u",
                tone: "3"
            },
            "ù": {
                base: "u",
                tone: "4"
            },
            "ǖ": {
                base: "v",
                tone: "1"
            },
            "ǘ": {
                base: "v",
                tone: "2"
            },
            "ǚ": {
                base: "v",
                tone: "3"
            },
            "ǜ": {
                base: "v",
                tone: "4"
            },
            "ü": {
                base: "v",
                tone: ""
            },
            "Ü": {
                base: "v",
                tone: ""
            }
        };
        let n = "", a = "5";
        for (const t of e.trim().toLowerCase()) o[t] ? (n += o[t].base, o[t].tone && (a = o[t].tone)) : /[1-5]/.test(t) ? a = t : n += t;
        return `${n}${a}`;
    }
};