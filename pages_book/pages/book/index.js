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
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 1:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = null;
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 7:
                                o.pop();
                                break;

                              case 8:
                                throw k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]] = ++k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]] - 0;
                                break;

                              case 11:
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
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 12:
                                k[i[++j]] = {};
                                break;

                              case 13:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 14:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = n;
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = i[++j];
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = i[++j];
                                break;

                              case 18:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 19:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 21:
                                return k[i[++j]];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 24:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 27:
                                j += i[++j];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 29:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 30:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 32:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                j += i[++j];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 37:
                                k[i[++j]] = q;
                                break;

                              case 38:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 40:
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

                              case 41:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 43:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 44:
                                o.push(j + i[++j]);
                                break;

                              case 45:
                                k[i[++j]] = "";
                                break;

                              case 46:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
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

__TENCENT_CHAOS_VM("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", false)(129, [], {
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
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set;
    },
    set Set(_Set) {
        Set = _Set;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Boolean() {
        return "undefined" == typeof Boolean ? void 0 : Boolean;
    },
    set Boolean(_Boolean) {
        Boolean = _Boolean;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    }
}, [ "require", "pageList", "ready", "Page", "loading", "error", null, "book", "chapters", "pages", "filter", "resumePage", "resumeLabel", "startId", "data", "alive", "version", "bookId", "id", "load", void 0, "onLoad", "needsReload", "refreshProgress", "onShow", "onHide", "onUnload", "onPullDownRefresh", "setData", "then", "Error", "Set", "status", "map", "parent_id", "has", "Object", "assign", "unavailable", "first_page_id", "canOpen", "find", "wx", "setNavigationBarTitle", "grade", "semester", "Boolean", "join", "title", "catch", "stopPullDownRefresh", "read", "label", "String", "ordinal", "currentTarget", "dataset", "filterPages", "navigate", "startReading", "openPage", "some", "navigateTo", "url" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/pages/book/index.js:";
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