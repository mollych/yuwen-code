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
                                k[i[++j]] = i[++j];
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 2:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 3:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 4:
                                return k[i[++j]];
                                break;

                              case 5:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                k[i[++j]] = "";
                                break;

                              case 7:
                                k[i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 8:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]], k[i[++j]]);
                                break;

                              case 9:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 11:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 12:
                                l.push(j + i[++j]);
                                break;

                              case 13:
                                k[i[++j]] = m;
                                return k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] = k[i[++j]] === k[i[++j]];
                                break;

                              case 15:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 16:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 19:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 21:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 22:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 24:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 25:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 26:
                                j += i[++j];
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 28:
                                k[i[++j]] = q;
                                break;

                              case 29:
                                k[i[++j]] = !k[i[++j]];
                                break;

                              case 30:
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

                              case 31:
                                l.pop();
                                break;

                              case 32:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 33:
                                k[i[++j]] = {};
                                break;

                              case 34:
                                throw k[i[++j]];
                                break;

                              case 35:
                                k[i[++j]] = k[i[++j]] > i[++j];
                                break;

                              case 36:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 37:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]], k[i[++j]], k[i[++j]]);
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

__TENCENT_CHAOS_VM("NiIIABoEABIeAigUIh4oIBoAEhwCMhggHBIcAjQgGBwSFgIoHCAeHCAUHAggLCoEACQKEhoCHhYGGgQaHAIQEiACFiYGIBIoAhAgJhwSJgIkGCAmPAIqJqwNAhQSGCAmIBocEhQUFgYaGhoaDC4kGmAuIk4aPjSuCwgiKBhSABI8AkZUGDwSPAJALAY8EjwCSGQsPBQwVBhkNIQJGiAgJBpgLiJOGj400AoaLi44GEQYOBgiXhgYEz40rgoSGgIEGgAaEh4CBh4AHhIcAggiHhwEHDACFgQUKgIKACAAOhggFhQqGBgCDAwqFhQYKhgCDhYUGCoYAhAyKgAWFBgqKgISDBgwGMoBGMIBGOYBKhjyARYUKhgYAhQMKjAq9r0EKvydAyrIrgQqKq7tAiAUGCoWHDAUFAIiPAIkMNICABYcFDAwAi48AiYUlQQAFhwwFBQCPDwAMPQUAiAcFDA8BCQsMK4WADwCEhTYCAIQKi4wFC4UIh4cKiQWGhQaFBQMMiAaFjJKMDY0Hi4aCDAgQBBGFDY6TEASSgIYVgZKHlaaFZ8EKCAUABIqAhwoICoCKiggIi4qEioCHigGKgQqIAISICogLjYgAhQkFAASFgIgGiQWFBYaJC4SGgIOJBYaICogJBQwKAYqGioqLBQEACYKEioCGCAGKh4gqwGRBRIqAlIQEio8AiAqnggCFCwQEiogGBYsFCQeIhgSLAIuKgYsAiQqBhoqKgwgMCDk9wIgtMAEII6/BBIYAiosJBhIMiAsIBoWMkowNjQeLhoIMBIsAjYsACwSIAI4MCwgBCAkAjoMFDAUXhTgARTCATAUzgEUygEU5gEwFL4BFMQBFN4BMBTeARTWARReMBTgARTCARTOATAUygEU5gEUXjAU2gEUwgEU6AEwFMYBFNABFFowFM4BFMIBFNoBMBTKARReFNIBMBTcARTIARTKATAU8AEUfhTSAUAUyAEUehISAigQFhJIEhQQDBAwEEwQ2gEQ3gEwEMgBEMoBEHpIFBIQEhACFhIGEBIQAhIcEhBIEBQcICAkEBQmMCwgGi4uDhIwZFIAElQCShhkVApUGGQSGAIYAGQAOjxkIlQ8IAYYPBI8Ah4YBjwEPGQCEiA8ZBI2ZAIULFIAEhYCICQsFhQWJCwSEiQCDiwWJCY8ZCxUGAY8PBQAEhgCTCw8GBIYAkBkBhgSGAIoJGQYFFQsPCQIVBIYAh48BhgEGFQCDiAYVE4UNjwGGBJMAjZMAEwSGAJCOkwYBEAQAkQiRk4eRoEI+gwyEgA0tQY2JggAIAQAIiIGEiwCHh4iLAQYFgIQEiwCTiwALBIqAlAQLCoUKhAsJh4q5AFdNigIACYEACgiJgASIAImLCIgEiACKBgoIBQgLCIYIiQgEjQCBjQANBIgAgg2NCBCHiIuKAQaFgIsHiSzB/0J1AKcAZICSpoBPmDEAYQDEFjwAZ4C7AHKAwjOAY4C+AIwNhwIACQEACgUJAASGgIoEBwaJCIUEB4itgm9DjgaRBoiEiY09wgyLAAyEgAyJgAyJAAYKxIeAgAeAB4MHDAcXBxcHF4wHFwcXBxeMByEARyKARxoMByGARxyHIwBMBxkHGocZDAcYBxsHGwwHGwcigEcaDAcjAEciAEccDAcZByCARyMATAcbhxkHGQwHIwBHG4cYDAcaBxgHIIBMBxuHG4cXEAc1AEc5gEkGh4cBiwAGhIaAgAaABoMHDAcXBxcHF4wHFwcXBxeMBxiHGAcaDAchgEcZBxqMBxmHGgcZDAcYBxsHGwwHGwcigEcaDAcjAEcbhxsMBxkHIIBHGgwHIgBHGYcZjAcggEchgEcajAcaBxgHIIBMBxuHG4cXEAc1AEc5gEkHhocIjIeEh4CAhwyHgYSABwSHAIAHAAcDB4wHlweXB5eMB5cHlweXjAecB6CAR5kMB6MAR5yHm4wHnIeZB5kMB5gHmwebDAebB6KAR5oMB6MAR6KAR6GATAeaB5yHowBMB6MAR5yHmowHmgecB5mMB5oHmAeggEwHm4ebh5cQB7UAR7mASQaHB4iLhoSGgIAGgAaDB4wHlweXB5eMB5cHlweXjAeigEeaB5uMB6IAR5qHmgwHogBHmQeZDAeYB5sHmwwHmweigEeaDAejAEecB5kMB5iHoQBHmYwHoYBHogBHmowHm4eZh5qMB5oHmAeggEwHm4ebh5cQB7UAR7mASQcGh4GJgAcEhwCABwAHAweMB5cHlweXjAeXB5cHl4wHnIeZh5iMB5uHowBHmowHmAeah5kMB5gHmwebDAebB6KAR5oMB6MAR6MAR5qMB5uHmIecjAeiAEeYB5kMB6CAR5qHmQwHmgeYB6CATAebh5uHlxAHtQBHuYBJBocHgYkABo+NPEWEhACVBQcEEYiFAAIIiggCAAyKAAGKAAgIhoKEiACFjAGIBIgAhAkMCASIAIwMCQgPAIoIMkaAhQsMCQgIhYsIiYWHiaHEpkYDEYwRpLABEbSiwNGqs0CKkaGxQIgQBBGFDY6TEASSgIYVgZKHlYGsxkSGAIWPAYYEhgCEjA8GDSVEDZSBAAUBAIMGCJOGBiLGRJgAj5gAGASGAJAPAYYEhgCDi48GB4u2xm9Gg==", false)(1057, [], {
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
    get Object() {
        return "undefined" == typeof Object ? void 0 : Object;
    },
    set Object(_Object) {
        Object = _Object;
    },
    get wx() {
        return "undefined" == typeof wx ? void 0 : wx;
    },
    set wx(_wx) {
        wx = _wx;
    },
    get decodeURIComponent() {
        return "undefined" == typeof decodeURIComponent ? void 0 : decodeURIComponent;
    },
    set decodeURIComponent(_decodeURIComponent) {
        decodeURIComponent = _decodeURIComponent;
    },
    get Array() {
        return "undefined" == typeof Array ? void 0 : Array;
    },
    set Array(_Array) {
        Array = _Array;
    }
}, [ "require", "validId", "Page", "Object", "assign", "loading", "error", "name", "units", "difficulty", "difficultyName", "data", "preferencesReady", void 0, "load", "setData", "get", "refreshPreferences", "map", "highest", "id", "rank", "completeLabel", "refreshProgress", "find", "currentTarget", "dataset", "wx", "navigateTo", "url", "openUnit", "decodeURIComponent", "options", "setNavigationBarTitle", "title", "normalize", "mode", "save", "matchUnits", "Array", "isArray", "filter", "count" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/pages/match-units/index.js:";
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