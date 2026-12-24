const e = require("./0473C5D120666E4F6215ADD6A47BF977.js"), r = require("./78A14B5120666E4F1EC7235654BBF977.js"), n = require("./328596B520666E4F54E3FEB2E8CBF977.js"), i = e => JSON.parse(JSON.stringify(e)), t = (e, r) => Object.prototype.hasOwnProperty.call(e, r), a = e => null != e && "" !== e && /^\d+$/.test(String(e));

function o(r) {
    return t(e, r) ? {
        character: r,
        readingIds: e[r].slice(),
        strokeUrl: d(r)
    } : null;
}

function u(e) {
    return {
        character: e.h,
        pinyin: e.p,
        readingId: n.normalizeReadingId(e.ps) || null,
        radical: void 0 === e.b ? null : e.b,
        strokeCount: void 0 === e.s ? null : e.s,
        structure: void 0 === e.j ? null : e.j,
        words: i(e.c || []),
        meaningGroups: {
            primary: i(e.ym || []),
            extra: i(e.jm || [])
        },
        exampleSentence: e.z || "",
        mediaId: a(e.g) ? Number(e.g) : null,
        audioPreference: "1" === String(e.x) ? "words" : "1" === String(e.y) ? "character" : "reading"
    };
}

function s(e) {
    return a(e) ? {
        previewUrl: r.mediaBase + "hanziGif/" + e + ".jpg",
        imageUrl: r.mediaBase + "xiangxingImg/" + e + ".png",
        svgUrl: r.mediaBase + "hanziSvg/" + e + ".png",
        voiceUrl: r.mediaBase + "zuciVoice/" + e + ".mp3"
    } : {
        previewUrl: "",
        imageUrl: "",
        svgUrl: "",
        voiceUrl: ""
    };
}

function d(e) {
    return e ? require("./8FF0D31120666E4FE996BB16A56BF977.js").httpsUrl.replace(/\/$/, "") + "/radicals/strokes/" + e.codePointAt(0) : "";
}

module.exports = {
    getResources: function(e) {
        return require("./0CC87C8620666E4F6AAE14813BABF977.js").getResources(e);
    },
    getCharacter: o,
    getCharacterAudio: function(e, r) {
        const i = o(e);
        if (!i) return "";
        const t = r ? n.normalizeReadingId(r) : 1 === i.readingIds.length ? i.readingIds[0] : "";
        return i.readingIds.indexOf(t) >= 0 ? n.getReadingAudio(t) : "";
    },
    normalizeCourseCharacter: u,
    getCourseResources: function(e) {
        const i = u(e), t = s(i.mediaId), a = i.readingId ? n.getReadingAudio(i.readingId) : e.ps ? r.dictionaryAudioBase + encodeURIComponent(e.ps) + ".mp3" : "";
        let o = a;
        return "words" === i.audioPreference && t.voiceUrl ? o = t.voiceUrl : "character" === i.audioPreference && i.character && (o = r.characterAudioBase + encodeURIComponent(i.character) + ".mp3"), 
        {
            ...t,
            voiceUrl: o,
            readingAudio: a
        };
    },
    getPictureResources: s,
    resolveLegacyReadingAudio: function(e) {
        const i = String(e || "");
        if (!i.startsWith(r.dictionaryAudioBase)) return i;
        const t = i.slice(r.dictionaryAudioBase.length).replace(/\.mp3$/, "");
        return n.getReadingAudio(t) || i;
    },
    getStrokeUrl: d,
    getAssessmentAudio: function(e) {
        return a(e) ? r.mediaBase + "ziLiangVoice/" + e + ".mp3" : "";
    },
    getEvolutionImage: function(e) {
        return a(e) ? r.evolutionBase + e + ".png" : "";
    },
    getEndpoint: function(e, n = {}) {
        const i = r.endpoints[e];
        if (!i) throw new Error("Unknown hanzi endpoint: " + e);
        const t = i.ownApi ? require("./8FF0D31120666E4FE996BB16A56BF977.js").httpsUrl.replace(/\/$/, "") + "/" : r.apiBase;
        if (i.pathParam) {
            const e = n[i.pathParam];
            if (null == e) throw new Error("Missing hanzi parameter: " + i.pathParam);
            return t + i.path + "/" + encodeURIComponent(e);
        }
        const a = i.params.map(e => {
            if (void 0 === n[e] || null === n[e]) throw new Error("Missing hanzi parameter: " + e);
            return e + "=" + encodeURIComponent(n[e]);
        }).join("&");
        return t + i.path + (a ? "?" + a : "");
    },
    adaptRemoteWord: function(e = {}) {
        const r = n.normalizeReadingId(e.readingId || e.ps || e.pinyin) || null;
        return {
            ...e,
            character: e.name || e.h || "",
            readingId: r,
            audio: t(e, "evolution_image") ? e.audio || "" : n.getReadingAudio(r) || e.audio || "",
            radical: void 0 === e.bushou ? null : e.bushou,
            strokeCount: void 0 === e.bihua ? null : e.bihua,
            structure: void 0 === e.jiegou ? null : e.jiegou,
            traditional: void 0 === e.fanti ? null : e.fanti,
            wubi: void 0 === e.wubi ? null : e.wubi,
            english: void 0 === e.english ? null : e.english,
            words: Array.isArray(e.zuci) ? e.zuci.slice() : String(e.zuci || "").split(/[,，]/).filter(Boolean),
            exampleSentence: e.zaoju || "",
            meaningHtml: e.shiyi || "",
            evolutionImage: e.evolution_image || ""
        };
    }
};