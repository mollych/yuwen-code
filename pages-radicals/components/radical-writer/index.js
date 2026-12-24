const t = require("../../C982B3A220666E4FAFE4DBA53B130A77.js"), i = require("../../7E9986E420666E4F18FFEEE3E9430A77.js"), e = require("../../5312743420666E4F35741C332CF20A77.js"), {
    getRadicalStrokes: r
} = require("../../757C870220666E4F131AEF059C030A77.js");

Component({
    properties: {
        codepoint: Number,
        character: String,
        eligible: Boolean,
        tracing: Boolean,
        targetGlyph: String
    },
    data: {
        loading: !1,
        error: "",
        drawingError: "",
        stroke: 0,
        totalStrokes: 0,
        busy: !1,
        radicalHighlighted: !1
    },
    observers: {
        "codepoint, character, eligible, targetGlyph": function() {
            this._ready && !this._hidden && this.load();
        }
    },
    lifetimes: {
        ready() {
            this._ready = !0, this.initInk(), this.load();
        },
        detached() {
            this._ready = !1, this.dispose();
        }
    },
    pageLifetimes: {
        hide() {
            this._hidden = !0, this.dispose();
        },
        show() {
            this._hidden = !1, this._ready && this.load();
        }
    },
    methods: {
        dispose() {
            this._generation = (this._generation || 0) + 1, this._writer && this._writer.destroy(), 
            this._writer = null;
        },
        async load() {
            this.dispose(), this.clearInk();
            const s = this._generation;
            if (this.setData({
                loading: !!this.properties.eligible,
                error: "",
                stroke: 0,
                busy: !1,
                radicalHighlighted: !1
            }), this.properties.eligible && this.properties.codepoint) try {
                const a = await t.animation(this.properties.codepoint);
                if (!this._ready || this._hidden || s !== this._generation) return;
                if (!Array.isArray(a.strokes) || !a.strokes.length) throw Error("笔顺资源暂时不可用");
                const n = r(this.properties.character, this.properties.targetGlyph, a), h = n.length > 0, o = {
                    ...a,
                    radStrokes: n
                };
                this.setData({
                    totalStrokes: a.strokes.length
                }), this._writer = i(e, {
                    id: "writer",
                    page: this,
                    character: this.properties.character,
                    padding: 12,
                    showCharacter: !0,
                    showOutline: !0,
                    strokeColor: "#447d53",
                    radicalColor: "#df4b43",
                    outlineColor: "#dce6d6",
                    strokeAnimationSpeed: .5,
                    delayBetweenStrokes: 450,
                    charDataLoader: (t, i) => i(o),
                    onLoadCharDataSuccess: () => {
                        s === this._generation && this.setData({
                            loading: !1,
                            radicalHighlighted: h
                        });
                    },
                    onLoadCharDataError: () => {
                        s === this._generation && this.setData({
                            loading: !1,
                            error: "笔顺加载失败，可重试或先观察范字"
                        });
                    }
                });
            } catch (t) {
                t = t;
                s === this._generation && this._ready && this.setData({
                    loading: !1,
                    error: "笔顺加载失败，可重试或先观察范字"
                });
            }
        },
        async play() {
            if (!this._writer || this.data.loading || this.data.busy) return;
            const t = this._generation, i = this._writer;
            this.setData({
                busy: !0,
                stroke: 0
            });
            try {
                if (await i.hideCharacter({
                    duration: 0
                }), t !== this._generation) return;
                await i.animateCharacter();
            } catch (i) {
                i = i;
                t === this._generation && this.setData({
                    error: "播放失败，请重试"
                });
            } finally {
                t === this._generation && this.setData({
                    busy: !1
                });
            }
        },
        async step() {
            if (!this._writer || this.data.loading || this.data.busy) return;
            const t = this._generation, i = this._writer, e = this.data.stroke % this.data.totalStrokes;
            this.setData({
                busy: !0
            });
            try {
                if (0 === e && await i.hideCharacter({
                    duration: 0
                }), t !== this._generation) return;
                await i.animateStroke(e), t === this._generation && this.setData({
                    stroke: e + 1
                });
            } catch (i) {
                i = i;
                t === this._generation && this.setData({
                    error: "播放失败，请重试"
                });
            } finally {
                t === this._generation && this.setData({
                    busy: !1
                });
            }
        },
        initInk() {
            this.createSelectorQuery().select("#ink").fields({
                node: !0,
                size: !0
            }).exec(t => {
                if (!this._ready) return;
                const i = t && t[0] && t[0].node;
                if (!i) return void this.setData({
                    drawingError: "当前设备无法打开描写画布，可改用纸笔"
                });
                const e = wx.getWindowInfo ? wx.getWindowInfo().pixelRatio : wx.getSystemInfoSync().pixelRatio;
                i.width = 220 * e, i.height = 220 * e, this._ink = i.getContext("2d"), 
                this._ink.scale(e, e), this._ink.strokeStyle = "#eea14b", this._ink.lineWidth = 8, 
                this._ink.lineCap = "round", this._ink.lineJoin = "round";
            });
        },
        clearInk() {
            this._ink && this._ink.clearRect(0, 0, 220, 220), this._drawing = !1;
        },
        touchStart(t) {
            if (!this.properties.tracing || !this._ink) return;
            const i = t.touches[0];
            i && (this._drawing = !0, this._ink.beginPath(), this._ink.moveTo(i.x, i.y));
        },
        touchMove(t) {
            if (!this._drawing || !this._ink) return;
            const i = t.touches[0];
            i && (this._ink.lineTo(i.x, i.y), this._ink.stroke());
        },
        touchEnd() {
            this._drawing = !1;
        }
    }
});