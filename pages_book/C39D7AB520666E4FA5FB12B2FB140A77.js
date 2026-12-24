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
                var l = void 0;
                var j = b;
                var m = [];
                var q, n, o, s;
                while (true) {
                    try {
                        while (true) {
                            switch (i[++j]) {
                              case 0:
                                k[i[++j]] = l;
                                return k[i[++j]];
                                break;

                              case 1:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 2:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 3:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 4:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 5:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 6:
                                m.push(j + i[++j]);
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 7:
                                n = [];
                                for (o = i[++j]; o > 0; o--) n.push(k[i[++j]]);
                                k[i[++j]] = k[i[++j]].apply(l, n);
                                break;

                              case 8:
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

                              case 9:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]], k[i[++j]]);
                                break;

                              case 10:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                m.pop();
                                break;

                              case 12:
                                k[i[++j]] = k[i[++j]];
                                break;

                              case 13:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 14:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 15:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 16:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 19:
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 20:
                                k[i[++j]] = k[i[++j]];
                                j += k[i[++j]] ? i[++j] : i[++j, ++j];
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 23:
                                k[i[++j]] = "";
                                break;

                              case 24:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 25:
                                k[i[++j]] = k[i[++j]].call(k[i[++j]], k[i[++j]]);
                                break;

                              case 26:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 27:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]]);
                                break;

                              case 28:
                                m.push(j + i[++j]);
                                break;

                              case 29:
                                j += i[++j];
                                break;

                              case 30:
                                k[i[++j]] = q;
                                break;

                              case 31:
                                throw k[i[++j]];
                                break;

                              case 32:
                                return k[i[++j]];
                                break;

                              case 33:
                                k[i[++j]] = k[i[++j]].call(l, k[i[++j]], k[i[++j]]);
                                break;
                            }
                        }
                    } catch (p) {
                        p = p;
                        if (m.length > 0) {
                            f = j;
                            e = [];
                        }
                        q = p;
                        e.push(j);
                        if (0 === m.length) {
                            throw h ? h(p, k, e) : p;
                        }
                        j = m.pop();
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

__TENCENT_CHAOS_VM("IEwIACQQAAoQAExMCAIkUgACUgBMMCwIBEoEAD4EAiAyBAQYFAoM5glMSgAgJhAANjpMJgZEAhJEAEQoMCwwkgiyCTwePh42JkQwBkwCFkYmTCpMRiYGRgIYJkxGKkYmTBhORiBAPgAuRh5GvAFGtgFGwgEeRlpG9AFG+AMeRroBRlZGSC4mBkwCGkwATEJMTEYmBiYCHEZMJjImRkxOJiacCNAHPCg+KDwoGCAoOBMWACgoAB4eJCwAJBIAJCQAJBQAOPEBBi4CAC4ALi4qHipcKlwqXh4qZipkKnAeKmoqcipsHiqEASpqKmQeKmAqbCpsHipsKooBKmgeKowBKmoqaB4qigEqZiqMAR4qigEqhAEqZB4qigEqcCqGAR4qhAEqjAEqch4qbipuKlwIKtQBBCrmAR4uKjAeBh4CAiowHgIsACoGKgIAKgAqLh4eHlweXB5eHh5oHnAeigEeHmgebB6GAR4ecB5oHmQeHmAebB5sHh5sHooBHmgeHowBHmQeigEeHnAeZB5gHh5oHnAeZh4eZh6EAR5iHh5qHmAeggEeHm4ebh5cCB7UAQQe5gEuKh4QLgYuAgQeEC4CEgAeBh4CBi4QHgIkAC4GLgIALgAuLh4eHogBHmYeggEeHoIBHmoeiAEeHowBHmAeZB4eYB5sHmweHmweigEeaB4ejAEehAEeah4ehgEehgEeZh4eah6MAR5uHh5sHoQBHmweHmgeYB6CAR4ebh5uHlwIHtQBBB7mASouHhoqBioCCB4aKgIUAB4WOugFMCYyAEYQAExSAC44HjjaATjCATjoATQ4xgE40AEsNlACJho2UBoOCkZMOBI2HiZAHgYmAhQwLCYmMJMIBi4wOp8IMCwIABoIAhIIBCAiBAAgFgQCGCYKDJkHLiIANiguLCAuFgASKC4sGhJAKBhCTjY0QEIYEjQQBBBSFtQDACgaFhLxAeYBJjClCYsBPDYYLjY48AEWADY2LiYIJmoiQk4mNjRAQhgSNBAEEFIW/AIAKBoWEskCjgEgOFIABjYCIEw4Niw2RgIiLiYeJsqvBCau7QIm9q8EHibm3wQmhJoDJtScAxwm7JQDJqr9AjZGJiAmAiQuRh5G3AFG3gFG3AEIRsoBGjYmRjI8TDg2AB4eIDYQAAY4Ah48NjgmPJ8B0QkAIiI8Nj42IBAUAAYaAiASEBosGhwCIi4WHham/QIWmskCFv6uBB4W3NcEFp7HBBbU5AIeFs7kAhaY/AcW7q8EHhaa6AMWnNACFprGAggWqq8EFBocFhYCJC4cHhzcARzeARzcAQgcygEaGhYcMh4SEBoAIiKcAhyMAy7GA4AB0ALuA3zeAuYBeDAYBAAUBAIaGAAGEAIeHhoQJh7bAekBBh4CCh4AHiAqAgwsLigCEBAEJBQYmQUGFC4oGBgCKBAGJCwSKOEOBhouGCgaHiouAC4u", false)(171, [], {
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
}, [ "require", "getReadingAudio", "playPageAudio", "stopPageAudio", "playFeedback", "module", "exports", void 0, "playMatchAudio", "String", "pinyin", "trim", "toLowerCase", "RegExp", "test", "alive", "showToast", "title", "icon", "onError", "playMatchedReading" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages_book/utils/match-audio.js:";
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