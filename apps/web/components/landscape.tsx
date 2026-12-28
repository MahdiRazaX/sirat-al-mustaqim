"use client";

import { useEffect, useRef } from "react";

type Scene = "valley" | "oasis";

// Original symbolic illustrations for the opening and Turath stories.
// Provide the visible interpretation label in the parent, next to its text.
export function Landscape({scene}: {scene: Scene}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let scheduled = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(scheduled);
      scheduled = requestAnimationFrame(() => paint(element, scene));
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(scheduled);
    };
  }, [scene]);
  return <canvas ref={ref} aria-hidden="true" className="sirat-landscape"/>;
}

function paint(el: HTMLCanvasElement, scene: Scene) {
    const W = Math.min(1640, el.clientWidth), H = Math.min(780, el.clientHeight);
    const phone = W <= 700 && !!el.closest(".sirat-cover .opening");
    const limit = phone ? Math.min(3, Math.sqrt(2400000 / Math.max(1,W*H))) : 2;
    const k = Math.min(window.devicePixelRatio || 1, limit);
    const size = [scene,W,H,k,phone].join("-");
    if (!W || !H || el.dataset.dim === size)
        return;
    el.dataset.dim = size;
    const context = el.getContext("2d");
    if (!context)
        return;
    const c = context, desert = scene === "oasis", small = W < 540;
    el.width = Math.round(W * k);
    el.height = Math.round(H * k);
    c.scale(el.width / W, el.height / H);
    // Seed the grain and foliage so that the composition stays still on rerender.
    let seed = desert ? 1984 : 197;
    const R = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const { sin, PI, pow, min, abs, floor } = Math;
    const hash = (x: number) => { const n = sin(x * 391.722 + 78) * 37941.32; return n - floor(n); };
    const noise = (x: number) => { const a = floor(x), u = x - a; return (hash(a) * (1 - u) + hash(a + 1) * u) - .5; };
    const hills = (x: number) => noise(x / 77) * 55 + noise(x / 31) * 22 + noise(x / 14) * 10 + noise(x / 6) * 5 + noise(x / 2) * 2 + noise(x) * .75;
    const path = (p: number[], col: string | CanvasGradient, l = .7, fill = false) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let j = 2; j < p.length; j += 2)
        c.lineTo(p[j], p[j + 1]); if (fill) {
        c.fillStyle = col;
        c.fill();
    }
    else {
        c.strokeStyle = col;
        c.lineWidth = l;
        c.stroke();
    } };
    const line = (x: number, y: number, xx: number, yy: number, col: string, l = .6) => path([x, y, xx, yy], col, l);
    function ellipse(x: number, y: number, w: number, h: number, col: string) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, w, h, 0, 0, PI * 2); c.fill(); }
    const gradient = (a: number, b: number, colors: string[]) => { const g = c.createLinearGradient(0, a, 0, b); colors.forEach((s, j) => g.addColorStop(j / (colors.length - 1), s)); return g; };
    const sky = gradient(0, H, desert ? ['#f5eedc', '#f9edcf', '#edd9b3'] : ['#f5f1e4', '#fffbeb', '#ece2c7']);
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H);
    const sx = W * (desert ? .699 : .5), sy = H * (desert ? (small ? .63 : .41) : .8);
    const halo = c.createRadialGradient(sx, sy, 0, sx, sy, W * .44);
    halo.addColorStop(0, "#fff9e1");
    halo.addColorStop(.38, "#faf3daaa");
    halo.addColorStop(1, "#f6e8c700");
    c.fillStyle = halo;
    c.fillRect(0, 0, W, H);
    if (desert) {
        const a = min(W * .063, H * .15);
        ellipse(sx, sy, a, a, '#e6c182a3');
        ellipse(sx, sy, a - .95, a - .95, '#f6dba1');
        for (let i = 0; i < 70; i++) {
            const y = R() * a * 2 - a;
            const w = Math.sqrt(a * a - y * y);
            line(sx - w, sy + y, sx + w, sy + y, '#f9e7bc83', .8);
        }
    }
    for (let i = 0; i < (desert ? 19 : 10); i++) {
        const x = R() * W, y = R() * H * .53 + 20, len = R() * W * .19;
        for (let j = 0; j < 32; j++) {
            const a = R() * len;
            line(x + a * .85, y + R() * 4, x + a + len * .42, y + R() * 4, "#c6aa771f", R() * .6);
        }
    }
    const scenic = (x: number) => desert ? 1 : .45 + abs(x / W - .5);
    // Layer irregular ridge profiles, then clip fine ink hatching to each slope.
    const peak = (x: number, i: number) => {
        const z = x / W, t = abs(z - .5) * 2;
        if (desert)
            return H * ((small ? .77 : .61) + i * .076) - hills(x + 523 * i) * (.62 + i * .04) - (sin(8 * z + i * 6) * .03 * H);
        const rise = small ? .32 : .55;
        return H * (.85 + i * .057 - (rise - i * .043) * pow(t, 1.64) + .033 * sin(x / W * 19 + i * 16) * t) - hills(x + 641 * i) * (.11 + t * (small ? .6 : 1.42));
    };
    const mountain = (i: number, base: string, stroke: string, shade: string) => {
        const ridge = [];
        for (let x = -3; x <= W + 3; x++)
            ridge.push(x, peak(x, i));
        path([...ridge, W + 4, H, -3, H], gradient(H * .22, H, [base, base, '#eee5cf']), .7, true);
        path(ridge, stroke, .62);
        c.save();
        c.beginPath();
        c.moveTo(-2, H);
        for (let j = 0; j < ridge.length; j += 2)
            c.lineTo(ridge[j], ridge[j + 1]);
        c.lineTo(W + 3, H);
        c.closePath();
        c.clip();
        for (let x = -70; x < W + 80; x += .65 + R() * 1.3) {
            const y = peak(x, i), diff = (peak(x + 4, i) - peak(x - 3, i)) / 7;
            const tilt = (x < W * .5 ? -.64 : .78) + .39 * noise(x * .089 + i * 120);
            const d = (13 + R() * min(160, H * .36)) * (.8 + .4 * noise(x / 28));
            const a = R() > .53, light = diff * tilt > -.2;
            const points = [x, y + R() * 3], mx = x + noise(x * .15) * 14;
            c.globalAlpha = (light ? .3 : .78) * scenic(x) * (.32 + .68 * R());
            for (let v = 3; v < d; v += 4)
                points.push(x + v * tilt + noise(v / 12 + mx * .04) * v * .21 + noise(v / 60 + x * .01) * v * .16 + R(), y + v + R() * 2);
            path(points, light ? (a ? '#fffff4' : stroke) : shade, .32 + R() * .8);
            if (!light && R() < .55)
                for (let v = 0; v < d; v += 2 + R() * 3)
                    line(x + v * tilt, y + v, x + v * tilt + R() * 7, y + v + 2, shade, .37);
        }
        c.restore();
    };
    if (desert) {
        mountain(0, '#e4cfac', '#a9845766', '#8f693b99');
        mountain(1, '#d3be99', '#a6805599', '#82572f88');
    }
    else {
        mountain(0, '#eae8d8', '#b5ad8d9c', '#8279538a');
        mountain(1, '#e0e0c9', '#988f7588', '#65694dad');
        mountain(2, '#c6cfb9', '#79887199', '#395746aa');
        mountain(3, '#b9c4ac', '#67795fbb', '#385645b5');
        mountain(4, '#8da28c', '#567260aa', '#204432aa');
    }
    function palm(x: number, y: number, height: number, ink: string, lean = 0) {
        const s = height / 100;
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        for (let j = -2.1; j <= 2.1; j += .55) {
            const points = [], dx = lean * .68;
            for (let v = 0; v < 69; v += 2)
                points.push(j * (1 - .007 * v) + lean * v / 68 + dx * sin(v / 68 * PI) + R() * .6, -v);
            path(points, R() < .16 ? '#a5885a' : ink, .93);
        }
        for (let v = 3; v < 65; v += 1.9 + R() * .7) {
            const dx = lean * v / 68 + lean * .68 * sin(v / 68 * PI);
            path([dx - 2, v * -1, dx, -v - 1.8 * R(), dx + 2, -v + .4], '#ddc391', .24);
        }
        c.translate(lean, -67);
        for (let j = 0; j < 18; j++) {
            const direction = j % 2 === 0 ? 1 : -1, u = j / 18, span = direction * (12 + R() * 11 + sin(u * PI) * 17) * (1 - .5 * u), rise = 3 + R() * 6 + u * 17, fall = rise * 2 + 18 - 54 * u + R() * 7;
            const pos = (t: number) => [t * span, -rise * t * 2 + fall * t * t];
            const points = [];
            for (let n = 0; n <= 32; n++) {
                const t = n / 32, [a, b] = pos(t);
                points.push(a, b);
                if (n < 3)
                    continue;
                const size = (4 + R() * 5) * (.24 + sin(t * PI) * .82), off = direction * size * (.3 + .69 * u);
                path([a, b, a + off * .77, b + size * (.16 - u * .6), a + off, b + size * (1 - u * .85 + R() * .19)], ink, .18 + R() * .34);
                if (n % 2 === 0)
                    line(a, b, a + direction * R() * 2, b - R() * 2, ink, .19);
            }
            path(points, ink, .74);
        }
        c.restore();
    }
    function cypress(x: number, y: number, h: number, ink: string) {
        const w = h * (.03 + R() * .068);
        line(x, y, x - .5, y - h, ink, 1);
        for (let j = 0; j < 170; j++) {
            const f = R(), width = w * pow(sin(PI * f), .68) * (1.14 - f * .5);
            const x1 = x + (R() - .5) * width * 1.6, y1 = y - h * (f * .88 + .08);
            line(x1, y1, x1 + (x1 - x) * .5, y1 - R() * h * .12, ink, .4 + R() * .7);
        }
    }
    if (desert) {
        // The settlement, palm grove and foreground grow darker toward the right margin.
        const floorY = H * (small ? .878 : .81);
        c.fillStyle = gradient(floorY, H, ['#e3cfa8', '#f1dbb3', '#dfc699']);
        c.fillRect(0, floorY, W, H - floorY);
        for (let j = 0; j < 3000; j++) {
            const x = R() * W, y = floorY + R() * (H - floorY);
            line(x, y, x + R() * 30, y + noise(x / 12) * 2, R() < .49 ? '#89653b4f' : '#fff4cd8f', .45);
        }
        for (let i = 0; i < 72; i++) {
            const x = (.37 + R() * .66) * W, y = floorY + R() * 10, s = (small ? .52 : 1) * (.3 + R() * .73), w = (6 + R() * 34) * s, h = (8 + R() * 20) * s;
            c.fillStyle = R() < .5 ? '#c6a77b' : '#d9bf91';
            c.fillRect(x, y - h, w, h);
            c.fillStyle = '#a38665';
            c.fillRect(x + w * .69, y - h + 2, w * .31, h - 2);
            line(x - 1, y - h, x + w + 1, y - h, '#7c5a35', .55);
            for (let f = 0; f < w - 1; f += 3) {
                line(x + f, y - h, x + f, y - h - R() * 3, '#84693cbc', .8);
            }
            for (let j = 0; j < 4; j++)
                c.fillRect(x + (j * .16 + .06) * w, y - h * .65, 1.4 * s, 3.5 * s);
            for (let j = 0; j < 18; j++)
                line(x + R() * w, y - h + R() * h, x + w * .8, y - h / 2, '#865c3114', .4);
            if (R() < .39)
                palm(x, y, (15 + R() * 40) * s, '#7868399e', R() * 7 - 3);
        }
        for (let i = 0; i < 30; i++)
            palm((.76 + R() * .3) * W, floorY + R() * 21, 25 + R() * 75, '#695b36ac', R() * 14 - 7);
        const ph = min(W * .41, H * .795);
        palm(W * .985, H * .96, ph * .76, '#625135cc', -4);
        palm(W * .784, H * .91, ph * .57, '#735b32cf', 6);
        palm(W * .9, H * .98, ph, '#494328ef', -9);
        for (let j = 0; j < 4200; j++) {
            const x = R() * W, y = H * (.99 - .12 * pow(x / W, 6)) + R() * 17, sz = R() * 26 * pow(x / W, 2);
            line(x, y, x + R() * 16 - 7, y - sz, R() < .46 ? '#66532fac' : '#987641ad', .8);
        }
        const wash = c.createLinearGradient(0, 0, W, 0);
        wash.addColorStop(0, '#f9f4e8');
        wash.addColorStop(.25, '#f9f4e8f7');
        wash.addColorStop(.55, '#f9f4e8b8');
        wash.addColorStop(.82, '#f9f4e800');
        c.fillStyle = wash;
        c.fillRect(0, 0, W, H);
        if (small) {
            c.fillStyle = gradient(0, H, ['#f9f4e8f0', '#f9f4e8ec', '#f9f4e800']);
            c.fillRect(0, 0, W, H);
        }
    }
    else {
        for (let j = 0; j < 5; j++) {
            const edge = (x: number) => H * (.855 + j * .045 - (.20 - j * .014) * pow(abs(2 * x / W - 1), 1.22) + sin(x / W * 14 + j * 3) * .028) + hills(x + 240 * j) * .17;
            const linePts = [];
            for (let x = 0; x <= W; x++)
                linePts.push(x, edge(x));
            path([...linePts, W, H, 0, H], ['#dddaba', '#c8ccb2', '#abb99c', '#90a58d', '#78917a'][j], .5, true);
            path(linePts, '#6573568f', .8);
            for (let n = 0; n < W * 1.6; n++) {
                const x = R() * W, y = edge(x), dy = R() * (H - y);
                line(x, y + dy, x + R() * 14, y + dy + R() * 3 - 2, R() < .62 ? '#3a594982' : '#fff5ceac', R() * .83);
            }
            for (let n = 0; n < W * .08; n++) {
                const x = R() * W, wt = pow(abs(2 * x / W - 1), 3);
                if (R() < wt + .1)
                    cypress(x, edge(x) + 3, (6 + R() * (j + 2) * 4) * (.33 + wt), ['#677865aa', '#5166529a', '#475c40bb', '#41553abd', '#274737cd'][j]);
            }
        }
        for (const [x, h] of [[.028, .37], [.057, .25], [.096, .18], [.883, .145], [.937, .27], [.966, .24], [.993, .32]]) {
            cypress(x * W, H * (.99 - (abs(x - .5) - .38) * .63), min(H * h, W * h * .65), '#254c3bb0');
        }
        // Leave an open path through the middle of the valley.
        const road = (t: number) => W * (.501 + .057 * sin(t * 7 - .4) * t - .05 * t * t), span = (t: number) => W * (.002 + .058 * pow(t, 2.25));
        let last: number[] | undefined;
        for (let j = 0; j < 242; j++) {
            const t = j / 240, x = road(t), y = H * (.847 + t * .159), w = span(t);
            const pts = [x - w - R() * 2, y, x + w + R() * 2, y];
            line(pts[0], pts[1], pts[2], pts[3], R() < .33 ? '#dcc38f' : '#f4e6c3', 1.1);
            if (last) {
                line(last[0], last[1], pts[0], y, '#8a7951ab', .72);
                line(last[2], last[3], pts[2], y, '#987845bd', .65);
            }
            last = pts;
        }
        if (phone) {
            // Muted sky behind the reading, with detail left in the foothills.
            const skyTone = gradient(0, H, ['#274e49a6', '#606b596e', '#8a785f60', '#47564756', '#162f3042']);
            c.fillStyle = skyTone;
            c.fillRect(0, 0, W, H);
            const glow = c.createRadialGradient(W*.5,H*.39,0,W*.5,H*.39,Math.max(W*.55,H*.42));
            glow.addColorStop(0, '#e9dbc06b');
            glow.addColorStop(1, '#e9dbc000');
            c.fillStyle = glow;
            c.fillRect(0, 0, W, H);
        } else {
            const wash = c.createRadialGradient(W * .5, H * .34, H * .25, W * .5, H * .3, W * .54 + H * .22);
            wash.addColorStop(0, '#fbf7ebf2');
            wash.addColorStop(.37, '#fbf7ebcc');
            wash.addColorStop(.83, '#fbf7eb21');
            wash.addColorStop(1, '#fbf7eb00');
            c.fillStyle = wash;
            c.fillRect(0, 0, W, H);
            if (small) {
                c.fillStyle = gradient(0, H, ['#fbf7ebd6', '#fbf7ebd7', '#fbf7eb00']);
                c.fillRect(0, 0, W, H);
            }
        }
    }
    for (let j = 0; j < 6; j++) {
        const x = W * (desert ? .53 : .15) + R() * W * .12, y = H * (desert ? .18 : .24) + R() * 26, s = 2 + R() * 4;
        if (W > 600)
            path([x - s, y - 1, x - s * .45, y - 1.2, x, y + .4, x + s * .55, y - 2, x + s * 1.12, y - 2.5], '#695536ac', .66);
    }
    for (let j = 0; j < min(60000, W * H * .176); j++) {
        const x = R() * W, y = R() * H;
        c.fillStyle = R() < .53 ? '#71542510' : '#fffde932';
        c.fillRect(x, y, .5 + R(), .62);
    }
}
