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
function __decomp_instanceof(b, a) {
    if (null != a && "undefined" != typeof Symbol && a[Symbol.hasInstance]) {
        return !!a[Symbol.hasInstance](b);
    }
    return b instanceof a;
}

var b = function(a) {
    return a && "undefined" != typeof Symbol && a.constructor === Symbol ? "symbol" : typeof a;
};

var __TENCENT_CHAOS_VM = function() {
    var c = function c(b, d, e) {
        var a = [], f = 0;
        while (f++ < d) {
            a.push(b += e);
        }
        return a;
    };
    var e = function e(h) {
        var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split("");
        var f = String(h).replace(/[=]+$/, ""), j = f.length, b, a, c = 0, d = 0, g = [];
        for (;d < j; d++) {
            a = i[f.charCodeAt(d)];
            ~a && (b = c % 4 ? 64 * b + a : a, c++ % 4) ? g.push(255 & b >> (-2 * c & 6)) : 0;
        }
        return g;
    };
    var f = function f(a) {
        return a >> 1 ^ -(1 & a);
    };
    var d = function d(i) {
        var c = [];
        var g = new Int8Array(e(i));
        var j = g.length;
        var h = 0;
        while (j > h) {
            var a = g[h++];
            var b = 127 & a;
            if (a >= 0) {
                c.push(f(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 7;
            if (a >= 0) {
                c.push(f(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 14;
            if (a >= 0) {
                c.push(f(b));
                continue;
            }
            a = g[h++];
            b |= (127 & a) << 21;
            if (a >= 0) {
                c.push(f(b));
                continue;
            }
            a = g[h++];
            b |= a << 28;
            c.push(f(b));
        }
        return c;
    };
    var g = [];
    var h;
    var i = c(0, 43, 0).concat([ 62, 0, 62, 0, 63 ]).concat(c(51, 10, 1)).concat(c(0, 8, 0)).concat(c(0, 25, 1)).concat([ 0, 0, 0, 0, 63, 0 ]).concat(c(25, 26, 1));
    var j = d;
    return function i(e, f) {
        var k = j(e);
        var c, d;
        var c = function(e, f, i, j, l) {
            "use strict";
            return function u() {
                var n = [ i, j, f, this, arguments, u, k, 0 ];
                var q = void 0;
                var m = e;
                var r = [];
                var t, o, p, v;
                while (true) {
                    try {
                        while (true) {
                            switch (k[++m]) {
                              case 0:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]] === n[k[++m]];
                                n[k[++m]] = !n[k[++m]];
                                break;

                              case 1:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = Array(k[++m]);
                                n[k[++m]][k[++m]] = n[k[++m]];
                                break;

                              case 2:
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                n[k[++m]] = q;
                                return n[k[++m]];
                                break;

                              case 3:
                                n[k[++m]] = n[k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 4:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 5:
                                n[k[++m]] = new n[k[++m]](n[k[++m]], n[k[++m]]);
                                break;

                              case 6:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = "";
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                break;

                              case 7:
                                n[k[++m]] = q;
                                break;

                              case 8:
                                n[k[++m]] = n[k[++m]] < k[++m];
                                break;

                              case 9:
                                n[k[++m]] = k[++m];
                                break;

                              case 10:
                                r.pop();
                                break;

                              case 11:
                                n[k[++m]] = null;
                                break;

                              case 12:
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                break;

                              case 13:
                                n[k[++m]] = n[k[++m]] === k[++m];
                                break;

                              case 14:
                                n[k[++m]] = {};
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 15:
                                n[k[++m]] = n[k[++m]];
                                break;

                              case 16:
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]]);
                                break;

                              case 17:
                                n[k[++m]] = "";
                                break;

                              case 18:
                                n[k[++m]][k[++m]] = n[k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 19:
                                r.push(m + k[++m]);
                                break;

                              case 20:
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]], n[k[++m]]);
                                return n[k[++m]];
                                break;

                              case 21:
                                n[k[++m]] = n[k[++m]] - n[k[++m]];
                                break;

                              case 22:
                                n[k[++m]] = b(n[k[++m]]);
                                break;

                              case 23:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = n[k[++m]].apply(q, o);
                                break;

                              case 24:
                                n[k[++m]] = n[k[++m]] >= n[k[++m]];
                                break;

                              case 25:
                                n[k[++m]][k[++m]] = n[k[++m]];
                                break;

                              case 26:
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]], n[k[++m]]);
                                break;

                              case 27:
                                n[k[++m]] = n[k[++m]] + k[++m];
                                break;

                              case 28:
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]], n[k[++m]], n[k[++m]]);
                                break;

                              case 29:
                                n[k[++m]] = Array(k[++m]);
                                break;

                              case 30:
                                n[k[++m]] = n[k[++m]] <= k[++m];
                                break;

                              case 31:
                                n[k[++m]] = ++n[k[++m]];
                                break;

                              case 32:
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                break;

                              case 33:
                                n[k[++m]] = new n[k[++m]](n[k[++m]]);
                                break;

                              case 34:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]].call(n[k[++m]]);
                                break;

                              case 35:
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                break;

                              case 36:
                                n[k[++m]][k[++m]] = n[k[++m]];
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (w) {}
                                break;

                              case 37:
                                n[k[++m]] = k[++m];
                                n[k[++m]] = !n[k[++m]];
                                n[k[++m]][k[++m]] = n[k[++m]];
                                break;

                              case 38:
                                return n[k[++m]];
                                break;

                              case 39:
                                n[k[++m]] = n[k[++m]].call(q);
                                break;

                              case 40:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                m += n[k[++m]] ? k[++m] : k[++m, ++m];
                                break;

                              case 41:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]];
                                break;

                              case 42:
                                n[k[++m]] = n[k[++m]] > k[++m];
                                break;

                              case 43:
                                n[k[++m]] = {};
                                break;

                              case 44:
                                n[k[++m]] = false;
                                break;

                              case 45:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = c(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (x) {}
                                break;

                              case 46:
                                n[k[++m]] = -n[k[++m]];
                                break;

                              case 47:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]]);
                                break;

                              case 48:
                                m += k[++m];
                                break;

                              case 49:
                                n[k[++m]] = n[k[++m]] < n[k[++m]];
                                break;

                              case 50:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 51:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]], n[k[++m]], n[k[++m]]);
                                break;

                              case 52:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                break;

                              case 53:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (y) {}
                                n[k[++m]][k[++m]] = n[k[++m]];
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (z) {}
                                break;

                              case 54:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (A) {}
                                break;

                              case 55:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (B) {}
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                break;

                              case 56:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]]);
                                break;

                              case 57:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 58:
                                m += n[k[++m]] ? k[++m] : k[++m, ++m];
                                break;

                              case 59:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                break;

                              case 60:
                                n[k[++m]] = n[k[++m]] + n[k[++m]];
                                break;

                              case 61:
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 62:
                                n[k[++m]] = n[k[++m]];
                                n[k[++m]] = q;
                                return n[k[++m]];
                                break;

                              case 63:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 64:
                                n[k[++m]] = t;
                                break;

                              case 65:
                                n[k[++m]] = n[k[++m]] - 0;
                                break;

                              case 66:
                                n[k[++m]] = n[k[++m]] == n[k[++m]];
                                break;

                              case 67:
                                n[k[++m]] = Array(k[++m]);
                                n[k[++m]] = Array(k[++m]);
                                break;

                              case 68:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]]);
                                break;

                              case 69:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]], n[k[++m]]);
                                break;

                              case 70:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = true;
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                break;

                              case 71:
                                throw n[k[++m]];
                                break;

                              case 72:
                                n[k[++m]] = __decomp_instanceof(n[k[++m]], n[k[++m]]);
                                break;

                              case 73:
                                n[k[++m]] = n[k[++m]] in n[k[++m]];
                                break;

                              case 74:
                                n[k[++m]] = !n[k[++m]];
                                break;

                              case 75:
                                n[k[++m]] = n[k[++m]] === n[k[++m]];
                                break;

                              case 76:
                                n[k[++m]] = n[k[++m]] * n[k[++m]];
                                break;

                              case 77:
                                n[k[++m]] = true;
                                break;

                              case 78:
                                n[k[++m]] = k[++m] - n[k[++m]];
                                break;

                              case 79:
                                n[k[++m]] = n[k[++m]] / n[k[++m]];
                                break;
                            }
                        }
                    } catch (s) {
                        s = s;
                        if (r.length > 0) {
                            h = m;
                            g = [];
                        }
                        t = s;
                        g.push(m);
                        if (0 === r.length) {
                            throw l ? l(s, n, g) : s;
                        }
                        m = r.pop();
                        g.pop();
                    }
                }
            };
        };
        var d = function(e, f, i, j, l) {
            return function u() {
                var n = [ i, j, f, this, arguments, u, k, 0 ];
                var q = void 0;
                var m = e;
                var r = [];
                var t, o, p, v;
                while (true) {
                    try {
                        while (true) {
                            switch (k[++m]) {
                              case 0:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]] === n[k[++m]];
                                n[k[++m]] = !n[k[++m]];
                                break;

                              case 1:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = Array(k[++m]);
                                n[k[++m]][k[++m]] = n[k[++m]];
                                break;

                              case 2:
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                n[k[++m]] = q;
                                return n[k[++m]];
                                break;

                              case 3:
                                n[k[++m]] = n[k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 4:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 5:
                                n[k[++m]] = new n[k[++m]](n[k[++m]], n[k[++m]]);
                                break;

                              case 6:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = "";
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                break;

                              case 7:
                                n[k[++m]] = q;
                                break;

                              case 8:
                                n[k[++m]] = n[k[++m]] < k[++m];
                                break;

                              case 9:
                                n[k[++m]] = k[++m];
                                break;

                              case 10:
                                r.pop();
                                break;

                              case 11:
                                n[k[++m]] = null;
                                break;

                              case 12:
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                break;

                              case 13:
                                n[k[++m]] = n[k[++m]] === k[++m];
                                break;

                              case 14:
                                n[k[++m]] = {};
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 15:
                                n[k[++m]] = n[k[++m]];
                                break;

                              case 16:
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]]);
                                break;

                              case 17:
                                n[k[++m]] = "";
                                break;

                              case 18:
                                n[k[++m]][k[++m]] = n[k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 19:
                                r.push(m + k[++m]);
                                break;

                              case 20:
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]], n[k[++m]]);
                                return n[k[++m]];
                                break;

                              case 21:
                                n[k[++m]] = n[k[++m]] - n[k[++m]];
                                break;

                              case 22:
                                n[k[++m]] = b(n[k[++m]]);
                                break;

                              case 23:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = n[k[++m]].apply(q, o);
                                break;

                              case 24:
                                n[k[++m]] = n[k[++m]] >= n[k[++m]];
                                break;

                              case 25:
                                n[k[++m]][k[++m]] = n[k[++m]];
                                break;

                              case 26:
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]], n[k[++m]]);
                                break;

                              case 27:
                                n[k[++m]] = n[k[++m]] + k[++m];
                                break;

                              case 28:
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]], n[k[++m]], n[k[++m]]);
                                break;

                              case 29:
                                n[k[++m]] = Array(k[++m]);
                                break;

                              case 30:
                                n[k[++m]] = n[k[++m]] <= k[++m];
                                break;

                              case 31:
                                n[k[++m]] = ++n[k[++m]];
                                break;

                              case 32:
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                break;

                              case 33:
                                n[k[++m]] = new n[k[++m]](n[k[++m]]);
                                break;

                              case 34:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]].call(n[k[++m]]);
                                break;

                              case 35:
                                n[k[++m]] += String.fromCharCode(k[++m]);
                                break;

                              case 36:
                                n[k[++m]][k[++m]] = n[k[++m]];
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (w) {}
                                break;

                              case 37:
                                n[k[++m]] = k[++m];
                                n[k[++m]] = !n[k[++m]];
                                n[k[++m]][k[++m]] = n[k[++m]];
                                break;

                              case 38:
                                return n[k[++m]];
                                break;

                              case 39:
                                n[k[++m]] = n[k[++m]].call(q);
                                break;

                              case 40:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                m += n[k[++m]] ? k[++m] : k[++m, ++m];
                                break;

                              case 41:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]];
                                break;

                              case 42:
                                n[k[++m]] = n[k[++m]] > k[++m];
                                break;

                              case 43:
                                n[k[++m]] = {};
                                break;

                              case 44:
                                n[k[++m]] = false;
                                break;

                              case 45:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = c(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (x) {}
                                break;

                              case 46:
                                n[k[++m]] = -n[k[++m]];
                                break;

                              case 47:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]]);
                                break;

                              case 48:
                                m += k[++m];
                                break;

                              case 49:
                                n[k[++m]] = n[k[++m]] < n[k[++m]];
                                break;

                              case 50:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 51:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]], n[k[++m]], n[k[++m]]);
                                break;

                              case 52:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                break;

                              case 53:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (y) {}
                                n[k[++m]][k[++m]] = n[k[++m]];
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (z) {}
                                break;

                              case 54:
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (A) {}
                                break;

                              case 55:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                o = [];
                                for (p = k[++m]; p > 0; p--) o.push(n[k[++m]]);
                                n[k[++m]] = d(m + k[++m], o, i, j, l);
                                try {
                                    Object.defineProperty(n[k[m - 1]], "length", {
                                        value: k[++m],
                                        configurable: true,
                                        writable: false,
                                        enumerable: false
                                    });
                                } catch (B) {}
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                break;

                              case 56:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]]);
                                break;

                              case 57:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 58:
                                m += n[k[++m]] ? k[++m] : k[++m, ++m];
                                break;

                              case 59:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                break;

                              case 60:
                                n[k[++m]] = n[k[++m]] + n[k[++m]];
                                break;

                              case 61:
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 62:
                                n[k[++m]] = n[k[++m]];
                                n[k[++m]] = q;
                                return n[k[++m]];
                                break;

                              case 63:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]][k[++m]];
                                break;

                              case 64:
                                n[k[++m]] = t;
                                break;

                              case 65:
                                n[k[++m]] = n[k[++m]] - 0;
                                break;

                              case 66:
                                n[k[++m]] = n[k[++m]] == n[k[++m]];
                                break;

                              case 67:
                                n[k[++m]] = Array(k[++m]);
                                n[k[++m]] = Array(k[++m]);
                                break;

                              case 68:
                                n[k[++m]] = n[k[++m]][n[k[++m]]];
                                n[k[++m]] = n[k[++m]].call(q, n[k[++m]]);
                                break;

                              case 69:
                                n[k[++m]] = n[k[++m]].call(n[k[++m]], n[k[++m]], n[k[++m]]);
                                break;

                              case 70:
                                n[k[++m]] = n[k[++m]][k[++m]];
                                n[k[++m]] = true;
                                n[k[++m]][n[k[++m]]] = n[k[++m]];
                                break;

                              case 71:
                                throw n[k[++m]];
                                break;

                              case 72:
                                n[k[++m]] = __decomp_instanceof(n[k[++m]], n[k[++m]]);
                                break;

                              case 73:
                                n[k[++m]] = n[k[++m]] in n[k[++m]];
                                break;

                              case 74:
                                n[k[++m]] = !n[k[++m]];
                                break;

                              case 75:
                                n[k[++m]] = n[k[++m]] === n[k[++m]];
                                break;

                              case 76:
                                n[k[++m]] = n[k[++m]] * n[k[++m]];
                                break;

                              case 77:
                                n[k[++m]] = true;
                                break;

                              case 78:
                                n[k[++m]] = k[++m] - n[k[++m]];
                                break;

                              case 79:
                                n[k[++m]] = n[k[++m]] / n[k[++m]];
                                break;
                            }
                        }
                    } catch (s) {
                        s = s;
                        if (r.length > 0) {
                            h = m;
                            g = [];
                        }
                        t = s;
                        g.push(m);
                        if (0 === r.length) {
                            throw l ? l(s, n, g) : s;
                        }
                        m = r.pop();
                        g.pop();
                    }
                }
            };
        };
        return f ? c : d;
    };
}();



