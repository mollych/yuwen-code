var t, e;

t = "undefined" != typeof exports ? exports : void 0, e = function(t) {
    if (t.atob) try {
        t.atob(" ");
    } catch (r) {
        r = r;
        t.atob = (e = t.atob, function(t) {
            return e(String(t).replace(/[\t\n\f\r ]+/g, ""));
        }).original = e;
    } else {
        var e, r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", n = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/;
        t.btoa = function(t) {
            for (var e, n, o, a, i = "", c = 0, d = (t = String(t)).length % 3; c < t.length; ) {
                if ((n = t.charCodeAt(c++)) > 255 || (o = t.charCodeAt(c++)) > 255 || (a = t.charCodeAt(c++)) > 255) throw new TypeError("Failed to execute 'btoa' on 'Window': The string to be encoded contains characters outside of the Latin1 range.");
                i += r.charAt((e = n << 16 | o << 8 | a) >> 18 & 63) + r.charAt(e >> 12 & 63) + r.charAt(e >> 6 & 63) + r.charAt(63 & e);
            }
            return d ? i.slice(0, d - 3) + "===".substring(d) : i;
        }, t.atob = function(t) {
            if (t = String(t).replace(/[\t\n\f\r ]+/g, ""), !n.test(t)) throw new TypeError("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
            t += "==".slice(2 - (3 & t.length));
            for (var e, o, a, i = "", c = 0; c < t.length; ) e = r.indexOf(t.charAt(c++)) << 18 | r.indexOf(t.charAt(c++)) << 12 | (o = r.indexOf(t.charAt(c++))) << 6 | (a = r.indexOf(t.charAt(c++))), 
            i += 64 === o ? String.fromCharCode(e >> 16 & 255) : 64 === a ? String.fromCharCode(e >> 16 & 255, e >> 8 & 255) : String.fromCharCode(e >> 16 & 255, e >> 8 & 255, 255 & e);
            return i;
        };
    }
}, "function" == typeof define && define.amd ? define([], function() {
    e(t);
}) : e(t);