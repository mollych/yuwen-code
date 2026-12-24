const t = [ "一", "二", "三", "四", "五", "六" ];

const e = [ {
    id: 0,
    text: "一年级"
}, {
    id: 1,
    text: "1 咏鹅 唐·骆宾王"
}, {
    id: 2,
    text: "2 悯农(其一) 唐·李绅"
}, {
    id: 3,
    text: "3 江南 汉乐府"
}, {
    id: 4,
    text: "4 画 唐·王维"
}, {
    id: 5,
    text: "5 古朗月行(其一) 唐·李白"
}, {
    id: 6,
    text: "6 春晓 唐·孟浩然"
}, {
    id: 7,
    text: "7 风 唐·李峤"
}, {
    id: 8,
    text: "8 赠汪伦 唐·李白"
}, {
    id: 9,
    text: "9 静夜思 唐·李白"
}, {
    id: 10,
    text: "10 寻隐者不遇 唐·贾岛"
}, {
    id: 11,
    text: "11 池上 唐·白居易"
}, {
    id: 12,
    text: "12 小池 宋·杨万里"
}, {
    id: 13,
    text: "13 画鸡 明·唐寅"
}, {
    id: 0,
    text: "二年级"
}, {
    id: 14,
    text: "14 梅花 宋·王安石"
}, {
    id: 15,
    text: "15 小儿垂钓 唐·胡令能"
}, {
    id: 16,
    text: "16 登鹳雀楼 唐·王之涣"
}, {
    id: 17,
    text: "17 望庐山瀑布 唐·李白"
}, {
    id: 18,
    text: "18 江雪 唐·柳宗元"
}, {
    id: 19,
    text: "19 夜宿山寺 唐·李白"
}, {
    id: 20,
    text: "20 敕勒歌 北朝民歌"
}, {
    id: 21,
    text: "21 村居 清·高鼎"
}, {
    id: 22,
    text: "22 咏柳 唐·贺知章"
}, {
    id: 23,
    text: "23 草 唐·白居易"
}, {
    id: 24,
    text: "24 晓出净慈寺送林子方 宋·杨万里"
}, {
    id: 25,
    text: "25 绝句 唐·杜甫"
}, {
    id: 26,
    text: "26 悯农(其二) 唐·李绅"
}, {
    id: 27,
    text: "27 舟夜书所见 清·查慎行"
}, {
    id: 0,
    text: "三年级"
}, {
    id: 28,
    text: "28 所见 清·袁枚"
}, {
    id: 29,
    text: "29 山行 唐·杜牧"
}, {
    id: 30,
    text: "30 赠刘景文 宋·苏轼"
}, {
    id: 31,
    text: "31 夜书所见 宋·叶绍翁"
}, {
    id: 32,
    text: "32 望天门山 唐·李白"
}, {
    id: 33,
    text: "33 饮湖上初晴后雨 宋·苏轼"
}, {
    id: 34,
    text: "34 望洞庭 唐·刘禹锡"
}, {
    id: 35,
    text: "35 早发白帝城 唐·李白"
}, {
    id: 36,
    text: "36 采莲曲 唐·王昌龄"
}, {
    id: 37,
    text: "37 绝句 唐·杜甫"
}, {
    id: 38,
    text: "38 惠崇春江晚景 宋·苏轼"
}, {
    id: 39,
    text: "39 三衢道中 宋·曾几"
}, {
    id: 40,
    text: "40 忆江南 唐·白居易"
}, {
    id: 41,
    text: "41 元日 宋·王安石"
}, {
    id: 42,
    text: "42 清明 唐·杜牧"
}, {
    id: 43,
    text: "43 九月九日忆山东兄弟 唐·王维"
}, {
    id: 44,
    text: "44 滁州西涧 唐·韦应物"
}, {
    id: 45,
    text: "45 大林寺桃花 唐·白居易"
}, {
    id: 0,
    text: "四年级"
}, {
    id: 46,
    text: "46 鹿柴 唐·王维"
}, {
    id: 47,
    text: "47 暮江吟 唐·白居易"
}, {
    id: 48,
    text: "48 题西林壁 宋·苏轼"
}, {
    id: 49,
    text: "49 雪梅 宋·卢钺"
}, {
    id: 50,
    text: "50 嫦娥 唐·李商隐"
}, {
    id: 51,
    text: "51 出塞 唐·王昌龄"
}, {
    id: 52,
    text: "52 凉州词 唐·王翰"
}, {
    id: 53,
    text: "53 夏日绝句 宋·李清照"
}, {
    id: 54,
    text: "54 四时田园杂兴(二十五) 宋·范成大"
}, {
    id: 55,
    text: "55 宿新市徐公店 宋·杨万里"
}, {
    id: 56,
    text: "56 清平乐·村居 宋·辛弃疾"
}, {
    id: 57,
    text: "57 卜算子·咏梅 毛泽东"
}, {
    id: 58,
    text: "58 江畔独步寻花 唐·杜甫"
}, {
    id: 59,
    text: "59 蜂 唐·罗隐"
}, {
    id: 60,
    text: "60 独坐敬亭山 唐·李白"
}, {
    id: 61,
    text: "61 芙蓉楼送辛渐 唐·王昌龄"
}, {
    id: 62,
    text: "62 塞下曲(其二) 唐·卢纶"
}, {
    id: 63,
    text: "63 墨梅 元·王冕"
}, {
    id: 0,
    text: "五年级"
}, {
    id: 64,
    text: "64 黄鹤楼送孟浩然之广陵 唐·李白"
}, {
    id: 65,
    text: "65 示儿 宋·陆游"
}, {
    id: 66,
    text: "66 题临安邸 宋·林升"
}, {
    id: 67,
    text: "67 已亥杂诗 清·龚自珍"
}, {
    id: 68,
    text: "68 山居秋暝 唐·王维"
}, {
    id: 69,
    text: "69 枫桥夜泊 唐·张继"
}, {
    id: 70,
    text: "70 长相思 清·纳兰性德"
}, {
    id: 71,
    text: "71 渔歌子 唐·张志和"
}, {
    id: 72,
    text: "72 四时田园杂兴（三十一） 宋·范成大"
}, {
    id: 73,
    text: "73 稚子弄冰 宋·杨万里"
}, {
    id: 74,
    text: "74 村晚 宋·雷震"
}, {
    id: 75,
    text: "75 游子吟 唐·孟郊"
}, {
    id: 76,
    text: "76 鸟鸣涧 唐·王维"
}, {
    id: 77,
    text: "77 从军行 唐·王昌龄"
}, {
    id: 78,
    text: "78 送元二使安西 唐·王维"
}, {
    id: 79,
    text: "79 秋夜将晓出篱门迎凉有感 宋·陆游"
}, {
    id: 80,
    text: "80 凉州词 唐·王之涣"
}, {
    id: 81,
    text: "81 乡村四月 宋·翁卷"
}, {
    id: 0,
    text: "六年级"
}, {
    id: 82,
    text: "82 宿建德江 唐·孟浩然"
}, {
    id: 83,
    text: "83 六月二十七日望湖楼醉书 宋·苏轼"
}, {
    id: 84,
    text: "84 西江月·夜行黄沙道中 宋·辛弃疾"
}, {
    id: 85,
    text: "85 七律·长征 毛泽东"
}, {
    id: 86,
    text: "86 春日 宋·朱熹"
}, {
    id: 87,
    text: "87 浪淘沙 唐·刘禹锡"
}, {
    id: 88,
    text: "88 江南春 唐·杜牧"
}, {
    id: 89,
    text: "89 书湖阴先生壁 宋·王安石"
}, {
    id: 90,
    text: "90 寒食 唐·韩翃"
}, {
    id: 91,
    text: "91 迢迢牵牛星"
}, {
    id: 92,
    text: "92 十五夜望月 唐·王建"
}, {
    id: 93,
    text: "93 长歌行 汉乐府"
}, {
    id: 94,
    text: "94 马诗 唐·李贺"
}, {
    id: 95,
    text: "95 石灰吟 明·于谦"
}, {
    id: 96,
    text: "96 竹石 明·郑燮"
} ], i = function() {
    const i = [];
    let d = null;
    return e.forEach(t => {
        0 === t.id ? (d && i.push(d), d = {
            name: t.text,
            poems: []
        }) : (d || (d = {
            name: "",
            poems: []
        }), d.poems.push(function(t, e) {
            const i = e.match(/^(\d+)\s+(.*)$/);
            if (!i) return {
                id: t,
                num: "",
                title: e,
                author: ""
            };
            const d = parseInt(i[1], 10), x = i[2].replace(/\t/g, " ").trim(), n = x.split(/\s+/);
            if (n.length >= 2) {
                const e = n[n.length - 1];
                if (e.includes("·") || /^[唐宋元明清汉北]|毛泽东/.test(e)) return {
                    id: t,
                    num: d,
                    title: n.slice(0, -1).join(" "),
                    author: e
                };
            }
            return {
                id: t,
                num: d,
                title: x,
                author: ""
            };
        }(t.id, t.text)));
    }), d && i.push(d), i.map((e, i) => ({
        name: e.name,
        numText: t[i] || i + 1,
        poems: e.poems
    }));
}();

module.exports = {
    CN_NUM: t,
    grades: i,
    totalCount: i.reduce((t, e) => t + e.poems.length, 0)
};