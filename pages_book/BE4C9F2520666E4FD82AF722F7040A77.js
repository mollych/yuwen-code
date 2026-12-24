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
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 2:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 3:
                                k[i[++j]] = n;
                                break;

                              case 4:
                                return k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = new k[i[++j]]();
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 10:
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

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 13:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 14:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = q;
                                break;

                              case 17:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 18:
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

                              case 19:
                                k[i[++j]] = !k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 21:
                                j += i[++j];
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 23:
                                o.push(j + i[++j]);
                                break;

                              case 24:
                                o.pop();
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 29:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = new k[i[++j]](k[i[++j]]);
                                break;

                              case 31:
                                k[i[++j]] = null;
                                break;

                              case 32:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 36:
                                k[i[++j]] = {};
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]] == k[i[++j]];
                                break;

                              case 38:
                                throw k[i[++j]];
                                break;

                              case 39:
                                k[i[++j]] = i[++j];
                                break;

                              case 40:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 41:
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

__TENCENT_CHAOS_VM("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", false)(1392, [], {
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
    get Error() {
        return "undefined" == typeof Error ? void 0 : Error;
    },
    set Error(_Error) {
        Error = _Error;
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise;
    },
    set Promise(_Promise) {
        Promise = _Promise;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ "get", "noAuth", "then", "code", null, "data", "Error", void 0, "length", "Promise", "reject", "require", "createStudyCache", "validId", "wx", "storage", "crypto", "reading_id", "rawResponse", "fetchRaw", "module", "exports", "books", "book", "page", "study", "load", "reading", "matchBooks", "matchUnits", "matchEntries" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/utils/api.js:";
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