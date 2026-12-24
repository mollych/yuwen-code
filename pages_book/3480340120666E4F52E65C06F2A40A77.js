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
                                l[j[++k]] = null;
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 2:
                                return l[j[++k]];
                                break;

                              case 3:
                                p.push(k + j[++k]);
                                break;

                              case 4:
                                l[j[++k]] = j[++k];
                                break;

                              case 5:
                                l[j[++k]] = "";
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 7:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 9:
                                throw l[j[++k]];
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]] / l[j[++k]];
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]]);
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 13:
                                l[j[++k]] = l[j[++k]] * l[j[++k]];
                                break;

                              case 14:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 15:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 16:
                                l[j[++k]] = ++l[j[++k]];
                                break;

                              case 17:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]] === j[++k];
                                break;

                              case 19:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 20:
                                l[j[++k]] = l[j[++k]].call(o);
                                break;

                              case 21:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]]);
                                break;

                              case 22:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 23:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 24:
                                l[j[++k]] = {};
                                break;

                              case 25:
                                p.pop();
                                break;

                              case 26:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 27:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 28:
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

                              case 29:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 30:
                                l[j[++k]] = Array(j[++k]);
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 31:
                                l[j[++k]] = l[j[++k]] in l[j[++k]];
                                break;

                              case 32:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = l[j[++k]].call(o, l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 34:
                                l[j[++k]] = !l[j[++k]];
                                break;

                              case 35:
                                l[j[++k]] = o;
                                return l[j[++k]];
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 37:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 38:
                                l[j[++k]] = false;
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]] < l[j[++k]];
                                break;

                              case 40:
                                l[j[++k]] = l[j[++k]] + l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 44:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 45:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 46:
                                l[j[++k]] = null;
                                break;

                              case 47:
                                l[j[++k]] = l[j[++k]] - j[++k];
                                break;

                              case 48:
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 49:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 50:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 51:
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

                              case 52:
                                k += j[++k];
                                break;

                              case 53:
                                l[j[++k]] = r;
                                break;

                              case 54:
                                l[j[++k]] = l[j[++k]] - 0;
                                break;

                              case 55:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 56:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 57:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 58:
                                l[j[++k]] = l[j[++k]] - l[j[++k]];
                                break;

                              case 59:
                                l[j[++k]] = true;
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

__TENCENT_CHAOS_VM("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", false)(1387, [], {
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
    get Math() {
        return "undefined" == typeof Math ? void 0 : Math;
    },
    set Math(_Math) {
        Math = _Math;
    },
    get Number() {
        return "undefined" == typeof Number ? void 0 : Number;
    },
    set Number(_Number) {
        Number = _Number;
    },
    get undefined() {
        return;
    },
    set undefined(_undefined) {
        undefined = _undefined;
    },
    get Symbol() {
        return "undefined" == typeof Symbol ? void 0 : Symbol;
    },
    set Symbol(_Symbol) {
        Symbol = _Symbol;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    }
}, [ null, "Object", "keys", "getOwnPropertySymbols", "concat", "filter", "getOwnPropertyDescriptor", "enumerable", void 0, "forEach", "length", "defineProperty", "value", true, "configurable", "writable", "rect", "left", "top", "width", "height", "Math", "round", "clientX", "clientY", "points", "Number", "isFinite", "x", "y", "push", "path", "studyPen", false, "undefined", "pending", "Symbol", "iterator", "next", "done", "return", "ended", "setData", "studyInk", "studyWriter", "checkStroke", "require", "inkImage", "writerSize", "module", "exports", "studyMediaActive", "studyMediaVersion", "mountStudyMedia", "resetStudyMedia", "startStudyWriting", "data", "studyWriting", "exitStudyWriting", "message", "quiz", "strokeNum", "missed", "onMistake", "drawnPath", "strokesRemaining", "pathString", "onCorrectStroke", "join", "compare", "onComplete", "initStudyWriting", "toggleStudyComparison", "touches", "identifier", "id", "wx", "createSelectorQuery", "in", "select", "boundingClientRect", "exec", "studyPenStart", "find", "studyPenMove", "changedTouches", "studyPenEnd", "studyPenCancel" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/utils/study-handwriting.js:";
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