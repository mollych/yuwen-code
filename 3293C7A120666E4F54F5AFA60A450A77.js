module.exports = function({
    windowWidth: i,
    windowHeight: n
}) {
    return i >= 768 || i >= 600 && n >= i;
};