const t = require("./2F60139420666E4F49067B93AFBBF977.js"), e = require("./80D38AD520666E4FE6B5E2D251DBF977.js"), i = "https://cdn.nbuu.net/pinyin/pindu/", n = "https://mp-f8b2202e-3122-48e4-9c72-9407860f72c5.cdn.bspapp.com/", r = {};

Object.keys(e).forEach(t => {
    const i = e[t].audio;
    i && i.startsWith(n) && (!r[i] || t.length < r[i].length) && (r[i] = t);
});

const s = {
    a: "āáǎà",
    e: "ēéěè",
    i: "īíǐì",
    o: "ōóǒò",
    u: "ūúǔù",
    v: "ǖǘǚǜ"
}, u = (t, e) => Object.prototype.hasOwnProperty.call(t, e), a = t => String(t || "").trim().toLowerCase().normalize("NFC").replace(/u:/g, "ü");

function o(e) {
    const i = a(e).replace(/ü/g, "v");
    return u(t, i) ? t[i] : null;
}

function c(t) {
    let i = a(t), n = 0;
    for (const t of Object.keys(s)) i = i.replace(new RegExp("[" + s[t] + "]", "g"), e => {
        const i = s[t].indexOf(e) + 1;
        return n = n && n !== i ? -1 : i, t;
    });
    i = i.replace(/ü/g, "v").replace(/^([jqx])v/, "$1u");
    const r = i.match(/^([a-z]+)([1-5])$/);
    if (r) {
        if (n && n !== Number(r[2])) return "";
    } else {
        if (!(/^[a-z]+$/.test(i) && n > 0)) return "";
        i += n;
    }
    return u(e, i) ? i : "";
}

function p(t) {
    const i = c(t);
    return i ? e[i] : null;
}

function l(t) {
    const r = c(t), s = r && e[r];
    return s && "unavailable" !== s.audioStatus ? s.audio.startsWith(n) ? i + r + ".mp3" : s.audio : "";
}

function d(t, e) {
    const n = o(t);
    return n ? "pages-diandu" === e ? n.audio : i + n.audio.split("/").pop() : "";
}

function f(t, e) {
    const n = String(t || "");
    if (!n) return "";
    if (/^https?:\/\//i.test(n)) {
        if (u(r, n)) return l(r[n]);
        if (n.startsWith(i)) {
            const t = l(n.slice(i.length).split(/[?#]/)[0].replace(/\.mp3$/i, ""));
            if (t) return t;
        }
        return n;
    }
    const s = n.split("/").pop().replace(/\.mp3$/i, ""), a = p(s);
    if (a) return "pages-pindu" === e && a.practiceAudio ? a.practiceAudio : l(s);
    return o(s) ? d(s, e) : "le" === s ? i + "le.mp3" : "";
}

module.exports = {
    basic: t,
    readings: e,
    getBasic: o,
    getReading: p,
    normalizeReadingId: c,
    getBasicAudio: d,
    getReadingAudio: l,
    resolveAudio: f,
    audioCandidates: function(t) {
        if (!t) return [];
        const e = /^https?:\/\//i.test(t) ? f(t) : t, r = [ e ];
        if (e.startsWith(i)) {
            const t = p(e.slice(i.length).split(/[?#]/)[0].replace(/\.mp3$/i, ""));
            t && t.audio.startsWith(n) && r.push(t.audio);
        }
        return r;
    }
};