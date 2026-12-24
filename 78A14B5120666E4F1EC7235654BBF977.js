module.exports = {
    mediaBase: "https://cdn.nbuu.net/pinyin/",
    dictionaryAudioBase: "https://fanyiapp.cdn.bcebos.com/zhdict/mp3/",
    characterAudioBase: "https://resource-cdn.tuxiaobei.com/pinyin_mina/audio/word/",
    evolutionBase: "https://cdn.nbuu.net/pinyin/kantushizi/image/",
    apiBase: "https://pinyin-mina.tuxiaobei.com/api/",
    endpoints: {
        wordDetail: {
            path: "kantushizi/words",
            params: [ "word_id" ],
            ownApi: !0,
            pathParam: "word_id"
        },
        wordDetailList: {
            path: "kantushizi/words",
            params: [ "unit_id" ],
            ownApi: !0
        },
        wordUnit: {
            path: "v1/word/unit",
            params: []
        },
        wordList: {
            path: "v1/word/list",
            params: [ "unit_id" ]
        },
        wordTest: {
            path: "v1/word/test",
            params: [ "word_id" ]
        },
        pinyinWordUnit: {
            path: "v2/pinyin-word/unit",
            params: [ "difficulty" ]
        },
        pinyinWordList: {
            path: "v2/pinyin-word/list",
            params: [ "unit_id", "difficulty" ]
        },
        pinyinWordTest: {
            path: "v2/pinyin-word/test",
            params: [ "word_id" ]
        }
    }
};