var t = require("../@babel/runtime/helpers/typeof.js");

module.exports = function(e) {
    var r = {};
    function n(t) {
        if (r[t]) return r[t].exports;
        var o = r[t] = {
            i: t,
            l: !1,
            exports: {}
        };
        return e[t].call(o.exports, o, o.exports, n), o.l = !0, o.exports;
    }
    return n.m = e, n.c = r, n.d = function(t, e, r) {
        n.o(t, e) || Object.defineProperty(t, e, {
            enumerable: !0,
            get: r
        });
    }, n.r = function(t) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
            value: "Module"
        }), Object.defineProperty(t, "__esModule", {
            value: !0
        });
    }, n.t = function(e, r) {
        if (1 & r && (e = n(e)), 8 & r) return e;
        if (4 & r && "object" === t(e) && e && e.__esModule) return e;
        var o = Object.create(null);
        if (n.r(o), Object.defineProperty(o, "default", {
            enumerable: !0,
            value: e
        }), 2 & r && "string" != typeof e) for (var i in e) n.d(o, i, function(t) {
            return e[t];
        }.bind(null, i));
        return o;
    }, n.n = function(t) {
        var e = t && t.__esModule ? function() {
            return t.default;
        } : function() {
            return t;
        };
        return n.d(e, "a", e), e;
    }, n.o = function(t, e) {
        return Object.prototype.hasOwnProperty.call(t, e);
    }, n.p = "", n(n.s = 0);
}([ function(t, e, r) {
    var n, o = (n = r(1)) && n.__esModule ? n : {
        default: n
    };
    t.exports = function(t) {
        return new o.default(t);
    };
}, function(t, e, r) {
    e.__esModule = !0;
    var n = a(r(2)), o = a(r(3)), i = r(5), s = a(r(6));
    function a(t) {
        return t && t.__esModule ? t : {
            default: t
        };
    }
    var u = function() {
        function t(e) {
            var r = e.id, a = e.page, u = e.charDataLoader, c = e.character, h = e.onLoadCharDataError, l = e.onLoadCharDataSuccess, d = e.showOutline, p = e.showCharacter, f = e.padding, g = e.strokeAnimationSpeed, y = e.strokeFadeDuration, w = e.strokeHighlightDuration, v = e.strokeHighlightSpeed, m = e.delayBetweenStrokes, C = e.delayBetweenLoops, _ = e.strokeColor, x = e.radicalColor, D = e.highlightColor, z = e.outlineColor, S = e.drawingColor, E = e.leniency, L = e.showHintAfterMisses, b = e.highlightOnComplete, O = e.highlightCompleteColor;
            if (function(t, e) {
                if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
            }(this, t), !r || !a) throw new Error("parameter id, page are required");
            if (this.comp = a.selectComponent("#" + r), !this.comp) throw new Error("hanzi-writer-view with id " + r + " not found");
            this.isDestroyed = !1, this.writer = new n.default(this.comp, (0, i.removeEmptyKeys)({
                width: this.comp.data.width,
                height: this.comp.data.height,
                charDataLoader: u || s.default,
                onLoadCharDataError: h,
                onLoadCharDataSuccess: l,
                showOutline: d,
                showCharacter: p,
                padding: f,
                strokeAnimationSpeed: g,
                strokeFadeDuration: y,
                strokeHighlightDuration: w,
                strokeHighlightSpeed: v,
                delayBetweenStrokes: m,
                delayBetweenLoops: C,
                strokeColor: _,
                radicalColor: x,
                highlightColor: D,
                outlineColor: z,
                drawingColor: S,
                leniency: E,
                showHintAfterMisses: L,
                highlightOnComplete: b,
                highlightCompleteColor: O,
                rendererOverride: {
                    createRenderTarget: o.default.init
                },
                renderer: "canvas"
            })), c && this.setCharacter(c), this.comp.connectContext(this);
        }
        return t.prototype._ensureNotDestroyed = function() {
            if (this.isDestroyed) throw new Error("This context has already been destroyed");
        }, t.prototype.showCharacter = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.writer.showCharacter(t);
        }, t.prototype.hideCharacter = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.writer.hideCharacter(t);
        }, t.prototype.animateCharacter = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.comp.setIsQuizzing(!1), this.writer.animateCharacter(t);
        }, t.prototype.animateStroke = function(t) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            return this._ensureNotDestroyed(), this.comp.setIsQuizzing(!1), this.writer.animateStroke(t, e);
        }, t.prototype.loopCharacterAnimation = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.comp.setIsQuizzing(!1), this.writer.loopCharacterAnimation(t);
        }, t.prototype.showOutline = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.writer.showOutline(t);
        }, t.prototype.hideOutline = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.writer.hideOutline(t);
        }, t.prototype.updateColor = function(t, e) {
            var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return this._ensureNotDestroyed(), this.writer.updateColor(t, e, r);
        }, t.prototype.quiz = function() {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            return this._ensureNotDestroyed(), this.comp.setIsQuizzing(!0), this.writer.quiz(t);
        }, t.prototype.cancelQuiz = function() {
            return this._ensureNotDestroyed(), this.comp.setIsQuizzing(!1), this.writer.cancelQuiz();
        }, t.prototype.setCharacter = function(t) {
            return this._ensureNotDestroyed(), this.comp.setIsQuizzing(!1), this.writer.setCharacter(t);
        }, t.prototype.trigger = function(t, e) {
            this.writer.target.trigger(t, e);
        }, t.prototype.destroy = function() {
            this.isDestroyed || (this.comp.disconnectContext(), this.writer.target.removeAllListeners(), 
            this.writer.cancelQuiz(), this.writer.hideCharacter(), this.writer.hideOutline(), 
            this.isDestroyed = !0);
        }, t;
    }();
    e.default = u;
}, function(t, e) {
    t.exports = require("../miniprogram_npm/hanzi-writer/index.js");
}, function(t, e, r) {
    var n, o = (n = r(4)) && n.__esModule ? n : {
        default: n
    }, i = function() {
        function t(e) {
            var r = this;
            !function(t, e) {
                if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
            }(this, t), this.view = e, this.eventEmitter = new o.default(), wx.createSelectorQuery().in(e).select("#writer-canvas").fields({
                node: !0,
                size: !0
            }).exec(function(t) {
                var e = t && t[0];
                if (e && e.node) {
                    var n = (wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync()).pixelRatio;
                    r.canvas = e.node, r.canvas.width = e.width * n, r.canvas.height = e.height * n, 
                    r.ctx = r.canvas.getContext("2d"), r.ctx.scale(n, n);
                }
            });
        }
        return t.prototype.addPointerStartListener = function(t) {
            this.eventEmitter.addListener("pointerStart", t);
        }, t.prototype.addPointerMoveListener = function(t) {
            this.eventEmitter.addListener("pointerMove", t);
        }, t.prototype.addPointerEndListener = function(t) {
            this.eventEmitter.addListener("pointerEnd", t);
        }, t.prototype.trigger = function(t, e) {
            var r = this;
            this._getClientBoundingRect().then(function(n) {
                r.eventEmitter.trigger(t, function(t, e) {
                    return {
                        preventDefault: function() {},
                        getPoint: function() {
                            return {
                                x: t.touches[0].clientX - e.left,
                                y: t.touches[0].clientY - e.top
                            };
                        }
                    };
                }(e, n));
            });
        }, t.prototype.removeAllListeners = function() {
            return this.eventEmitter.removeAllListeners();
        }, t.prototype.getContext = function() {
            return this.ctx;
        }, t.prototype._getClientBoundingRect = function() {
            var t = this;
            return new Promise(function(e) {
                t.view.createSelectorQuery().select("#writer-canvas").boundingClientRect(e).exec();
            });
        }, t;
    }();
    i.init = function(t) {
        return new i(t);
    }, t.exports = i;
}, function(t, e, r) {
    e.__esModule = !0;
    var n = function() {
        function t() {
            !function(t, e) {
                if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
            }(this, t), this._listeners = {};
        }
        return t.prototype.addListener = function(t, e) {
            this._listeners[t] || (this._listeners[t] = []), this._listeners[t].push(e);
        }, t.prototype.trigger = function(t, e) {
            this._listeners[t] && this._listeners[t].forEach(function(t) {
                return t(e);
            });
        }, t.prototype.removeAllListeners = function() {
            this._listeners = {};
        }, t;
    }();
    e.default = n;
}, function(t, e, r) {
    e.__esModule = !0, e.removeEmptyKeys = function(t) {
        var e = {};
        return Object.keys(t).forEach(function(r) {
            var n = t[r];
            null != n && (e[r] = n);
        }), e;
    };
}, function(t, e, r) {
    e.__esModule = !0;
    var n = function(t) {
        return "https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/" + encodeURIComponent(t) + ".json";
    };
    e.default = function(t, e, r) {
        wx.request({
            url: n(t),
            header: {
                "content-type": "application/json"
            },
            success: function(t) {
                e(t.data);
            },
            fail: r
        });
    };
} ]);