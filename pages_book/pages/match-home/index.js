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
                var o = void 0;
                var j = b;
                var n = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 1:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]]);
                                break;

                              case 4:
                                n.push(j + i[++j]);
                                break;

                              case 5:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 6:
                                throw k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 9:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 10:
                                k[i[++j]] = o;
                                return k[i[++j]];
                                break;

                              case 11:
                                j += i[++j];
                                break;

                              case 12:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 14:
                                return k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 17:
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 20:
                                k[i[++j]] = {};
                                break;

                              case 21:
                                k[i[++j]] = i[++j];
                                break;

                              case 22:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 27:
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
                                } catch (t) {}
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 29:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = q;
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 33:
                                k[i[++j]] = "";
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(o, k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = o;
                                break;

                              case 37:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 38:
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
                                break;

                              case 39:
                                n.pop();
                                break;

                              case 40:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (n.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === n.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = n.pop();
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

__TENCENT_CHAOS_VM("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", false)(157, [], {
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
    get encodeURIComponent() {
        return "undefined" == typeof encodeURIComponent ? void 0 : encodeURIComponent;
    },
    set encodeURIComponent(_encodeURIComponent) {
        encodeURIComponent = _encodeURIComponent;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "require", "compareBooks", "validId", "Page", "Object", "assign", "loading", "error", "books", "difficulty", "difficultyName", "levels", "menuOpen", "data", "load", "setData", "get", "name", void 0, "refreshPreferences", "toggleDifficulty", "closeDifficulty", "normalize", "currentTarget", "dataset", "mode", "save", "selectDifficulty", "find", "id", "wx", "navigateTo", "encodeURIComponent", "grade", "semester", "url", "openBook", "matchBooks", "Array", "isArray", "filter", "includes", "count", "sort", "map", "indexOf", "color", "slice", "numeral" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/pages/match-home/index.js:";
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