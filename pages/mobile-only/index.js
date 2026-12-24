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
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = r;
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = {};
                                break;

                              case 3:
                                return l[j[++k]];
                                break;

                              case 4:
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
                                } catch (u) {}
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 5:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 6:
                                l[j[++k]] = j[++k];
                                l[j[++k]] = !l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 8:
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

                              case 9:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]].call(p);
                                break;

                              case 11:
                                o.pop();
                                break;

                              case 12:
                                o.push(k + j[++k]);
                                break;

                              case 13:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 14:
                                throw l[j[++k]];
                                break;

                              case 15:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 16:
                                l[j[++k]] = p;
                                return l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = p;
                                break;

                              case 18:
                                l[j[++k]] = {};
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 20:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 21:
                                l[j[++k]] = "";
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 25:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(p, l[j[++k]]);
                                break;

                              case 28:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 29:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (o.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === o.length) {
                            throw i ? i(q, l, f) : q;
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

__TENCENT_CHAOS_VM("BCICDiQGIiIAIAICDCYAGCYiIBgAGAIEKiAaIMwBIOoBINwBGiDGASDoASDSATgg3gE4INwBNCYCECYAJigCEiYQJigKKBAwECAoIiIYEBwkBiIaBho0IgIQIgAiJAIUOhAiJCQYAhYqKBooXijgASjCARoozgEoygEo5gEaKF4o0gEo3AEaKMgBKMoBKPABGiheKNIBKNwBGijIASjKASjwASIkGCgcECIkGgYaGPoCBBICABIAEhoAFAIGJCAAEAICDBYCGBYgEBgAGAIEDhAWEiAYEBIaFCAIIAIaABSiAgAaIBQIFAIeACDMAgAaFCAIIAIiABRSABogFDYeEhoWIBoaNCICECIAIh4CHCYSIh4sFBIiIBYWHhQrBiAWFigmAC4WCjImAAY0EgIGIgYSEgIEJiQiEh4k3AFkKh4aHswBHuoBHtwBGh7GAR7oAR7SATge3gE4HtwBNBwCEBwAHCICHCYSHCIKIhIwFB4iHhTHAZUBIBgYAhocGi4eCgAkAggmJAAkFCIkNCQCCiAiJCQCDCYiICQeIusFzwQuEAo0HgIGHAYeHgICJhQcHh4UzwGVAjQSAhASABIiAhI6HhIiIiACIBACJho2ACIiIBokHhIiGAYYnAGkAQYq4AEUrAIO7gKUAcQCPsQB4gIAEgQAABoSAAQYAg4QGhgYABQCBAwgAhYgGBQWPBYQGhgGFg==", false)(150, [], {
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ "Page", "blocked", "canExit", "data", "getApp", "globalData", "desktopBlocked", "setData", "wx", "exitMiniProgram", "switchTab", "url", void 0, "onLoad", "hideHomeButton", "onShow", "fail", "exit" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/mobile-only/index.js:";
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