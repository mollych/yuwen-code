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
                var n = void 0;
                var k = c;
                var m = [];
                var r, o, p, t;
                while (true) {
                    try {
                        while (true) {
                            switch (j[++k]) {
                              case 0:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 1:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 2:
                                l[j[++k]] = n;
                                break;

                              case 3:
                                l[j[++k]][j[++k]] = l[j[++k]];
                                break;

                              case 4:
                                m.push(k + j[++k]);
                                break;

                              case 5:
                                l[j[++k]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 6:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 7:
                                l[j[++k]] = l[j[++k]] === l[j[++k]];
                                break;

                              case 8:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 9:
                                m.pop();
                                break;

                              case 10:
                                l[j[++k]] = l[j[++k]].call(n, l[j[++k]], l[j[++k]]);
                                break;

                              case 11:
                                l[j[++k]] = l[j[++k]];
                                break;

                              case 12:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][l[j[++k]]];
                                break;

                              case 13:
                                l[j[++k]] = j[++k];
                                break;

                              case 14:
                                l[j[++k]] = {};
                                break;

                              case 15:
                                l[j[++k]] = l[j[++k]] + j[++k];
                                break;

                              case 16:
                                l[j[++k]] = a(l[j[++k]]);
                                break;

                              case 17:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                break;

                              case 18:
                                l[j[++k]] = l[j[++k]].call(n);
                                break;

                              case 19:
                                l[j[++k]] = null;
                                break;

                              case 20:
                                l[j[++k]] = {};
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = j[++k];
                                break;

                              case 21:
                                k += j[++k];
                                break;

                              case 22:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                break;

                              case 23:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]]);
                                break;

                              case 24:
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 25:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 26:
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

                              case 27:
                                throw l[j[++k]];
                                break;

                              case 28:
                                l[j[++k]] = l[j[++k]] > l[j[++k]];
                                break;

                              case 29:
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 30:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 31:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 32:
                                l[j[++k]][l[j[++k]]] = l[j[++k]];
                                l[j[++k]] = l[j[++k]][j[++k]];
                                break;

                              case 33:
                                l[j[++k]] = "";
                                break;

                              case 34:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]]);
                                break;

                              case 35:
                                l[j[++k]] = Array(j[++k]);
                                break;

                              case 36:
                                l[j[++k]] = l[j[++k]].call(l[j[++k]], l[j[++k]], l[j[++k]]);
                                break;

                              case 37:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                break;

                              case 38:
                                l[j[++k]] += String.fromCharCode(j[++k]);
                                return l[j[++k]];
                                break;

                              case 39:
                                l[j[++k]] = l[j[++k]] == l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 40:
                                return l[j[++k]];
                                break;

                              case 41:
                                l[j[++k]] = r;
                                break;

                              case 42:
                                l[j[++k]] = l[j[++k]].call(n, l[j[++k]]);
                                break;

                              case 43:
                                l[j[++k]] = l[j[++k]];
                                k += l[j[++k]] ? j[++k] : j[++k, ++k];
                                break;

                              case 44:
                                l[j[++k]] = !l[j[++k]];
                                break;
                            }
                        }
                    } catch (q) {
                        q = q;
                        if (m.length > 0) {
                            g = k;
                            f = [];
                        }
                        r = q;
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

__TENCENT_CHAOS_VM("OhjCCLwNADAIAEYcAFYYCjAG3B4YPAI2PAA8GD4COCg8Phg+AjoaMD4uPig8Gjo+8gSqDjowhgfyCQA4KAAkMjg6MpwGhAgAFggAACAEABgcAiYcABwYGAIoJBwYQhBKELYBEOYBEN4BShDqARDcARDIAUoQugEQQBDm3wRKEJCVAxDakgMQ/JQDPBDi5AIQyrQEACYgAFYSFhLGAvgKQipKKuYBKsoBKtgBSirKASrGASroAUoqrgEq3gEq5AFMKsgBKgYcADYcGgA8AjJAGjwqPAI0GCgCQj4UKDQCHCiaCgQaLgBIOD4UKC4iGjw4UBoYFAIAFAAUGCgCAiwUKAAoGgAuFiwUKBYgFkIWDhgWIDoY0wOUBToe8AJJABQIAEYgAAYgABQwHAgCIgQAFCIAGCwgABgULDoYnAaICPIBGOoCLO4B1APmAoQCrAJWQKwBxgEsBLQCGBgCKhIWGAwiJBwQJhIEHlAeEBoEACIKQhZKFuoBFtwBFsgBShbKARbMARbSAUoW3AEWygEWyAEYKAIAKAAoIBQoTh4WFB7hAaoYBDhQOBg+AjoaMD4YPgI8LBo+KpICQhhKGMwBGOoBGNwBShjGARjoARjSATwY3gEY3AEYFAIAFAAUGCwCIDIULCAsMiwwGCxYMDA6MKABjAQaKABYFChQFCg2GAIyJgBANhgmGAI0IjYYJhYUNlYcGhziBsQXNAI8MrcDBBQ4MjY+ViI4ItAC3gdSIjYiGBoCPkIwGhYUQhhGAkA2MEY6NqcF6BYmLFAsHiQaAlAkFiosGD4CNj4APhgaAjgoPhoYGgI+PDAaLhooPjw6GnnMAzoiT3ZQGAAgCAAQGggCKApWNiA2igGFAiYWThgWIBgvygQEMlAyQipKKtIBKtwBKsYBSireASrkASrkAUoqygEqxgEq6AFQKhYkGlAkUjIWQjIIygUSGDQCLiYiNEQUJiIEFlAWFhQ2VhwaHPYD2BQIQRg4AiwyIjhEKjIiEhg0Ai4mIjREFCYiBBZQFgAYIgAYLCAAFBgsUBQYLAIALAAsGBgCIDIsGEQYMiwKHhgYAiIWMhwiHhgcGBgCJCweGDQCIBipCgIuMiweGAAYIgAQLCAAMh4iGCweFjIeUDJCKkoqxgEq3gEq5AFKKuQBKsoBKsYBTCroASpGQgAWFEIYRgJANjBGOjblCaoSQhRKFOoBFNwBFMgBShTKARTMARTSAUoU3AEUygEUyAEYLAIALAAsIBgsTjAUGDCPDIMHDCIkHBAmEgQeUB4wGggAFAgCEgQAGCYSABgmFBYeGFYiHiIg+wQYFgIGFgAWVBgWIFAYGBgCRCIeGDoi+QWzBBY4HBgYAjImOBgYOgIyLhQYOBgmLjoYvwIGGBgCNC44GBg0AjQmFBg4GC4mOhjDBcMMRhAARhwARhIARiQACLEHNAIcIokKAAYQACISKhwaLAAqjwcEFlAWUjI2MkIiSiLGASLQASLKAUoi3AEizgEi8gFKIuoBInQi0AFKIt4BItoBIsoBSiJaIuYBIt4BSiLqASLcASLIAUoiWiLmASLuAUoi0gEi6AEixgE+ItABBhwAIhwiABgCCkIUShReFOABFMIBShTOARTKARTmAUoUWhTGARTQAUoUygEU3AEUzgFKFPIBFOoBFF5KFNoBFOABFGZKFF4UxAEU6AFKFNwBFIYBFNgBShTSARTGARTWAUoUXBTaARTgATIUZiIYFBQCDEIYShheGOABGMIBShjOARjKARjmAUoYWhjGARjQAUoYygEY3AEYzgFKGPIBGOoBGF5KGNoBGOABGGZKGF4YxgEY0AFKGMIBGNwBGM4BShjKARiEARjeAUoY8AEYXBjaAT4Y4AEyGGYiFBgYAg5CFEoUXhTgARTCAUoUzgEUygEU5gFKFFoUxgEU0AFKFMoBFNwBFM4BShTyARTqARReShTaARTgARRmShReFMYBFN4BShTkARTkARTKAUoUxgEU6AEUXEoU2gEU4AEUZkAiGBQUAhBCGEoYXhjgARjCAUoYzgEYygEY5gFKGFoYxgEY0AFKGMoBGNwBGM4BShjyARjqARheShjaARjgARhmShheGMwBGNIBShjcARjSARjmAUoY0AEYXBjaAT4Y4AEyGGYiFBgYAhJCFEoUXhTgARTCAUoUzgEUygEU5gFKFFoUxgEU0AFKFMoBFNwBFM4BShTyARTqARReShTaARTgARRmShReFM4BFMIBShTaARTKARSoAUoU0gEU4AEUXEoU2gEU4AEUZkAiGBQUAhRCGEoYXhjgARjCAUoYzgEYygEY5gFKGFoYxgEY0AFKGMoBGNwBGM4BShjyARjqARheShjaARjgARhmShheGM4BGMoBShjoARiKARjcAUoYygEY5AEYzgFKGPIBGFwY2gE+GOABMhhmIhQYGAIWQhRKFF4U4AEUwgFKFM4BFMoBFOYBShRaFMYBFNABShTKARTcARTOAUoU8gEU6gEUXkoU2gEU4AEUZkoUXhTSARTcAUoUxgEU3gEU5AFKFOQBFMoBFMYBShToARRcFNoBPhTgATIUZiIYFBQCGEIYShheGOABGMIBShjOARjKARjmAUoYWhjGARjQAUoYygEY3AEYzgFKGPIBGOoBGF5KGNoBGOABGGZKGF4Y2AEYygFKGOwBGMoBGNgBShiqARjgARhcShjaARjgARhmQCIUGBgCGkIUShReFOABFMIBShTOARTKARTmAUoUWhTGARTQAUoUygEU3AEUzgFKFPIBFOoBFF5KFNoBFOABFGZKFF4U5gEUygFKFNgBFMoBFMYBShToARSuARTeAUoU5AEUyAEUXEoU2gEU4AEUZiIiGBQGEgAiHCIGJAAiGCICHCIAIgAUAh4cGAAgAi40BhIQJBaMAQJAGCAWFgIwACAQAEAYFiAgAkY0ABbFHAJAGCAWFgJINAAgnRQEQBgWICACSgAWEgBAGCAWFgJMAiAcABgWICIiFBgEGFAYMDYIAC4EACgEAhA8BAQSChgyLgA4MjZWPjg++RydGEIUShTMARTqARTcAUoUxgEU6AEU0gE8FN4BFNwBGBYCABYAFhgoAgIsFiggKCwsHhQoWB4eOh71F68bHDYqlRwoHBgCMiYAQBwYJhgCNCIcGCYqhxEoPD4CMigAQDw+KD4CNCI8PihQPA==", false)(933, [], {
    get module() {
        return "undefined" == typeof module ? void 0 : module;
    },
    set module(_module) {
        module = _module;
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
    get console() {
        return "undefined" == typeof console ? void 0 : console;
    },
    set console(_console) {
        console = _console;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "wx", "getStorageSync", null, "Boolean", void 0, "btnClick", "changeBox", "correct", "finish", "gameTip", "getEnergy", "incorrect", "levelUp", "selectWord", "module", "exports", "createInnerAudioContext", "src", "onError", "console", "warn", "errMsg", "stop", "play", "isSoundEnabled", "correctCount", "wrongCount", "Array", "isArray", "foundIdioms", "length", "blanks", "cellMap", "reduce", "wrong", "summarizeBoard", "resolvePlaceSound", "SOUND_SOURCES", "SOUND_SWITCH_STORAGE_KEY" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-chengyu/utils/sound.js:";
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