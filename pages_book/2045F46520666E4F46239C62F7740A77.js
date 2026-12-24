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
                var p = void 0;
                var k = c;
                var o = [];
                var q, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 2:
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
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = {};
                                break;

                              case 5:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = null;
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 9:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 12:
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

                              case 13:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 16:
                                l[j[++k]] = null;
                                return l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 18:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = q;
                                l[j[++k]] = l[j[++k]];
                                o.push(k + j[++k]);
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]];
                                o.push(k + j[++k]);
                                break;

                              case 23:
                                o.pop();
                                break;

                              case 24:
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
                                } catch (w) {}
                                break;

                              case 25:
                                o.push(k + j[++k]);
                                break;

                              case 26:
                                o.pop();
                                l[j[++k]] = p;
                                return l[j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 28:
                                l[j[++k]] = p;
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]], l[j[++k]]);
                                break;

                              case 30:
                                l[j[++k]] = !l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 31:
                                return l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = j[++k];
                                break;

                              case 34:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 35:
                                k += j[++k];
                                break;

                              case 36:
                                l[j[++k]] = "";
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 38:
                                l[j[++k]] = q;
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 40:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 42:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 43:
                                throw l[j[++k]];
                                break;

                              case 44:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 46:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 48:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 49:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 50:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 51:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;
                            }
                        }
                    } catch (r) {
                        r = r;
                        if (o.length > 0) {
                            g = k;
                            f = [];
                        }
                        q = r;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(r, l, f) : r;
                        }
                        k = o.pop();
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

__TENCENT_CHAOS_VM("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", false)(1051, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
    },
    get Set() {
        return "undefined" == typeof Set ? void 0 : Set;
    },
    set Set(_Set) {
        Set = _Set;
    }
}, [ "id", "name", "setStorageSync", void 0, "require", "validId", "module", "exports", null, "getStorageSync", "bookId", "pageId", "pages", "find", "read", "some", "book_id", "save", "rememberBook", "trim", "Set", "getStorageInfoSync", "keys", "filter", "has", "length", "removeStorageSync", "recentBook" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/utils/progress.js:";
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