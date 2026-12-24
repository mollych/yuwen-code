function e(e, r = {}) {
    return require("./19BE357420666E4F7FD85D7349250A77.js").get("/hanzi-resources" + e, r, {
        noAuth: !0
    }).then(e => {
        if (!e || 200 !== Number(e.code) || !e.data || "object" != typeof e.data) throw new Error("图片资源暂时无法加载");
        return e.data;
    });
}

module.exports = {
    images: r => e("/images", {
        ids: r.join(",")
    }),
    character: r => e("/characters/" + encodeURIComponent(r))
};