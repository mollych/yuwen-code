try { require("../../__preload__.js"); } catch (e) {} // __DECOMP_PRELOAD__
// __DECOMP_FIX__: VM 裸名 require 转相对路径
(function () {
    try {
        if (typeof require === "function" && !require.__decompShim) {
            var __cr = require;
            var __shim = function (__path) {
                if (typeof __path === "string") {
                    if (__path === "crypto-js" || __path === "crypto-js.js") {
                        return __cr("./crypto-js.js");
                    }
                    if (__path.indexOf("/") < 0 && /\.js$/.test(__path)) {
                        return __cr("./" + __path);
                    }
                }
                return __cr.apply(this, arguments);
            };
            __shim.__decompShim = true;
            require = __shim;
        }
    } catch (__e) {}
})();
var a = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a;
};

var __TENCENT_CHAOS_VM = function() {
    var b = function b(c, d, e) {
        var a = [], f = 0;
        while (f++ < d) {
            a.push(c += e);
        }
        return a;
    };
    var d = function d(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, c = 0, e = 0, g = [];
        for (;e < j; e++) {
            a = h[f.charCodeAt(e)];
            ~a && (b = c % 4 ? 64 * b + a : a, c++ % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0;
        }
        return g;
    };
    var e = function e(a) {
        return a >> 1 ^ -(1 & a);
    };
    var c = function c(i) {
        var f = [];
        var g = new Int8Array(d(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                f.push(e(b));
                continue;
            }
            a = g[h++];
            b |= a << 28;
            f.push(e(b));
        }
        return f;
    };
    var f = [];
    var g;
    var h = b(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(b(51, 10, 1)).concat(b(0, 8, 0)).concat(b(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(b(25, 26, 1));
    var i = c;
    return function h(c, d) {
        var j = i(c);
        var e, b;
        var b = function(c, d, e, h, i) {
            return function s() {
                var l = [ e, h, d, this, arguments, s, j, 0 ];
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]] - l[j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 3:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = j[++k];
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 8:
                                l[j[++k]] = new l[j[++k]]();
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], m, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (v) {}
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 11:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(l[j[++k]], m);
                                break;

                              case 12:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 14:
                                l[j[++k]] = {};
                                break;

                              case 15:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]];
                                p.pop();
                                l[j[++k]] = l[j[++k]] == j[++k];
                                break;

                              case 19:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 22:
                                l[j[++k]] = o;
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 24:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 25:
                                p.push(k + j[++k]);
                                break;

                              case 26:
                                throw l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 29:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = null;
                                break;

                              case 33:
                                k += j[++k];
                                break;

                              case 34:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]] == j[++k];
                                break;

                              case 36:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 37:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                k += j[++k];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]];
                                k += j[++k];
                                break;

                              case 40:
                                return l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = j[++k];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 48:
                                l[j[++k]] = r;
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 51:
                                l[j[++k]] = l[j[++k]] >= j[++k];
                                break;

                              case 52:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = "";
                                break;

                              case 53:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 55:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 56:
                                l[j[++k]] = "";
                                break;

                              case 57:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 58:
                                p.pop();
                                break;

                              case 59:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = p.pop();
                        f.pop();
                    }
                }
            };
        };
        return d ? e : b;
    };
}();

function __decomp_instanceof(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(1507, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get getCurrentPages() {
        return "undefined" == typeof getCurrentPages ? void 0 : getCurrentPages;
    },
    set getCurrentPages(_getCurrentPages) {
        getCurrentPages = _getCurrentPages;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    }
}, [ "require", "getLessonGrid", "resolveAudio", "decodeShareValue", "getApp", "Page", "showPageAudio", void 0, "onShow", "hidePageAudio", "onHide", "disposePageAudio", "onUnload", "active", "playing", "lastPlayTime", "pinyinList1", "pinyinList2", "pinyinList3", "pinyinList4", "pinyinList5", "pinyinList6", "pinyinList7", "pinyinList8", "pinyinList9", "pinyinList10", "pinyinList11", "pinyinList12", "pinyinList13", "id", "desc", "promptText", "statusBarHeight", "headerTopInset", "backIcon", "pinyinList", "totalCount", "data", "getCurrentPages", "length", "wx", "navigateBack", "reLaunch", "url", "handleBackTap", "Number", "isInteger", "globalData", "systemInfo", "getSystemInfoSync", "getMenuButtonBoundingClientRect", null, "bottom", "Math", "max", "setData", "loadFontFace", "family", "source", "console", "log", "success", "onLoad", "Date", "getTime", "currentTarget", "dataset", "mp3", "word", "setTimeout", "playPageAudio", "onError", "mp3play", "concat", "encodeURIComponent", "token", "shareQuery", "title", "path", "onShareAppMessage", "query", "imageUrl", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-pindu/pages/pindu/pindu.js:";
    var g = f + d[0] + "]";
    var e = c.stack.split("\n");
    if (c.message.indexOf(g) < 0 && c.message.indexOf(f) >= 0) {
        for (var b = 0; b < d.length; b++) e.splice(b + 1, 0, "    throw again (guess)" + f + d[b] + "]");
    } else {
        if (c.message.indexOf(g) < 0) {
            c.message += g;
            e[0] += g;
        }
        for (var b = 0; b < d.length; b++) if (e[b + 1].indexOf(f) < 0) e[b + 1] += f + d[b] + "]";
    }
    c.stack = e.join("\n");
    return c;
})();