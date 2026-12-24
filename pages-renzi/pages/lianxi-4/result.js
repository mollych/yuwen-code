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
                var l = void 0;
                var j = b;
                var m = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                n = [];
                                for (o = i[++j]; o > 0; o--) n.push(k[i[++j]]);
                                k[i[++j]] = a(j + i[++j], n, d, g, h);
                                try {
                                    Object.defineProperty(k[i[j - 1]], "length", {
                                        value: i[++j],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (t) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                break;

                              case 7:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(l);
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 10:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 13:
                                j += i[++j];
                                break;

                              case 14:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 22:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 23:
                                throw k[i[++j]];
                                break;

                              case 24:
                                m.push(j + i[++j]);
                                break;

                              case 25:
                                m.pop();
                                break;

                              case 26:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 29:
                                m.push(j + i[++j]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 30:
                                return k[i[++j]];
                                break;

                              case 31:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 33:
                                k[i[++j]] = l;
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = "";
                                break;

                              case 37:
                                k[i[++j]] = q;
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = {};
                                break;

                              case 39:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 40:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 41:
                                k[i[++j]] = null;
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (m.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === m.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = m.pop();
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

__TENCENT_CHAOS_VM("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", false)(1229, [], {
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
    get JSON() {
        return "undefined" == typeof JSON ? void 0 : JSON;
    },
    set JSON(_JSON) {
        JSON = _JSON;
    },
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
    },
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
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
}, [ "getApp", "Page", null, "resultData", "data", "JSON", "parse", "decodeURIComponent", "setData", "console", "error", "wx", "showToast", "title", "icon", void 0, "onLoad", "gradeCode", "courseIndex", "navigateTo", "concat", "url", "practiceType", "switchTab", "startNewPractice", "practiceTitle", "correctCount", "totalCount", "correctRate", "encodeURIComponent", "stringify", "path", "onShareAppMessage", "query", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-renzi/pages/lianxi-4/result.js:";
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