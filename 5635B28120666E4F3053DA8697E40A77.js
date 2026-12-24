const t = require("miniprogram_npm/crypto-js/index.js");

module.exports = class {
    constructor(e, i, s, r) {
        this.key = e || "woshinibaba12356", this.iv = i || "8NONwyJtHesysWpM", this.mode = s || t.mode.CBC, 
        this.padding = r || t.pad.Pkcs7;
    }
    encrypt(e) {
        if (!e) return "";
        const i = t.enc.Utf8.parse(this.key), s = t.enc.Utf8.parse(this.iv);
        return t.AES.encrypt(e, i, {
            iv: s,
            mode: this.mode,
            padding: this.padding
        }).toString();
    }
    decrypt(e) {
        if (!e) return "";
        try {
            const i = t.enc.Utf8.parse(this.key), s = t.enc.Utf8.parse(this.iv);
            return t.AES.decrypt(e, i, {
                iv: s,
                mode: this.mode,
                padding: this.padding
            }).toString(t.enc.Utf8);
        } catch (t) {
            t = t;
            return e;
        }
    }
};