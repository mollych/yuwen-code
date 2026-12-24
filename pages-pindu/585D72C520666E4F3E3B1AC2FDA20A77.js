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
                var o = void 0;
                var k = c;
                var p = [];
                var r, m, n, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 3:
                                l[j[++k]] = "";
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 4:
                                l[j[++k]] = new l[j[++k]](l[j[++k]]);
                                break;

                              case 5:
                                p.pop();
                                break;

                              case 6:
                                throw l[j[++k]];
                                break;

                              case 7:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 9:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = "";
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = true;
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 13:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 14:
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
                                break;

                              case 15:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 16:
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
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                return l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = -l[j[++k]];
                                break;

                              case 19:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 20:
                                p.push(k + j[++k]);
                                break;

                              case 21:
                                l[j[++k]] = o;
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = null;
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 23:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                return l[j[++k]];
                                break;

                              case 25:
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
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 26:
                                l[j[++k]] = j[++k];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]] in l[j[++k]];
                                break;

                              case 28:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 29:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 30:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]] > l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                l[j[++k]] = l[j[++k]] === j[++k];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 34:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 37:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 38:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 40:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 41:
                                l[j[++k]] = r;
                                break;

                              case 42:
                                l[j[++k]] = {};
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 44:
                                k += j[++k];
                                break;

                              case 45:
                                l[j[++k]] = null;
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 46:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = {};
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 49:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 50:
                                l[j[++k]][j[++k]] = l[j[++k]];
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
                                } catch (x) {}
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 51:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 52:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 53:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 55:
                                return l[j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (p.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
                        f.push(k);
                        if (0 === p.length) {
                            throw i ? i(q, l, f) : q;
                        }
                        k = p.pop();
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

__TENCENT_CHAOS_VM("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", false)(89, [], {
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
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    },
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get Symbol() {
        return "undefined" == typeof Symbol ? void 0 : Symbol;
    },
    set Symbol(_Symbol) {
        Symbol = _Symbol;
    },
    get TypeError() {
        return "undefined" == typeof TypeError ? void 0 : TypeError;
    },
    set TypeError(_TypeError) {
        TypeError = _TypeError;
    },
    get RegExp() {
        return "undefined" == typeof RegExp ? void 0 : RegExp;
    },
    set RegExp(_RegExp) {
        RegExp = _RegExp;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    }
}, [ "Array", "isArray", void 0, "Object", "defineProperty", "value", true, "enumerable", "configurable", "writable", "Symbol", "iterator", null, "from", "TypeError", "keys", "getOwnPropertySymbols", "concat", "filter", "getOwnPropertyDescriptor", "forEach", "length", "prototype", "toString", "call", "slice", "constructor", "name", "RegExp", "test", "map", "word", "readingId", "pinyin", "mp3", "require", "basic", "getReading", "resolveAudio", "module", "exports", "getLessonQuestions", "Number", "reduce", "readingIds", "desc", "splice", "getLessonGrid" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-pindu/data/lesson-resources.js:";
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