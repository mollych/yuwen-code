module.exports = {
    isInPolygon: function(t, a) {
        for (var r = t.x, n = t.y, e = 0, h = 0, o = a.length, u = o - 1; h < o; u = h, 
        h++) {
            var M = a[h].x, i = a[h].y, y = a[u].x, x = a[u].y;
            if ((M - r) * (r - y) >= 0 && (i - n) * (n - x) >= 0 && (r - M) * (x - i) == (n - i) * (y - M)) return "on";
            var f = Math.atan2(i - n, M - r) - Math.atan2(x - n, y - r);
            f >= Math.PI ? f -= 2 * Math.PI : f <= -Math.PI && (f += 2 * Math.PI), 
            e += f;
        }
        return 0 !== Math.round(e / Math.PI);
    },
    getSideLen: function(t, a) {
        var r, n;
        return r = Math.abs(t.x - a.x), n = Math.abs(t.y - a.y), Math.sqrt(Math.pow(r, 2) + Math.pow(n, 2));
    },
    getDeg: function(t, a) {
        var r, n;
        return r = t.x - a.x, n = t.y - a.y, 180 * Math.atan(n / r) / Math.PI + (r > 0 ? 180 : 0);
    },
    rayCasting: function(t, a) {
        for (var r = t.x, n = t.y, e = !1, h = 0, o = a.length, u = o - 1; h < o; u = h, 
        h++) {
            var M = a[h].x, i = a[h].y, y = a[u].x, x = a[u].y;
            if (M === r && i === n || y === r && x === n) return "on";
            if (i < n && x >= n || i >= n && x < n) {
                var f = M + (n - i) * (y - M) / (x - i);
                if (f === r) return "on";
                f > r && (e = !e);
            }
        }
        return !!e;
    },
    isInCircle: function(t, a, r) {
        if (0 === r) return !1;
        var n = Math.abs(a.x - t.x), e = Math.abs(a.y - t.y);
        return n * n + e * e <= r * r;
    }
};