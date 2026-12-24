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
var __TENCENT_CHAOS_VM = function() {
    var a = function a(c, d, e) {
        var b = [], f = 0;
        while (f++ < d) {
            b.push(c += e);
        }
        return b;
    };
    var c = function c(i) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(i).replace(/[=]+$/, ""), j = f.length, b, a, d = 0, e = 0, h = [];
        for (;e < j; e++) {
            a = g[f.charCodeAt(e)];
            ~a && (b = d % 4 ? 64 * b + a : a, d++ % 4) ? h.push(255 & b >> (-2 * d & 6)) : 0;
        }
        return h;
    };
    var d = function d(a) {
        return a >> 1 ^ -(1 & a);
    };
    var b = function b(i) {
        var f = [];
        var g = new Int8Array(c(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var e = 127 & a;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 7;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 14;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= (127 & a) << 21;
            if (a >= 0) {
                f.push(d(e));
                continue;
            }
            a = g[h++];
            e |= a << 28;
            f.push(d(e));
        }
        return f;
    };
    var e = [];
    var f;
    var g = a(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(a(51, 10, 1)).concat(a(0, 8, 0)).concat(a(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(a(25, 26, 1));
    var h = b;
    return function g(b, c) {
        var i = h(b);
        var d, a;
        var a = function(b, c, d, g, h) {
            return function r() {
                var k = [ d, g, c, this, arguments, r, i, 0 ];
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                break;

                              case 7:
                                return k[i[++j]];
                                break;

                              case 8:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] <= i[++j];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 11:
                                k[i[++j]] = {};
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 14:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                break;

                              case 15:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 16:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 20:
                                throw k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 25:
                                o.pop();
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]] = n;
                                break;

                              case 30:
                                j += i[++j];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], l, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = i[++j];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 41:
                                k[i[++j]] = q;
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 43:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 44:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 45:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                break;

                              case 46:
                                o.push(j + i[++j]);
                                break;

                              case 47:
                                k[i[++j]] = "";
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (o.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === o.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = o.pop();
                        e.pop();
                    }
                }
            };
        };
        return c ? d : a;
    };
}();

function __decomp_instanceof(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

__TENCENT_CHAOS_VM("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", false)(1345, [], {
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    }
}, [ "getApp", "require", "grades", "Page", "gushiId", "title", "name", "linePairs", "jiexiArray", "audio", "isAuto", "playing", "data", "length", void 0, "_unloaded", "syncAudioSwitch", "versionConfigReady", "then", "Number", "id", "some", "poems", "console", "error", "concat", "push", "split", "pinyin", "chars", "setData", "jiexi", "onLoad", "onShow", "Boolean", "globalData", "stopAudio", "onUnload", "playAudio", "togglePlay", "_audioCtx", "wx", "createInnerAudioContext", "onEnded", "onError", "src", "play", "stop", "token", "path", "onShareAppMessage", "encodeURIComponent", "query", "imageUrl", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-gushi/pages/gushi/info.js:";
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