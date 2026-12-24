const e = require("../3CC1BC7520666E4F5AA7D472CA8BF977.js"), s = require("./C3C9D77620666E4FA5AFBF71C3730A77.js"), r = e => JSON.parse(JSON.stringify(e));

module.exports = {
    ...s,
    getResources: e.getResources,
    getImageList: () => r(require("./AC69FA6320666E4FCA0F9264DA830A77.js")),
    getAssessment: () => r(require("./3F125D8720666E4F597435806A630A77.js"))
};