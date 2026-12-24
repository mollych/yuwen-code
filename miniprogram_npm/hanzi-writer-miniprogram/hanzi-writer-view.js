var t = require("../../@babel/runtime/helpers/typeof");

module.exports = function(e) {
    var n = {};
    function r(t) {
        if (n[t]) return n[t].exports;
        var i = n[t] = {
            i: t,
            l: !1,
            exports: {}
        };
        return e[t].call(i.exports, i, i.exports, r), i.l = !0, i.exports;
    }
    return r.m = e, r.c = n, r.d = function(t, e, n) {
        r.o(t, e) || Object.defineProperty(t, e, {
            enumerable: !0,
            get: n
        });
    }, r.r = function(t) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(t, "__esModule", {
            value: !0
        });
    }, r.t = function(e, n) {
        if (1 & n && (e = r(e)), 8 & n) return e;
        if (4 & n && "object" === t(e) && e && e.__esModule) return e;
        var i = Object.create(null);
        if (r.r(i), Object.defineProperty(i, "default", {
            enumerable: !0,
            value: e
        }), 2 & n && "string" != typeof e) for (var o in e) r.d(i, o, function(t) {
            return e[t];
        }.bind(null, o));
        return i;
    }, r.n = function(t) {
        var e = t && t.__esModule ? function() {
            return t.default;
        } : function() {
            return t;
        };
        return r.d(e, "a", e), e;
    }, r.o = function(t, e) {
        return Object.prototype.hasOwnProperty.call(t, e);
    }, r.p = "", r(r.s = 7);
}({
    7: function(t, e, n) {
        Component({
            properties: {
                height: {
                    type: Number,
                    value: 300
                },
                width: {
                    type: Number,
                    value: 300
                }
            },
            data: {
                isQuizzing: !1
            },
            methods: {
                connectContext: function(t) {
                    this.ctx = t;
                },
                disconnectContext: function() {
                    this.ctx && (this.ctx = void 0);
                },
                _touchStart: function(t) {
                    this.ctx && this.ctx.trigger("pointerStart", t);
                },
                _touchMove: function(t) {
                    this.ctx && this.ctx.trigger("pointerMove", t);
                },
                _touchEnd: function(t) {
                    this.ctx && this.ctx.trigger("pointerEnd", t);
                },
                setIsQuizzing: function(t) {
                    this.setData({
                        isQuizzing: t
                    });
                }
            },
            lifetimes: {
                detached: function() {
                    this.ctx && this.ctx.destroy();
                }
            }
        });
    }
});