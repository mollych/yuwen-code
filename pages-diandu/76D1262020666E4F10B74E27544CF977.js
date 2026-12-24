const {
    basic: e
} = require("../328596B520666E4F54E3FEB2E8CBF977.js"), {
    groups: u,
    toneGroups: n
} = require("../ED6129C720666E4F8B0741C07ADBF977.js");

module.exports = {
    shengmu: {
        title: "声母听写",
        questionCount: 23,
        values: u.shengmu,
        audioKeys: u.shengmu.reduce((u, n) => (u[n] = e[n].readingIds[0], u), {})
    },
    yunmu: {
        title: "韵母听写",
        questionCount: 24,
        values: u.yunmu
    },
    zhengti: {
        title: "整体认读音节听写",
        questionCount: 16,
        values: u.zhengti
    },
    yindiao: {
        title: "音调听写",
        questionCount: 20,
        values: [],
        toneGroups: n
    }
};