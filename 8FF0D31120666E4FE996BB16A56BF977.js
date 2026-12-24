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
        var a = function a(b, c, d, g, h) {
            return function o() {
                var j = [ d, g, c, this, arguments, o, i, 0 ];
                var l = void 0;
                var a = b;
                var k = [];
                var n, p, q, r;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++a]) {
                              case 0:
                                j[i[++a]] = j[i[++a]].call(l);
                                break;

                              case 1:
                                throw j[i[++a]];
                                break;

                              case 2:
                                j[i[++a]] = j[i[++a]];
                                break;

                              case 3:
                                j[i[++a]] = l;
                                break;

                              case 4:
                                return j[i[++a]];
                                break;

                              case 5:
                                j[i[++a]] = j[i[++a]][i[++a]];
                                j[i[++a]] = j[i[++a]][j[i[++a]]];
                                break;

                              case 6:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                break;

                              case 7:
                                j[i[++a]] = {};
                                break;

                              case 8:
                                j[i[++a]] = "";
                                break;

                              case 9:
                                j[i[++a]][j[i[++a]]] = j[i[++a]];
                                break;

                              case 10:
                                a += i[++a];
                                break;

                              case 11:
                                k.pop();
                                break;

                              case 12:
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                j[i[++a]] += String.fromCharCode(i[++a]);
                                break;

                              case 13:
                                j[i[++a]] = j[i[++a]][i[++a]];
                                break;

                              case 14:
                                j[i[++a]] = n;
                                break;

                              case 15:
                                j[i[++a]] = j[i[++a]].call(l, j[i[++a]]);
                                break;

                              case 16:
                                k.push(a + i[++a]);
                                break;
                            }
                        }
                    } catch (m) {
                        m = m;
                        if (k.length > 0) {
                            f = a;
                            e = [];
                        }
                        n = m;
                        e.push(a);
                        if (0 === k.length) {
                            throw h ? h(m, j, e) : m;
                        }
                        a = k.pop();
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

__TENCENT_CHAOS_VM("IMYDChoCABoAGhAeGB5gHmIeZBgehgEehAEeZhgeiAEeah5kGB5gHmwebBgebB6KAR5oGB6MAR5sHm4YHmgeggEeiAEYHoQBHogBHmQYHooBHoYBHmoYHoQBHowBHnIYHm4ebh5cDB7UAQwe5gEeEBoeBCwQChACAh4sEAQSHgoeAgQQLB4EJBAAEBIeHiQQBBQeDh4aEAIIChoCBhwUGhIeEBwaHAIKEBAYEIQBEMoBEMIBGBDkARDKARDkAQwQQBIeHBAaEAIOChwCDBoUHBIeEBoEMB4WFAIKHgIQHgAeGhoCEhIeGjAGGggaugKSA5wD7AKgA05KpgGWAWLmAxqSARweAh4=", false)(-1, [], {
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
    }
}, [ "require", "getMiniProgramEnvVersion", "resolveRuntimeEnvConfig", "ApiUrl", "httpsUrl", "tokenPrefix", "ConfigVersion", "configVersion", "module", "exports", void 0 ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG config/index.js:";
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

// __DECOMP_FIX__: develop 环境本地接口地址不可用，统一指向线上服务
module.exports.httpsUrl = "https://pinyin.nbuu.net/api";
