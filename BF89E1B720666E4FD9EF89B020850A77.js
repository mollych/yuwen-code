const {
    MD5: n
} = require("miniprogram_npm/crypto-js/index.js");

module.exports = {
    wordAudioUrl: function(r) {
        if ("string" != typeof r || !r) return "";
        const t = n(r).toString();
        return "https://cdn.nbuu.net/pinyin/ciyu/" + t.slice(0, 2) + "/" + t + ".mp3";
    }
};