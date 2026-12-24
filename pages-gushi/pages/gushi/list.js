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
                var m = void 0;
                var j = b;
                var l = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                throw k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 3:
                                j += i[++j];
                                break;

                              case 4:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(m);
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 8:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                return k[i[++j]];
                                break;

                              case 9:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 10:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 13:
                                k[i[++j]] = {};
                                break;

                              case 14:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 16:
                                k[i[++j]] = m;
                                break;

                              case 17:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 19:
                                l.push(j + i[++j]);
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 21:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 23:
                                k[i[++j]] = i[++j];
                                break;

                              case 24:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 25:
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
                                break;

                              case 26:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 27:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 29:
                                k[i[++j]] = "";
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 31:
                                k[i[++j]] = q;
                                break;

                              case 32:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 33:
                                l.pop();
                                break;

                              case 34:
                                k[i[++j]] = m;
                                return k[i[++j]];
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (l.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === l.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = l.pop();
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

__TENCENT_CHAOS_VM("Nl4eAho6PBReHjweAhwUXh48HgIeMDwANF4ePAbICy5SAEASUhgyLABeMhIcXqoLVx40Mh44FhowNBQgKBYWAkg6NBAgFjQgPEYILAQAQEAKGDwCEB5GPCxYHgAcWMwD9AMcXKQNgQE6HgZrPiQAJBAQFCoQJCAIADYQHAImGBYCJhIgHBQQHBISAigYKAIoHCASFBASHBwCKhgiAioSIBwUEBwSFAIsGBICLCogEhwqf5gJJBYIACQSBAA2FB4CKjoYKhie8AIYzO0CGMjPAioYrq8EGNLkAhjS5AIIGIb7AxQUHhgYAkA6HioeXh7gAR7CASoezgEeygEe5gEqHloezgEe6gEqHuYBHtABHtIBKh5eHuABHsIBKh7OAR7KAR7mASoeXh7OAR7qASoe5gEe0AEe0gEqHl4ezgEe6gEqHuYBHtABHtIBKh5+HswBHugBCB56JBwSABggAjwiHCAYIAI+HCIgKCAeHBAUGCAULh4ABDxGHiAeAlg8HhZYWBxYzgjABhxYxgi4BhgeLABcHkgcXKAJhQUkLgQAQCoKNiAcAio6IioimNICIrruAiK67gIqIoC4AiLutQQizO0CDCLIzwIirq8EFCAcIigCRjoiKiLSASLcASLIASoiygEi8AEiehgcAiImIhwYNAIOFAY0GDQCCBYUNDo0KjRMNMwBNOgBCDR6DjAmIhY0GCQCIhowHBgyAkQyADIkHC4AGDQCPBYcNBg0Aj4eFjQcHukGgwa6As4BugJq9gJeKhDYAizCAbIDrgGSATAQADAcACarBkIGAhgkAgAkACQKIiQSEAAiGCICAiIAIjokKiRcJFwkXiokXCRcJF4qJIwBJIQBJGgqJIQBJGwkggEqJGokbCRkKiRgJGwkbCokbCSKASRoKiSMASRyJIgBKiRkJIgBJGAqJGQkaiRiKiSEASSKASRqKiSGASSMASRyKiRuJG4kXAwk1AEk5gEeGCIkQBIYGBgCBCQSGBIcACQYJAIGJAAkNhgiAg42HiACCC4WABQeIBYWAgo6IBQeFiAgAgwwFgA0HiAWFBgiHh4CLjICHCLxCQAUGB4iIgI6MgAe7gMCFBgiHh4CQjICECLVCAIUGB4iIgJKMgIQHoEGADQYIh4eGiQYRBgYGkoGmgIiKiq0vQIqmtACEBAUKhBAKl4YPAIgHgY8NjxaAggUPFoSWgIKOkQYPgIiIkQ+GCYCHDoqJjomKibo+QImzvoDJkAMJu4CJkAOLiJEOiYYTAIiJi4+GD4CGjoqPjg+Ji46FDxaPj4CDBhaAh46KloYWgIkJjpaMgBa7QsCOC4mOlo0PD4uOBQeBjxEPDwuHgAESkYeBgJAOEoYHgIUHgAeGDwCFlo4PB48HlpASDwYPAIUPAA8GFoCGB48WjhcHjxIHFypCZ8NQFJIQBJSGDIsAF4yEhxe+wL9DiQcCABAGAoYFgIwHhwWGBYCMhIeFhgWAiYeEhZAEB4YHgI0HgAeGBYCNhIeFjYWKAI4OioqKl4q4AEqwgEqKs4BKsoBKuYBKipaKs4BKuoBKirmASrQASrSASoqXirgASrCASoqzgEqygEq5gEqKl4qzgEq6gEqKuYBKtABKtIBKipeKtIBKtwBKirMASreASp+KirSASrIASp6KBoqEDQWKBo4IhIeFkQWFg==", false)(500, [], {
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
}, [ "getApp", "require", "grades", "Page", "gradeIndex", "gradeLabel", "poemList", "data", "length", void 0, "Number", "index", "isInteger", "name", "numText", "poems", "setData", "concat", "map", "id", "num", "title", "author", "onLoad", "currentTarget", "dataset", "wx", "navigateTo", "url", "toPoem", "globalData", "token", "path", "onShareAppMessage", "encodeURIComponent", "query", "imageUrl", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-gushi/pages/gushi/list.js:";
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