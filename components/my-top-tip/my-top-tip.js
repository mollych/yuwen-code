const t = require("../../3293C7A120666E4F54F5AFA60A450A77.js");

Component({
    data: {
        showTips: !1,
        tipStyle: "",
        arrowStyle: ""
    },
    lifetimes: {
        attached: function() {
            this._tipAttached = !0, this._tipPageVisible = !0, this._tipClosed = !1, 
            this._tipRequestId = (this._tipRequestId || 0) + 1, this._tipAppShowHandler = () => {
                this._tipAttached && (this._tipClosed = !1, this.updateTipPosition(), 
                this.refreshAddedState());
            }, "function" == typeof wx.onAppShow && wx.onAppShow(this._tipAppShowHandler), 
            this.updateTipPosition(), this.refreshAddedState();
        },
        detached: function() {
            this._tipAttached = !1, this._tipRequestId++, "function" == typeof wx.offAppShow && this._tipAppShowHandler && wx.offAppShow(this._tipAppShowHandler), 
            this._tipAppShowHandler = null;
        }
    },
    pageLifetimes: {
        show: function() {
            this._tipPageVisible = !0, this.updateTipPosition(), this.refreshAddedState();
        },
        hide: function() {
            this._tipPageVisible = !1, this._tipRequestId++, this._tipAttached && this.setData({
                showTips: !1
            });
        },
        resize: function() {
            this.updateTipPosition();
        }
    },
    methods: {
        closeTips: function() {
            this._tipClosed = !0, this._tipRequestId++, this.setData({
                showTips: !1
            });
        },
        refreshAddedState: function() {
            if (!this._tipAttached || !this._tipPageVisible || this._tipClosed) return;
            const t = ++this._tipRequestId;
            let i = !1;
            this.setData({
                showTips: !1
            });
            const e = e => {
                !i && this._tipAttached && this._tipPageVisible && !this._tipClosed && t === this._tipRequestId && (i = !0, 
                this.setData({
                    showTips: !e
                }));
            };
            if ("function" == typeof wx.checkIsAddedToMyMiniProgram) try {
                wx.checkIsAddedToMyMiniProgram({
                    success: t => e(!!t && !0 === t.added),
                    fail: () => e(!1)
                });
            } catch (t) {
                t = t;
                e(!1);
            } else e(!1);
        },
        updateTipPosition: function() {
            if (!this._tipAttached) return;
            let i = "";
            try {
                const e = "function" == typeof wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync(), s = wx.getMenuButtonBoundingClientRect(), h = e.windowWidth;
                if (Number.isFinite(h) && h > 60 && s && Number.isFinite(s.left) && s.left >= 0 && Number.isFinite(s.width) && s.width > 0) {
                    const o = t(e), p = o ? 20 : 12, n = Math.min(h - 2 * p, o ? 368 : 304), d = s.left + s.width / 4, a = Math.max(16, Math.min(n - 30, h - d - p - 6));
                    i = `right:${Math.round(100 * a) / 100}px;`;
                }
            } catch (t) {}
            this.setData({
                arrowStyle: i
            });
        }
    }
});