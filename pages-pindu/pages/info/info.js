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
                var n = void 0;
                var j = b;
                var o = [];
                var q, l, m, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 2:
                                k[i[++j]] = {};
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]] < k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 5:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]] + i[++j];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 9:
                                o.pop();
                                break;

                              case 10:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 11:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 15:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                k[i[++j]] = n;
                                return k[i[++j]];
                                break;

                              case 19:
                                k[i[++j]] = q;
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]].call(n);
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 22:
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

                              case 23:
                                k[i[++j]] = -k[i[++j]];
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 25:
                                return k[i[++j]];
                                break;

                              case 26:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]]);
                                break;

                              case 27:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 28:
                                k[i[++j]] = "";
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 29:
                                k[i[++j]] = i[++j];
                                k[i[++j]] = -k[i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 30:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 31:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 32:
                                k[i[++j]] = "";
                                break;

                              case 33:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 34:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 36:
                                j += i[++j];
                                break;

                              case 37:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 38:
                                o.push(j + i[++j]);
                                break;

                              case 39:
                                throw k[i[++j]];
                                break;

                              case 40:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 41:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 42:
                                k[i[++j]] = k[i[++j]] - i[++j];
                                break;

                              case 43:
                                k[i[++j]] = n;
                                break;

                              case 44:
                                l = [];
                                for (m = i[++j]; m > 0; m--) l.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(k[i[++j]], l);
                                break;

                              case 45:
                                k[i[++j]] = k[i[++j]].call(n, k[i[++j]], k[i[++j]]);
                                break;

                              case 46:
                                k[i[++j]] = i[++j];
                                break;

                              case 47:
                                k[i[++j]] = k[i[++j]] === i[++j];
                                break;

                              case 48:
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

                              case 49:
                                k[i[++j]] += String.fromCharCode(i[++j]);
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

__TENCENT_CHAOS_VM("UhYYPCoCRi4GKh4aLgYWLi42LAI6QCw6sgS6OlwkAEjeHVYQMhBSIBo8EgJGHAYSHhAcBiAcHCIcCAAgBAAoIAA8JAIwJigkBCRGGgIcPBYCjAEeHBZCJBoeHgIWRhogABYWAh4YGhYSAhYQFhgeGiQeFh4UJigkJCRGFh4APBICQhQWElwSAB4aFBYSEBBSEgpWFjIWRhoIAFIcCjwoAjAWBigEKEYiAgwWJAJwHhokJAJyECoeJEIoIioqAhZcIgAaKCoiCBIWBig8KAI2FgYoMBIWBjwWAiQoBhYkEigGKCg8MgJCGAYyDjIsAh4oGAYyPDxEOCICBjgiNEiCJ1ISChYuAh4wBi4qAhQQHjAqPCoCSjAeKlQqMAJSICoWIgIeKgYuLgIWEDAqLgYuMCBQLp4QtiU8OgJcLBA6NCosFh4AJBYqMiRKFABItg1KEgBKLgBKLABKQABKOgBKGABKHgBM9h4SSOgQUhYSFhACMhAAEDQCOAwiEDQ0GAAIHiIQNFAehAnMNVA+9gqbAjw6Al4sEDo0KiwWHgAkFioyJEomAFIoChYaAh4WBhoaAhQQEhYaPiYAEkYSJgA8FgJsFBIWYAImFvwcBAggFBIWPBYCMBQGFiAWGAIUEiYAGhYaEh4gFAYWFhY8MgJCGAYyDjIsAh4oGAYyPDxSHAo8GgJCGAYaXBoAHhAYBhoaGhYsAh46BiwyAhIQFDoyFkQCHjIGLCwCDBA6MiwQLBQ6NCosFh4AJBYqMiQ8IAIwLgYgBCBGHAIUQiAcVBwCGhZmAh4eBmZmAhYQWB5mEGZUWBogHGYIGi4GIDwgAmouBiAwGi4GPC4CWiAGLiQaIAYgIEY8CABKRAA+RAA8Sj4ARhAEAFI2Cj4+AAY8PAI2NAY8MCo0BhY0Ah48BjQkAhoQHjwkUiAeFh4CTiQGHh5EAAA8JAYeIFI4PDw8AjAeBjwgPCQCGDBEAAo8JDAsHgY8PBAAFh4CUDA8Hh4CMhAeAB5AJBQk5gEk4AEkygEUJNgBJNgBJNIBYiTcAWIkzgEEMixGAlQEPkQo5hwAMkYoLCgCVgI+RugUADIoRlgKBh4kODIsMDwWSgIeMgY0NAISECQyNDw0RAAyJDRSFjJSGhZQGo4R+gdSFAoEFkYQAqYBQBwUHPiLAxz2rwQc8sIDFBz2rwQcWByizwIUHObfBByG+wMcwLkCGhYQHDIWXBIASI0IRiBQABYuAgYcIC4uAmYQIBwuEC4gEDwgAi5cLiBQXJ4CkgccGAQAJAogGAA8GgKWASIgGggcIiAGPCICZCAGIiQcIAYgIEYUCAA8GgIuEhQaMhJWHDIcUi4ePDQCMCIGNAQ0RhACFjw6Ajo6ADoqKDouQjQQKCgCEDwQAjoQABAqOhAmQjQoOjoCDDwoAjooACgqECgWGjQ6EB4yIgY0NDRGLAgAUhAKXhgsAlAY1CrODVIwXEYgUAAWLgIGHCAuLgJmECAcLhAuIBA8IAJiFC4gUBTUAekLUjg0SPoZRhoIAFIkCjwcAiAQBhwwGBAGPBACIhwGEDAYHAY8HAIkEAYcMBgQBjwQAiYcBhAkGBwGHBwWHAIeLAYcHAIWEBIsHFQaEgJIxxFGKgQAUjQKUhAGRhYCgAE8EgKAASQGElAk3guHElI+FDwgAmguMCAIIC4wPlJUIEiNClIWChYcAh4SBhwcAhYQLBIcAhwsAFAcrQHmEVImIBYiAjIiACIQAjgMNCIQEBwACBI0IhBQEo0OhwZGKAgAUhAKPC4CMBwGLgQuRiQCEBYiAnAsKCIiAnIQICwiQi4kICACFlwkABouICQIGBwGLjwuAjYcBi4wGBwGPBwCJC4GHCQYLgYuLlAaggH/BRYuAh4wBi4uAhYQKjAuDhgqAkidFUpcAEj7BFIcCgQYRhICpgFAEBQQ9q8EEPLCAxD2rwQUEFgQos8CEObfBGIQhvsDYhDAuQIaGBIQMhgWMgJaNAYyMgJYECQWMh4aNAYkHBxcIABIiQM8IgIAIgAiQDIUMlwyXDJeFDJcMlwyXhQyXDJcMl4UMmYyZDJwFDJqMnIybBQyhAEyajJkFDJgMmwybBQybDKKATJoFDKMATJqMmgUMooBMmYyjAEUMooBMoQBMmQUMooBMnAyhgEUMoQBMowBMnIUMm4ybjJcYjLUAWIy5gEqJCIyUjwkPCQCAjI8JD4SADI8MgIAMgAyQCQUJFwkXCReFCRcJFwkXhQkXCRcJF4UJGgkcCSKARQkaCRsJIYBFCRwJGgkZBQkYCRsJGwUJGwkigEkaBQkjAEkZCSKARQkcCRkJGAUJGgkcCRmFCRmJIQBJGIUJGokYCSCARQkbiRuJFxiJNQBYiTmASoiMiQ+LgAiPCICACIAIkAkFCRcJFwkXhQkXCRcJF4UJGokcCRqFCRiJGAkcBQkZiRuJGQUJGAkbCRsFCRsJIoBJGgUJIwBJGYkigEUJGYkbiRsFCRgJGYkYBQkYCRkJIIBFCRkJGAkggEUJG4kbiRcYiTUAWIk5gEqMiIkPiwAMjwyAgAyADJAJBQkXCRcJF4UJFwkXCReFCRqJHIkchQkaiSCASRkFCSGASRmJGQUJGAkbCRsFCRsJIoBJGgUJIwBJGYkjAEUJIwBJGYkhgEUJIIBJIYBJGgUJIoBJGIkhgEUJGQkYCSCARQkbiRuJFxiJNQBYiTmASoiMiRSPiJSNCJQPr4d8RdeMiwGUDKcDMUWPDICWBoWMlAanwihDw4SJAJSHBIaEBYSFhICngESABIgAoIBEBoGICocEhpGGioAPBICoAEgGhIIHCAaBjwgAjAaBiAEIEYSAhg6HgIuHiASLh4cGgYgICA2HAIgRhwggAWYAkZQBABSTAo8ZgJkLgZmMGAuBhYuAh5mBi4cAgwQIGYcUhAgFiYCHiAGLi4CEBBGIC42LgAgRi4g0Bl/NiwGOkAsOuYCigMcGAQAFAoSGAA8JAKaARYSJAgeFhIGPBYCZBIGFiQeEgYSEkYcBABGFBwAPBICMBYUEgQSRhoCGDoeAhgeEhoYCBgWFBIyGDYuBCBGLiCJFIYCIhoEABwEAhgEBFIqChY0AjI0ADQiAjgMEDQiIhoACCAQNCJQII0PiwwcJAQAJgoeJAA8IAIsHB4gYAAg/RMCCBQcHiBSEBQ8FAIwIAYURBQcAhIUHBAeGCAGFBQUUhAKVhIyEjw6AmAsEDo0KiwWHgAkFioyJEAsNCosFh4AJBYqMiRKIABSVCBIlRsiGAgAGggCFAQAFh4UABAeGh4CblwWBBoQHhZWFjIWJiJOIkYgUAAWHAIGLiAcHAJmECAuHBAcIBA8IAJiLhwgUlQuSJ8cXBoASL0kRiQIAEowAEomAFIsCj4wAAY8FAIwNgYUBBRGNAIQQhQ0JDQCFlwgABoUNCAIFjYGFDwUAjY2BhQwFjYGPDYCJBQGNjAWFAY8FAKAATYGFD4mADZGNgKCATwUAoQBFAAUYAQmMCCoEQBcNMgBWiIUIDQaBjYiViIyIiImBAAwBAI4BARSOgoWKgIyKgAqLgI0DCgqLhQmABY0Ah4YBjQcAhAQNhgcADwoKhQ2FjYCMjYANhICNAwUNi4oMAAWIAIeKgY0HAIMEBgqHAA8FDYoGBYYAjIYABgeAjQMKBguLjgAFiQCHhQGNDQCFhA2FDQAPCgYLjZWNjI2IhAEABQEAhYQABYYAlIcFhgYFAAIEhwWGDISUhYKVhQyFJoCdPQB7AGSAdADuAK0AsgCeOACQv4DCPQC4gK2AYICXKIDfHIiQggAEAgCHgQAUk4KUkBCNjoALEA6LIUi5ylcGABIlyo8MgIwGAYyBDJGJgIYOjgCNDgyJjQeKBgGMjw8PDICQhgGMg4yLAQeKBgGMjw8PkAAODwiAggiACIoNiJAIhQi4AEi0gEi3AEUIogBIuoBIoYBFCLqASLkASKoARQi8gEi4AEiygE+OgAiQCIUIuABItIBItwBFCKIASLqASKGARQi6gEi5AEipgEUItoBIpIBItwBFCLIASLKASLwAT4YACJAIhQi4AEi0gEi3AEUIogBIuoBIoYBFCLqASLkASKgARQi8gEikgEi3AEUIsgBIsoBIvABPh4AIjwiAgoiACIEJEYyAh4EREYoAgxcKgBCRCgqKAIOShYGOCYmmM8CJviLAz4WACY4JiaSuAIm+IsDPhYCJjgmJtDFAibQwwQ+FgQmQkQoFhYCEEJEFioWAhJKKABCRBYoKAIUShYAQkQoFhYCFkJEFioWAhhcKAIuJihCRBYmJgIaBBZCRCYWFgIcGkQWKhokMkQsRAIqADKRHgIkRDIsMgIiAixE9wwAJDJELEQCNgY6GB4y1QgAJEQyLDICIAY6GB5E/Q0AJDJELEQCRAAypAYCJEQyLDICSABEoR0AJDJELEQCTAAyqywAJEQyLDICRgBE9AcCJDJELEQCJgAy8SgAJEQyLDICQgIuRP0mAiQyRCxEAk4CEjKfBwQkRDIsMgJSAESFIQIkMkQsRAIkAkAy7REAJEQyLDICagBEmSsAJDJELEQCWgAyswgAJEQyLDICdABEyS8CJDJELEQCdgAyrR4CJEQyLDICegBEpggAJDJELEQCfAAylAIAJEQyLDICfgBEjgcAJDJELEQCeAAy1Q0CJEQyLDICkAEARPoBACQyRCxEApQBAi4ywggAJEQyLDICmAECLkSNJQAkMkQsRAKcAQIuMvUSACREMiwyAmQCLkTBIQAkMkQsRAKiAQAy0TEAJEQyLDICpAEAROcQACQyRCxEAqgBADLpHgAkRDIsMgKqAQBErScAJDJEKkIiJFYkMiRSGAo8GgJ4EgYaXBoAHhYSBhoaGkoUAFIgCj4UAAYWEgIyEgASHAKGARAYEhwwHBgSPBgCiAESHBhAGBQYXBjkARjSARQYzgEY0AEY6AEIHhIcGDwYAooBEh4YYAIUGIk1AggcEh4YPBgCjgESHBgkIhIcEhJGMggAUhYKFiACPBIyICACPhAaEiA8IAJAEhogUhgSPBICMCAGEgQSRhoCFkISGhgaAhhcLAIuFCxCEhoUFAIaFhoCHiwGGhoCFBAwLBoQGjAYGhIUGggqIAYSPBICQiAGElwSAB4qIAYSEhIiHAQAHgQCEhwARhgeADwUAoABFhgUGBoSFlAauTbnN0YkCABSLgo8GgIwJgYaBBpGIAIWQhogJCACGFweAi4YHkIaIBgYAhoWIAIeHgYgIAIUECweIBAgLCQaGhggCDAmBho8GgJCJgYaXBoAHjAmBhoaGlIWCjwUAngQBhRcFAIeGBAGFBQURiBQABYuAgYcIC4uAmYQIBwuEC4gEDwgAi4cLiBSVBxI4zFSHAo8FAJ4EgYUXBQEHhgSBhQUFDYsBDpALDrvNMEaFhgCHjIGGBgCGhAmMhg8GAJiMiYYUDLnN9MQPCICBD40IlA+xyrZN1weAEjPLBwcBAAWChAcADwaApIBIBAaHhggEAYgIA==", false)(326, [], {
    get require() {
        return "undefined" == typeof require ? void 0 : require;
    },
    set require(_require) {
        require = _require;
    },
    get getApp() {
        return "undefined" == typeof getApp ? void 0 : getApp;
    },
    set getApp(_getApp) {
        getApp = _getApp;
    },
    get Page() {
        return "undefined" == typeof Page ? void 0 : Page;
    },
    set Page(_Page) {
        Page = _Page;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get parseInt() {
        return "undefined" == typeof parseInt ? void 0 : parseInt;
    },
    set parseInt(_parseInt) {
        parseInt = _parseInt;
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
    }
}, [ "require", "resolveAudio", "__esModule", "default", "getApp", "Page", "curSmIndex", "typeList", "curType", "smList", "pyList", "curPyIndex", "curYinjieIndex", "curYinjie", "rightHeight", "data", "getStorageData", "initSmList", "getData", "startPlay", void 0, "onLoad", "map", "e", "setData", "wx", "setStorageSync", "setStorageData", "getStorageSync", "parseInt", "currentTarget", "dataset", "index", "playVoice", "toPinyin", "switchToPinyin", "before", "length", "next", "getAudioPath", "playPageAudio", "handlePlayEnded", "onEnded", "onError", "id", "setActive", "es", "ss", "ps", "s", "stopAudio", "pdList", "concat", "cleanActive", "forEach", "active", "detail", "value", "pinyinChange", "typeChange", "switchToType", "switchToAll", "switchToShuangpin", "switchToSanpin", "_playRequest", "_playTimer", "setTimeout", "createSelectorQuery", "select", "boundingClientRect", "height", "exec", "onReady", "showPageAudio", "onShow", "hidePageAudio", "onHide", "disposePageAudio", "onUnload", "clearTimeout", "stopPageAudio", "onPullDownRefresh", "onReachBottom", "title", "onShareAppMessage", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages-pindu/pages/info/info.js:";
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