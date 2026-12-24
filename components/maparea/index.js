var e = require("../../210E2E1320666E4F47684614C3650A77.js"), t = require("../../A6F1F13020666E4FC0979937C25BF977.js"), a = t.isInPolygon, i = t.getSideLen, r = t.getDeg, o = (t.rayCasting, 
t.isInCircle);

Component({
    properties: {
        img: String,
        fitToScreen: {
            type: Boolean,
            value: !1
        },
        tapFeedback: {
            type: Boolean,
            value: !1
        },
        mode: {
            type: String,
            value: "widthFix"
        },
        hrefAreas: Object,
        noHrefAreas: Object,
        hrefAreaColor: {
            type: String,
            value: "#fff"
        },
        noHrefAreaColor: {
            type: String,
            value: "red"
        },
        debug: {
            type: Boolean,
            value: !1
        }
    },
    data: {
        imgSrc: "",
        mapHrefAreas: {},
        mapNoHrefAreas: {},
        tapFeedbacks: [],
        layoutReady: !1,
        imageGeneration: 0
    },
    observers: {
        "img, mode, hrefAreas, noHrefAreas, fitToScreen": function() {
            this.init();
        },
        hrefAreaColor: function(e) {
            e && this.setData({
                hrefColor: e
            });
        },
        noHrefAreaColor: function(e) {
            e && this.setData({
                noHrefColor: e
            });
        }
    },
    lifetimes: {
        attached: function() {
            this._attached = !0, this._detached = !1, this.init();
        },
        detached: function() {
            this._detached = !0, this._attached = !1, this._layoutRevision = (this._layoutRevision || 0) + 1, 
            this._geometryReady = !1, clearTimeout(this._tapFeedbackTimer), this._tapFeedbackTimer = null;
        }
    },
    pageLifetimes: {
        show: function() {
            this.refreshImageLayout();
        },
        hide: function() {
            this.clearTapFeedback(), this._layoutRevision = (this._layoutRevision || 0) + 1, 
            this._geometryReady = !1;
        },
        resize: function() {
            this.refreshImageLayout();
        }
    },
    methods: {
        refreshImageLayout: function() {
            var e = this, t = e._layoutRevision = (e._layoutRevision || 0) + 1;
            e._geometryReady = !1, wx.nextTick(function() {
                !e._detached && t === e._layoutRevision && e.imgOWidth > 0 && e.imgOheight > 0 && e.resizeImage();
            });
        },
        clearTapFeedback: function() {
            clearTimeout(this._tapFeedbackTimer), this._tapFeedbackTimer = null, 
            this.data && this.data.tapFeedbacks && this.data.tapFeedbacks.length && this.setData({
                tapFeedbacks: []
            });
        },
        showTapFeedback: function(e) {
            if (this.data && this.data.tapFeedback) {
                this.clearTapFeedback();
                var t = this, a = this._tapFeedbackId = (this._tapFeedbackId || 0) + 1;
                this.setData({
                    tapFeedbacks: [ {
                        id: a,
                        x: e.x,
                        y: e.y
                    } ]
                }), this._tapFeedbackTimer = setTimeout(function() {
                    t._tapFeedbackTimer = null, t.setData({
                        tapFeedbacks: []
                    });
                }, 500);
            }
        },
        resizeImage: function() {
            var e = this;
            if (!e._detached) {
                var t = e._layoutRevision = (e._layoutRevision || 0) + 1;
                if (e._geometryReady = !1, e.clearTapFeedback(), e.data && e.data.fitToScreen) {
                    if (e.imgOWidth > 0 && e.imgOheight > 0) {
                        var a = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(), i = a.safeArea ? Math.max(0, a.screenHeight - a.safeArea.bottom) : 0, r = Math.max(1, a.windowWidth - 24), o = Math.max(1, a.windowHeight - 96 - i), s = Math.min(r / e.imgOWidth, o / e.imgOheight);
                        e.img = e.img || {}, e.img.xScale = e.img.yScale = s, e.setData({
                            fittedWidth: e.imgOWidth * s,
                            fittedHeight: e.imgOheight * s,
                            xScale: s,
                            yScale: s,
                            layoutReady: !1,
                            "mapHrefAreas.poly": e.initPolyOffset("mapHrefAreas"),
                            "mapNoHrefAreas.poly": e.initPolyOffset("mapNoHrefAreas")
                        }, function() {
                            e._detached || t !== e._layoutRevision || wx.nextTick(function() {
                                e._imageLoaded && e.initQuery(t);
                            });
                        });
                    }
                } else e.initQuery(t);
            }
        },
        init: function() {
            var e = this;
            if (!e._detached) {
                e.clearTapFeedback();
                var t = e._layoutRevision = (e._layoutRevision || 0) + 1, a = e._source !== e.data.img, i = {
                    mapHrefAreas: e.data.hrefAreas || {},
                    mapNoHrefAreas: e.data.noHrefAreas || {},
                    hrefColor: e.data.hrefAreaColor,
                    noHrefColor: e.data.noHrefAreaColor,
                    imgMode: e.data.fitToScreen ? "aspectFit" : {
                        aspectFill: !0,
                        aspectFit: !0,
                        widthFix: !0,
                        heightFix: !0
                    }[e.data.mode] ? e.data.mode : "widthFix",
                    layoutReady: !1
                };
                e._geometryReady = !1, a && (e._source = e.data.img, e._imageGeneration = (e._imageGeneration || 0) + 1, 
                e._imageLoaded = !1, e.imgOWidth = e.imgOheight = 0, e.img = {}, 
                e.hrefAreas = [], e.noHrefAreas = [], e.target = {}, i.imgSrc = e.data.fitToScreen ? "" : e.data.img, 
                i.fittedWidth = i.fittedHeight = 0, i.xScale = i.yScale = 0, i.imageGeneration = e._imageGeneration);
                var r = e._imageGeneration;
                e.setData(i, function() {
                    !e._detached && r === e._imageGeneration && e._attached && (e._imageLoaded ? t === e._layoutRevision && e.resizeImage() : e.data.fitToScreen && e.prepareImage());
                });
            }
        },
        prepareImage: function() {
            var t = this, a = t._source, i = t._imageGeneration;
            if (a && t._preloadingGeneration !== i) {
                t._preloadingGeneration = i;
                var r = e.peekImageInfo(a);
                r ? o(r) : e.getImageInfo(a).then(o, function() {
                    o(null);
                });
            }
            function o(e) {
                t._detached || i !== t._imageGeneration || (e && e.width > 0 && e.height > 0 && (t.imgOWidth = e.width, 
                t.imgOheight = e.height, t.resizeImage()), t.setData({
                    imgSrc: e && e.path ? e.path : a
                }));
            }
        },
        initQuery: function(e, t) {
            var a = this;
            if (!a._detached && (void 0 === e && (e = a._layoutRevision = (a._layoutRevision || 0) + 1), 
            e === a._layoutRevision && a.imgOWidth > 0 && a.imgOheight > 0)) {
                var i = a._queryRevision = (a._queryRevision || 0) + 1, r = a._imageGeneration;
                void 0 === t && (t = 2), wx.createSelectorQuery().in(a).selectAll("#maparea-img,.nohref-area,.href-area").boundingClientRect(function(i) {
                    if (o()) {
                        var r = (i || []).filter(function(e) {
                            return e && "maparea-img" === e.id;
                        })[0], s = a.data.fitToScreen;
                        if (!r || !(r.width > 0 && r.height > 0) || s && (Math.abs(r.width - a.data.fittedWidth) > 1 || Math.abs(r.height - a.data.fittedHeight) > 1)) return a._geometryReady = !1, 
                        a.setData({
                            layoutReady: !1
                        }), void (t > 0 && wx.nextTick(function() {
                            o() && a.initQuery(e, t - 1);
                        }));
                        var n = a.data.fittedWidth / a.imgOWidth;
                        a.img = {
                            top: r.top,
                            left: r.left,
                            width: r.width,
                            height: r.height,
                            dataset: r.dataset,
                            id: r.id,
                            oWidth: a.imgOWidth,
                            oHeight: a.imgOheight,
                            xScale: s ? n : r.width / a.imgOWidth,
                            yScale: s ? n : r.height / a.imgOheight
                        }, a.hrefAreas = [], a.noHrefAreas = [], (i || []).forEach(function(e) {
                            e && e.dataset && "maparea-img" !== e.id && (e.dataset.nohref ? a.noHrefAreas.push(e) : e.dataset.shape && a.hrefAreas.push(e));
                        }), a.initScale(), a.setData({
                            layoutReady: !0
                        }, function() {
                            o() && (a._geometryReady = !0);
                        });
                    }
                }).exec();
            }
            function o() {
                return !a._detached && e === a._layoutRevision && i === a._queryRevision && r === a._imageGeneration;
            }
        },
        initPolyOffset: function(e) {
            var t = this, a = (t.data[e] || {}).poly || [];
            for (var o in a) {
                var s, n, d, h, c, g = [], f = [], m = [], l = [], y = [];
                for (var u in a[o].coords) {
                    a[o].coords[u].x = a[o].coords[u].x, a[o].coords[u].y = a[o].coords[u].y, 
                    g.push(a[o].coords[u].x), f.push(a[o].coords[u].y);
                    var p = parseInt(u) + 1 >= parseInt(a[o].coords.length) ? 0 : parseInt(u) + 1, _ = a[o].coords[u].x, v = a[o].coords[u].y, x = {};
                    x = {
                        p1: {
                            x: a[o].coords[u].x,
                            y: a[o].coords[u].y
                        },
                        p2: {
                            x: a[o].coords[p].x,
                            y: a[o].coords[p].y
                        }
                    };
                    var S = a[o].coords[u].x == a[o].coords[p].x, b = a[o].coords[u].y == a[o].coords[p].y, A = i(x.p1, x.p2), R = r(x.p1, x.p2);
                    x.x = _, x.y = v, x.sameX = S, x.sameY = b, x.cLen = A, x.deg = R, 
                    m.push(x);
                }
                s = (l = g.sort(function(e, t) {
                    return e - t;
                })).shift(), d = (c = l.pop()) - s, n = (y = f.sort(function(e, t) {
                    return e - t;
                })).shift();
                var H = y.pop();
                h = H - n, a[o].maxVal = H > c ? H : c, a[o].offset = {
                    x: s,
                    y: n,
                    w: d,
                    h: h
                };
                var k = "mapNoHrefAreas" == e ? t.data.debug ? "1px dashed " + t.data.noHrefColor : "none" : t.data.debug ? "1px dashed " + t.data.hrefColor : "none";
                for (var w in m) {
                    var F = m[w], O = (F.p2.x - F.p1.x) * t.img.xScale, I = (F.p2.y - F.p1.y) * t.img.yScale, T = Math.sqrt(O * O + I * I), W = 180 * Math.atan2(I, O) / Math.PI;
                    F.style = "top:" + (F.y - n) * t.img.yScale + "px;left:" + (F.x - s) * t.img.xScale + "px;width:" + T + "px;height:1px;border-bottom:" + k + ";transform:rotate(" + W + "deg);";
                }
                a[o].polyLines = m;
            }
            return a;
        },
        imgLoad: function(e) {
            if (!this._detached) {
                var t = (e.currentTarget || e.target || {}).dataset || {};
                void 0 !== t.generation && Number(t.generation) !== this._imageGeneration || e.detail.width > 0 && e.detail.height > 0 && (this._imageLoaded = !0, 
                this.imgOWidth = e.detail.width, this.imgOheight = e.detail.height, 
                this.resizeImage());
            }
        },
        imgError: function(e) {
            if (!this._detached) {
                var t = (e.currentTarget || e.target || {}).dataset || {};
                void 0 !== t.generation && Number(t.generation) !== this._imageGeneration || (this._layoutRevision = (this._layoutRevision || 0) + 1, 
                this._imageLoaded = this._geometryReady = !1, this.setData({
                    layoutReady: !1
                }), this.data.imgSrc !== this._source && this.setData({
                    imgSrc: this._source
                }));
            }
        },
        initScale: function() {
            var e = this, t = e.initPolyOffset("mapHrefAreas"), a = e.initPolyOffset("mapNoHrefAreas");
            e.setData({
                xScale: e.img.xScale,
                yScale: e.img.yScale,
                "mapHrefAreas.poly": t,
                "mapNoHrefAreas.poly": a
            });
        },
        isInArea: function(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "href", i = this, r = !1, s = !1, n = JSON.parse(JSON.stringify("href" == t ? i.hrefAreas : i.noHrefAreas));
            for (var d in "href" == t && i.target.dataset && i.target.dataset.shape && (i.target = {}), 
            n) if ("circle" == n[d].dataset.shape) {
                var h = {
                    x: e.x / i.img.xScale,
                    y: e.y / i.img.yScale
                };
                if (r = o(h, n[d].dataset.coords, n[d].dataset.r), "href" == t && r && (i.target = n[d]), 
                r) break;
            } else if ("rect" == n[d].dataset.shape || "poly" == n[d].dataset.shape) {
                var c = [];
                for (var g in "rect" == n[d].dataset.shape ? (c.push(n[d].dataset.coords[0]), 
                c.push({
                    x: n[d].dataset.coords[0].x,
                    y: n[d].dataset.coords[1].y
                }), c.push(n[d].dataset.coords[1]), c.push({
                    x: n[d].dataset.coords[1].x,
                    y: n[d].dataset.coords[0].y
                })) : c = n[d].dataset.coords, c) c[g].x = c[g].x * i.img.xScale, 
                c[g].y = c[g].y * i.img.yScale;
                if (r = a(e, c), "href" == t && r && (i.target = n[d]), r) break;
            }
            return "href" == t && (s = i.isInArea(e, "nohref")), "href" == t && s && (i.target = {}), 
            "href" == t ? !(!r || s) : !!r;
        },
        imgtap: function(e) {
            if (this._geometryReady && !this._detached) {
                var t = this, a = e.detail, i = {
                    x: a.x - t.img.left,
                    y: a.y - t.img.top
                };
                t.isInArea(i) ? (t.showTapFeedback(i), t.triggerEvent("inside", {
                    instance: t,
                    opoint: a,
                    point: i,
                    param: t.target.dataset.param,
                    target: t.target
                })) : t.triggerEvent("outside", {
                    instance: t,
                    target: t.target
                });
            }
        }
    }
});