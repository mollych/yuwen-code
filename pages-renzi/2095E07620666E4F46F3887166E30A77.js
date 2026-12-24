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
                var r = void 0;
                var k = c;
                var m = [];
                var n, o, p, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]].call(r, l[j[++k]]);
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 3:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 4:
                                l[j[++k]] = l[j[++k]] * l[j[++k]];
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                m.pop();
                                break;

                              case 7:
                                k += j[++k];
                                break;

                              case 8:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 9:
                                l[j[++k]] = j[++k];
                                break;

                              case 10:
                                l[j[++k]] = r;
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]] < j[++k];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]] <= j[++k];
                                break;

                              case 13:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 15:
                                l[j[++k]] = "";
                                break;

                              case 16:
                                l[j[++k]] = n;
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 19:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 20:
                                return l[j[++k]];
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]] > l[j[++k]];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 23:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 24:
                                o = [];
                                for (p = j[++k]; p > 0; p--) o.push(l[j[++k]]);
                                l[j[++k]] = b(k + j[++k], o, e, h, i);
                                try {
                                    Object.defineProperty(l[j[k - 1]], "length", {
                                        value: j[++k],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (u) {}
                                break;

                              case 25:
                                l[j[++k]] = null;
                                break;

                              case 26:
                                m.push(k + j[++k]);
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] = n;
                                l[j[++k]] = l[j[++k]];
                                m.push(k + j[++k]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 31:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 32:
                                l[j[++k]] = a(l[j[++k]]);
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]];
                                m.push(k + j[++k]);
                                break;

                              case 34:
                                throw l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = {};
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 38:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (m.length > 0) {
                            g = k;
                            f = [];
                        }
                        n = q;
                        f.push(k);
                        if (0 === m.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = m.pop();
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

__TENCENT_CHAOS_VM("OCgSKHoyKCgoBhoCFBQoGgAuFCYupggGHhQ+FOYBFOgBFOQBPhTSARTcARTOAQYaAhYWKBpAGhYuFBouLiYu2AfoATgcIhy4ASgYIChEKDogCAAkCh4oPijmASjoASjkAT4o0gEo3AEozgFAHiAaKB4aGiYatAWmBzJOKE5CGChnBhICBBIAEgIcEhgoHCYuvgfGByYu3AYGTBQCHhooFBQCHCwWKBQqLhoWJi5f8AIgHEQczALIAdoCErgD8gH4ArIBugGKA0CmAkgGGgIWFCgaAC4UJi5znAQ6GggAJgoyHDwSHBomEvQDPgpMCAA6QAQAMAoKGkAAAhQaTEooFAAuKCYu2AQgBhICDhIAEgIoEhoOiwIeFD4U5gEU6AEU5AE+FNIBFNwBFM4BBhoCFBYoGkAaFi4UGi4uJi6yBJEETBICChIAEhQCDEgYChYCEDAAEN0BAhoYFhBGEAISFhwAGhgQFgoWAiowAhwQ7wECGhgWEBoSFBgUGCgYTBYCIBYAFhoCIiwUFhpIGkgsChwCKEwSAiQSABIYAiYsUhIYTBgCHiQoGBgCHCw2KBgiGCQ2EjbIAQgkGDY2NlISJBosHDYEThQWGigsKE5MLAIYLAAsGgIaHBYsGhoCHhQoGjYaFiwUAC4aJi71BKQCKCAeKA6vBUwUAhgUABQaAhocFhQaGgIcLCgaNhoWFCwALhomLvYB/gEmLskF0AE4HhYejgE02wdMHgIAHgAeKAICHBoeKCgCBCgAKAIsKCA2KBoeLCgoJi44iwguHAA0sgEwABKpBwIQHAASDA6ZBCYuzwa/ASYuCfkFJi4JqQgmLpEHwQMgKEQoNJ8BTBoCABoAGh4CAiQoGh4eKBogKB4GGgIeFCgaFi4UACYuU6kHJi7xAf0CBhoCHCwoGhguLAAmLo8CmwMgEkQS", false)(529, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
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
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    }
}, [ "JSON", "parse", "decodeURIComponent", null, void 0, "module", "exports", "String", "decodeShareValue", "readShareJSON", "practiceType", "practiceTitle", "Number", "isInteger", "totalCount", "correctCount", "Object", "assign", "Math", "round", "correctRate", "readPracticeResult" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-renzi/utils/share-data.js:";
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