__TENCENT_CHAOS_VM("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", false)(4273, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get TypeError() {
        return "undefined" == typeof TypeError ? void 0 : TypeError;
    },
    set TypeError(_TypeError) {
        TypeError = _TypeError;
    },
    get Uint8Array() {
        return "undefined" == typeof Uint8Array ? void 0 : Uint8Array;
    },
    set Uint8Array(_Uint8Array) {
        Uint8Array = _Uint8Array;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get Date() {
        return "undefined" == typeof Date ? void 0 : Date;
    },
    set Date(_Date) {
        Date = _Date;
    },
    get setTimeout() {
        return "undefined" == typeof setTimeout ? void 0 : setTimeout;
    },
    set setTimeout(_setTimeout) {
        setTimeout = _setTimeout;
    },
    get clearTimeout() {
        return "undefined" == typeof clearTimeout ? void 0 : clearTimeout;
    },
    set clearTimeout(_clearTimeout) {
        clearTimeout = _clearTimeout;
    },
    get Promise() {
        return "undefined" == typeof Promise ? void 0 : Promise;
    },
    set Promise(_Promise) {
        Promise = _Promise;
    },
    get String() {
        return "undefined" == typeof String ? void 0 : String;
    },
    set String(_String) {
        String = _String;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    }
}, [ "enumerable", false, "configurable", true, "writable", "Object", "defineProperty", "key", "length", void 0, "prototype", "value", null, "keys", "getOwnPropertySymbols", "concat", "filter", "getOwnPropertyDescriptor", "forEach", "TypeError", "Uint8Array", "charCodeAt", "wx", "arrayBufferToBase64", "buffer", "points", "Math", "hypot", "x", "y", "path", "id", "getLength", "map", "join", "median", "opacity", .01, "strokes", "displayPortion", .9999, "encode", "Date", "now", "onFrame", "onLoadCharDataError", "shapes", "positioner", "max", "setTimeout", "width", "height", "xOffset", "yOffset", "scale", "character", "outline", "options", "outlineColor", "main", "strokeColor", "highlight", "highlightColor", "clearTimeout", "HanziWriterRenderer", "start", "addPointerStartListener", "move", "addPointerMoveListener", "end", "addPointerEndListener", "createRenderTarget", "rendererOverride", "setCharacter", "quiz", "showHintAfterMisses", .8, "strokeHighlightSpeed", "highlightOnComplete", "drawingFadeDuration", "strokeFadeDuration", "preventDefault", "getPoint", "checkStroke", "Promise", "resolve", "animateCharacter", "animateStroke", "hideCharacter", "fail", "cancelQuiz", "_loadingManager", "loadingFailed", "_renderState", "cancelAll", "_hanziWriterRenderer", "destroy", "require", "String", "replace", "RegExp", "r", "g", "b", "a", "round", "module", "exports", "page", "setData", "studyStrokeImage", "createStudyWriter", "createImageWriter", "inkImage", "writerSize" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/utils/study-writer.js:";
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