const {
    audioCandidates: e
} = require("./328596B520666E4F54E3FEB2E8CBF977.js");

function o(e, o) {
    const d = e._pageAudio;
    if (!d) return;
    (o ? [ o ] : Object.keys(d)).forEach(e => {
        const o = d[e];
        if (delete d[e], o) try {
            o.stop();
        } finally {
            o.destroy();
        }
    });
}

function d(e) {
    e._audioPageHidden = !0, o(e);
}

module.exports = {
    playPageAudio: function(d, i, n, a, u = {}) {
        if (o(d, n), !a || d._audioPageHidden || d._audioPageDisposed) return;
        const t = d._pageAudio || (d._pageAudio = {}), r = e(a);
        return function e(o) {
            if (d._audioPageHidden || d._audioPageDisposed) return;
            const a = i.createInnerAudioContext({
                useWebAudioImplement: !1 !== u.useWebAudioImplement
            });
            t[n] = a;
            const s = e => o => {
                t[n] === a && (delete t[n], a.destroy(), !e || d._audioPageHidden || d._audioPageDisposed || e(o));
            }, g = s(d => {
                o + 1 < r.length ? e(o + 1) : u.onError && u.onError(d);
            });
            a.onEnded(s(u.onEnded)), a.onError(g), u.onPlay && a.onPlay(() => {
                t[n] !== a || d._audioPageHidden || d._audioPageDisposed || u.onPlay();
            });
            try {
                a.src = r[o], a.play();
            } catch (e) {
                e = e;
                g(e);
            }
            return a;
        }(0);
    },
    stopPageAudio: o,
    hidePageAudio: d,
    showPageAudio: function(e) {
        e._audioPageHidden = !1;
    },
    disposePageAudio: function(e) {
        e._audioPageDisposed = !0, d(e);
    }
};