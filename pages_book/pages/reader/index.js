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
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 3:
                                p.pop();
                                break;

                              case 4:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 5:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]] > j[++k];
                                break;

                              case 7:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 10:
                                l[j[++k]] = true;
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 12:
                                l[j[++k]] = r;
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 14:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 16:
                                l[j[++k]] = l[j[++k]] >= l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]] - l[j[++k]];
                                break;

                              case 18:
                                k += j[++k];
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]] <= l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] - j[++k];
                                break;

                              case 22:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 23:
                                m = [];
                                for (n = j[++k]; n > 0; n--) m.push(l[j[++k]]);
                                l[j[++k]] = l[j[++k]].apply(o, m);
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 25:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 27:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] * l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 35:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]] in l[j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 43:
                                return l[j[++k]];
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 45:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 47:
                                l[j[++k]] = j[++k];
                                break;

                              case 48:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 50:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 51:
                                l[j[++k]] = null;
                                break;

                              case 52:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 53:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 54:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 55:
                                throw l[j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 58:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 59:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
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
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 60:
                                p.push(k + j[++k]);
                                break;

                              case 61:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 62:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 63:
                                l[j[++k]] = "";
                                break;

                              case 64:
                                l[j[++k]] = {};
                                break;

                              case 65:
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
                                break;

                              case 66:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 67:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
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

__TENCENT_CHAOS_VM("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", false)(7361, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get getCurrentPages() {
        return "undefined" == typeof getCurrentPages ? void 0 : getCurrentPages;
    },
    set getCurrentPages(_getCurrentPages) {
        getCurrentPages = _getCurrentPages;
    }
}, [ null, "Object", "keys", "getOwnPropertySymbols", "concat", "filter", "getOwnPropertyDescriptor", "enumerable", void 0, "forEach", "length", "defineProperty", "value", true, "configurable", "writable", "require", "validId", "normalizePage", "fitPaper", "pickAudio", "pageList", "readerTitle", "ready", "createReaderPlayer", "createStudyWriter", "Page", "createMethods", "wx", "createInnerAudioContext", "createAudio", "createWriter", "nextTick", "data", "book", "page", "pages", "pickerIndex", "loading", "error", "imageLoaded", "imageError", "imageMounted", "imageToken", "paperStyle", "canvasStyle", "activePoint", "activeText", "playing", "sequential", "audioError", "playable", "audioEnabled", "previousId", "nextId", "alive", "version", "imageVersion", "bookId", "pageId", "getApp", "globalData", "systemInfo", "player", "platform", "syncAudioPermission", "versionConfigReady", "then", "loadBook", "onLoad", "needsReload", "loadPage", "studyData", "loadStudy", "image_url", "retryImage", "measure", "onShow", "closeStudy", "stopAudio", "onHide", "onUnload", "onResize", "setData", "id", "Error", "setNavigationBarTitle", "title", "read", "find", "status", "catch", "some", "retry", "studyLearning", "studyEntries", "studyCurrent", "studyError", "swipe", "naturalSize", "findIndex", "book_id", "points", "emptyText", "save", "createSelectorQuery", "in", "select", "boundingClientRect", "width", "height", "Number", "canSwipePage", "left", "top", "exec", "currentTarget", "dataset", "token", "detail", "imageLoad", "imageFail", "previewImage", "urls", "current", "Boolean", "isAuto", "stopStudyAudio", "audioVersion", "stop", "Date", "now", "ignoreTapUntil", "repeatTapUntil", "caption", "playQueue", "tapPoint", "playAll", "play", "url", "showToast", "statusCode", "icon", "duration", "previous", "next", "touches", "clientX", "x", "clientY", "y", "time", "touchStart", "touchMove", "touchCancel", "changedTouches", "Math", "abs", 1.5, "touchEnd", "pickPage", "getCurrentPages", "route", "options", "navigateBack", "redirectTo", "openCatalog" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/pages/reader/index.js:";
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