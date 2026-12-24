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
                                k[i[++j]] = k[i[++j]].call(m);
                                break;

                              case 1:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = k[i[++j]][k[i[++j]]];
                                break;

                              case 2:
                                k[i[++j]] = "";
                                break;

                              case 3:
                                k[i[++j]][i[++j]] = k[i[++j]];
                                break;

                              case 4:
                                k[i[++j]] = m;
                                break;

                              case 5:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 6:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 7:
                                j += i[++j];
                                break;

                              case 8:
                                l.push(j + i[++j]);
                                break;

                              case 9:
                                l.pop();
                                break;

                              case 10:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 11:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                break;

                              case 12:
                                k[i[++j]][k[i[++j]]] = k[i[++j]];
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 13:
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

                              case 14:
                                throw k[i[++j]];
                                break;

                              case 15:
                                return k[i[++j]];
                                break;

                              case 16:
                                k[i[++j]] += String.fromCharCode(i[++j]);
                                break;

                              case 17:
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                break;

                              case 18:
                                k[i[++j]] = Array(i[++j]);
                                break;

                              case 19:
                                k[i[++j]] = {};
                                break;

                              case 20:
                                k[i[++j]] = {};
                                k[i[++j]] = k[i[++j]][i[++j]];
                                k[i[++j]] = "";
                                break;

                              case 21:
                                k[i[++j]] = k[i[++j]].call(m, k[i[++j]]);
                                break;

                              case 22:
                                k[i[++j]] = q;
                                break;

                              case 23:
                                k[i[++j]] = k[i[++j]] + k[i[++j]];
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

__TENCENT_CHAOS_VM("LBQcFAL6AwpWtgKIA5YBoAKIAxJg+gHKA5QBzgF47gOWAc4B5AEkOAAQNwIsAgAsACwAFCwGOAAUEg7aARQWBAAoEiACBBwMHK6vBByarwQcmK0DIByWtQQYEiAcHAIUIAwgXiDgASDCAQwgzgEgygEg5gEMIF4gzgEg6gEMIOYBINABINIBDCBeINIBINwBDCDIASDKASDwAQwgfiDMASDoASAgehQQFgACHgIQFBAeAh4CEhAUHi4eIBAWEhweHhICFAICFAAUJiwiPgIOEBoCDCQgCCgcNAIEJAwkmq8EJNqvBCTM7QIgJMC5AhgcNCQkAgYmDCb2rwQm+IsDJubfBAwmgsABJsztAiaarwQMJpK5AiaCwAEmjMgCDCb28QMm3ucDJt70AxgcJCYmAggyDDJGMmgywgEMMsIBMswBMsoBIDJgGBwmMjICCh4MHl4e4AEewgEMHs4BHsoBHuYBDB5aHtgBHsoBDB7wAR7SAR7GAQwe3gEe3AEeXgwe4AEewgEezgEMHsoBHuYBHl4MHtgBHtIBHuYBDB7oAR5eHtIBDB7cAR7IAR7KAQwe8AEefh7WAQwe0gEe3AEeyAEMHnoe7gEe3gEKHuQBHsgBHDIeBiAAHCgcNgIEHgweoIgDHtqvBB7M7QIgHsC5AhgcNB48AgYeDB6UxwQekrkCHoLAAQwelr4CHsrPAh6CwAEMHsa2BB7m0QIehvsDIB7AuQIYHCQeOgIIHgweRh7KAR7KAQwewgEecB5oIB7GARgcJh4WAgoeDB5eHuABHsIBDB7OAR7KAR7mAQweWh7YAR7KAQwe8AEe0gEexgEMHt4BHtwBHl4MHuABHsIBHs4BDB7KAR7mAR5eDB7YAR7SAR7mAQwe6AEeXh7SAQwe3AEeyAEeygEMHvABHn4e1gEMHtIBHtwBHsgBDB56HtIBHsgBDB7SAR7eAR7aARYcMh4GIAIcKBwuAgQeDB6e8AIezO0CHor/Agwe9q8EHsjPAh6urwQYHDQeKgIGHgwerpwDHvavBB6CwAEMHp61BB6gngMegsABDB6SjAMe6PkCHs76AwoemIMEHuqvBBwkHhRAAggEHgweRh5yHmAMHnAeYh7KASAexAEYHCYeQgIKHgweXh7gAR7CAQwezgEeygEe5gEMHloezgEe6gEMHuYBHtABHtIBDB5eHuABHsIBDB7OAR7KAR7mAQweXh7OAR7qAQwe5gEe0AEe0gEMHl4ezgEe6gEMHuYBHtABHtIBFhwyHgYgBBwoHCICBB4MHqCIAx7arwQe1uECIB706QMYHDQeMAIGHgweltwDHvzbAh6SwAQMHq7tAh6Y/AcexrYEDB7M7QIeoIgDHtqvBBgcJB4oAggeDB5GHmgeYAwexAEeygEebiAechgcJh4YAgoeDB5eHuABHsIBDB7OAR7KAR7mAQweWh7GAR7QAQweygEe3AEezgEMHvIBHuoBHl4MHuABHsIBHs4BDB7KAR7mAR5eDB7SAR7cAR7IAQweygEe8AEeXgwe0gEe3AEeyAEKHsoBHvABHDIeBiAGHBYQGiAWLD4QFBACGBoCOD6ZDQAWLBA+FD4CHhoCOBAcABYsPhAqEhQsCCweLBQgBAAoHBoCBBAMEK6vBBCarwQQmK0DIBCWtQQYHBoQEAIaGgwazAEa6AEaehQYIAACFAIQFhgUAhQCEhgWFC4UGhgYHBAUFAIcEBYcFBAeHA==", false)(23, [], {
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
    }
}, [ "getApp", "Page", "title", "desc", "bg", "url", "sectionList", "data", "globalData", "token", "path", void 0, "onShareAppMessage", "query", "imageUrl", "onShareTimeline" ], function h(c, e, d) {
    if (!__decomp_instanceof(c, Error) || !d || 0 == d.length) return c;
    var f = " [DEBUG pages/gushi/index.js:";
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