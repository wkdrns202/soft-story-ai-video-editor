// Original vector scene for the Last Train practice files. No external assets.
'use strict';
window.LastTrain = (() => {
  function createCanvas(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }
  const tau = Math.PI * 2,
    W = 1280,
    H = 720,
    FPS = 24,
    F = 240;
  const v = createCanvas(W, H);
  let c = v.getContext('2d', { alpha: false }),
    seed = 237;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const rect = (x, y, w, h, f) => {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
  };
  const oval = (x, y, a, b, f) => {
    c.fillStyle = f;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, tau);
    c.fill();
  };
  const poly = (p, f) => {
    c.fillStyle = f;
    c.beginPath();
    c.moveTo(...p[0]);
    p.slice(1).forEach((q) => c.lineTo(...q));
    c.closePath();
    c.fill();
  };
  function line(x, y, u, z, s, f) {
    c.strokeStyle = f;
    c.lineWidth = s;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, z);
    c.stroke();
  }
  function path(a, fill, s, b) {
    const p = new Path2D(a);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = b;
      c.stroke(p);
    }
  }
  function grad(y, t, colors) {
    const g = c.createLinearGradient(0, y, 0, t);
    colors.forEach(([a, b]) => g.addColorStop(a, b));
    return g;
  }
  function glow(x, y, r, col) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    rect(x - r, y - r, r * 2, r * 2, g);
  }
  function round(x, y, w, h, r, color) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fillStyle = color;
    c.fill();
  }
  function hill(points, fill, rough = 2) {
    const a = [];
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1],
        [x1, y1] = points[i];
      for (let x = x0; x < x1; x += 2) {
        let y = y0 + ((x - x0) / (x1 - x0)) * (y1 - y0) + (rnd() - 0.48) * rough;
        a.push([x, y]);
      }
    }
    poly([...a, [W + 5, 520], [-5, 520]], fill);
  }
  const xSun = 659,
    ySun = 308;
  function city(start, end, base, scale, color, warm) {
    let x = start;
    while (x < end) {
      const w = (9 + 17 * rnd()) * scale,
        h = (15 + 79 * rnd() ** 1.4) * scale,
        y = base - h;
      rect(x, y, w, h, color);
      rect(x, y + 2, 2.4 * scale, h - 2, warm ? '#ffbb8160' : '#ff9b8040');
      if (rnd() < 0.8) rect(x + w * 0.26, y - 4 * scale, w * 0.44, 5 * scale, color);
      if (rnd() < 0.25) rect(x + w * 0.52, y - 13 * scale, 1, 13 * scale, color);
      for (let j = y + 6 * scale; j < base - 2; j += 5 * scale)
        for (let k = x + 3.4 * scale; k < x + w - 2; k += 4.2 * scale)
          if (rnd() > 0.72)
            rect(k, j, 1.8 * scale, 1.5 * scale, rnd() < 0.7 ? '#ffc682cc' : '#ffe2b7ae');
      x += w + scale * (rnd() * 7 - 1);
    }
  }
  function bank() {
    seed = 852;
    rect(
      0,
      0,
      W,
      H,
      grad(0, 470, [
        [0, '#262351'],
        [0.27, '#72519a'],
        [0.52, '#e17c91'],
        [0.68, '#ff9b6c'],
        [0.91, '#ffc181'],
        [1, '#ffcf8b'],
      ]),
    );
    glow(xSun, 329, 437, '#ffbe7399');
    glow(xSun, ySun, 206, '#ffc765aa');
    glow(xSun, ySun, 124, '#ffdf85cc');
    oval(xSun, ySun, 85, 85, '#fff0b0');
    for (let i = 0; i < 156; i++) {
      let x = rnd() * W,
        y = rnd() * 204;
      oval(x, y, rnd() * 0.85 + 0.25, 0.7, '#ffe4cda0');
    }
    for (const [x, y, r] of [
      [153, 152, 4],
      [819, 84, 3],
      [499, 172, 2.5],
      [366, 65, 2.1],
      [1162, 118, 2.4],
      [608, 104, 1.8],
    ]) {
      poly(
        [
          [x - r, y],
          [x - 0.6, y - 0.6],
          [x, y - 1.45 * r],
          [x + 0.6, y - 0.6],
          [x + r, y],
          [x + 0.6, y + 0.6],
          [x, y + 1.45 * r],
          [x - 0.6, y + 0.6],
        ],
        '#fff1cf',
      );
      glow(x, y, r * 2.5, '#ffdebd75');
    }
    for (const [x, y, s] of [
      [-30, 221, 1.1],
      [129, 238, 0.62],
      [365, 276, 0.8],
      [796, 246, 1.4],
      [930, 222, 1.7],
      [1120, 199, 0.7],
      [22, 171, 0.75],
      [456, 324, 1.3],
      [714, 343, 1.08],
      [865, 182, 0.6],
    ]) {
      c.save();
      c.translate(x, y);
      c.scale(s, s);
      for (let j = 0; j < 16; j++) {
        let u = rnd() * 170,
          z = (0.5 - rnd()) * 10;
        oval(u, z, 7 + rnd() * 45, 0.5 + rnd() * 1.9, j % 3 ? '#ffe8bd33' : '#ffad884a');
      }
      c.restore();
    }
    path('M0 250 Q58 234 94 246 Q122 236 163 248 L333 251 L0 253Z', '#ffd1a25a');
    path(
      'M965 186 Q990 181 1049 181 Q1067 168 1122 172 Q1145 155 1190 162 Q1219 154 1281 144 L1281 184 L1100 184Z',
      '#ef93a357',
    );
    hill(
      [
        [-4, 314],
        [74, 305],
        [153, 288],
        [260, 336],
        [344, 313],
        [382, 325],
        [408, 319],
        [494, 350],
        [560, 353],
        [605, 370],
        [724, 375],
        [763, 365],
        [800, 368],
        [896, 320],
        [1026, 310],
        [1094, 263],
        [1133, 270],
        [1180, 253],
        [1285, 284],
      ],
      '#da7783',
      3,
    );
    hill(
      [
        [-4, 256],
        [93, 279],
        [164, 324],
        [212, 328],
        [270, 359],
        [379, 382],
        [485, 365],
        [502, 374],
        [573, 381],
        [620, 400],
        [715, 391],
        [844, 370],
        [916, 340],
        [971, 346],
        [1052, 321],
        [1094, 308],
        [1180, 315],
        [1285, 270],
      ],
      '#ae6384',
      3.5,
    );
    hill(
      [
        [-4, 347],
        [85, 322],
        [182, 363],
        [249, 386],
        [312, 384],
        [419, 394],
        [620, 434],
        [764, 410],
        [829, 394],
        [949, 329],
        [1024, 305],
        [1118, 356],
        [1170, 342],
        [1284, 326],
      ],
      '#744e80',
      4,
    );
    // Observation tower on a wooded ridge
    c.save();
    c.translate(1015, 320);
    poly(
      [
        [-8, 0],
        [-3.6, -85],
        [3.6, -85],
        [8, 0],
      ],
      '#54436f',
    );
    poly(
      [
        [-8, 0],
        [-3.6, -85],
        [-2.5, -85],
        [-4, 0],
      ],
      '#ed9689',
    );
    poly(
      [
        [-11, -94],
        [11, -94],
        [8, -80],
        [-8, -80],
      ],
      '#3f3969',
    );
    rect(-13.5, -92, 27, 3.7, '#413762');
    rect(-12, -89, 23, 1.6, '#ffa074');
    rect(-6, -104, 12, 10, '#524170');
    rect(-8, -102, 16, 1.7, '#ffa883');
    rect(-2.5, -128, 5, 25, '#524170');
    rect(-1, -166, 2, 38, '#453f73');
    rect(-2, -139, 4, 3, '#463a72');
    for (let j = 0; j < 3; j++) rect(-1, -158 + 8 * j, 2, 3, '#ffb095');
    oval(0, -165, 2, 2, '#fff4b7');
    glow(0, -165, 11, '#ff9e91bb');
    c.restore();
    city(-2, 1300, 448, 0.73, '#a06487', true);
    city(-6, 517, 458, 1.07, '#564876', false);
    city(770, 1300, 455, 0.97, '#594673', false);
    city(-5, 1300, 460, 0.5, '#494170', false);
    rect(0, 441, W, 22, '#443964');
    for (let i = 0; i < 120; i++) {
      let x = rnd() * W;
      rect(x, 442, rnd() * 15, 1.4, '#ffc17c94');
    }
    rect(
      0,
      451,
      W,
      269,
      grad(450, 720, [
        [0, '#f19a8a'],
        [0.21, '#c8718b'],
        [0.47, '#725790'],
        [1, '#282651'],
      ]),
    );
    for (let j = 0; j < 480; j++) {
      const x = rnd() * W,
        y = 451 + rnd() * 269;
      rect(x, y, rnd() * 50 + 2, rnd() * 2 + 0.3, rnd() > 0.5 ? '#35295d42' : '#ffb88736');
    }
    for (let j = 0; j < 280; j++) {
      let x = rnd() * W,
        y = 451 + rnd() * 62;
      if (Math.abs(x - xSun) > 112) rect(x, y, rnd() * 28 + 2, rnd() * 1.8 + 0.4, '#5f427253');
    }
  }
  function bridge() {
    const metal = '#27254e',
      edge = '#141936',
      inside = '#44355f';
    for (let x = -70; x < 1400; x += 260) {
      poly(
        [
          [x - 13, 464],
          [x + 13, 464],
          [x + 20, 546],
          [x - 20, 546],
        ],
        metal,
      );
      rect(x - 23, 536, 46, 14, edge);
      rect(x - 27, 547, 54, 5, metal);
      rect(x - 26, 478, 52, 10, edge);
      rect(x - 20, 488, 40, 5, inside);
      if (x < 660)
        poly(
          [
            [x + 13, 491],
            [x + 17, 491],
            [x + 21, 536],
            [x + 16, 536],
          ],
          '#ac607b',
        );
      else
        poly(
          [
            [x - 13, 491],
            [x - 17, 491],
            [x - 21, 536],
            [x - 16, 536],
          ],
          '#ac607b',
        );
      path(
        'M' +
          x +
          ' 536 Q' +
          (x + 130) +
          ' 391 ' +
          (x + 260) +
          ' 536 L' +
          (x + 260) +
          ' 470 H' +
          x +
          'Z',
        metal,
      );
      path('M' + (x + 13) + ' 519 Q' + (x + 130) + ' 404 ' + (x + 247) + ' 519', null, inside, 3);
      for (let j = 0; j < 32; j++)
        rect(
          x - 33 + rnd() * 31,
          552 + rnd() * 85,
          rnd() * 36 + 16,
          rnd() * 2.8 + 0.5,
          '#211d4561',
        );
      rect(x - 23, 552, 48, 5, '#28234799');
      rect(x - 32, 555, 64, 1.7, '#eb9482');
    }
    rect(0, 456, W, 18, metal);
    rect(0, 468, W, 5, edge);
    for (let x = 0; x < W; x += 30) {
      line(x, 456, x + 15, 467, 2, inside);
      line(x + 15, 467, x + 30, 456, 2, inside);
    }
    rect(0, 455, W, 2, '#b05b70');
    for (let x = 8; x < W; x += 28) {
      rect(x, 444, 2, 12, edge);
    }
    rect(0, 444, W, 1.8, edge);
    rect(0, 449, W, 1, edge);
    for (let x = 60; x < W; x += 240) {
      rect(x, 463, 6, 2.5, '#ffcf88');
      glow(x + 3, 464, 9, '#ff9b5b99');
    }
  }
  function poles() {
    for (let x = -68; x < 1510; x += 277) {
      path('M' + x + ' 386 q138.5 27 277 0', null, '#31264d', 1.55);
      path('M' + x + ' 393 q138.5 21 277 0', null, '#573958', 0.75);
      rect(x, 376, 4, 80, '#292442');
      rect(x - 10, 384, 20, 3, '#302342');
      rect(x - 4, 395, 12, 1.5, '#302342');
      line(x + 2, 405, x + 10, 386, 2, '#302342');
      rect(x - 2, 376, 8, 2, '#302342');
    }
  }
  function train(x) {
    // Cars are keyed from the nose. All axes remain on the rails.
    c.save();
    c.translate(x, 449);
    for (let car = 0; car < 4; car++) {
      c.save();
      c.translate(-car * 179, 0);
      const fg = '#30213d';
      const a = car === 0 ? 14 : 4,
        b = car === 3 ? 13 : 4;
      rect(-181, -12, 14, 7, fg);
      rect(-151, -38, 53, 4, fg);
      rect(-79, -38, 28, 3, fg);
      for (let j = 0; j < 2; j++) {
        let r = -152 + j * 112;
        rect(r, -7, 30, 7, fg);
        for (let d = 0; d < 2; d++) oval(r + 6 + 17 * d, -2, 5, 5, '#191935');
      }
      round(-175, -35, 175, 31, [b, a, 3, 3], '#432538');
      round(-174, -34, 173, 22, [b, a, 1, 1], '#eb6c53');
      rect(-173, -11, 171, 2.5, '#ffb661');
      rect(-173, -8, 171, 3, '#a34255');
      for (let i = 0; i < 10; i++) {
        const xx = -168 + 16.1 * i,
          light = ['#fcad56', '#ffde84', '#ffcf7c', '#fba660'][(i + car) % 4];
        if (i === 2 || i === 7) {
          rect(xx - 1, -30, 14, 23, '#74304b');
          rect(xx, -28, 5, 11, light);
          rect(xx + 6, -28, 5, 11, light);
          continue;
        }
        round(xx, -29, 13, 13, 2, fg);
        round(xx + 1, -28, 11, 10, 1.2, light);
        if ((i + car) % 3 === 1) {
          oval(xx + 6, -21, 2, 2.2, fg);
          rect(xx + 4, -20, 5, 2.5, fg);
        }
      }
      rect(-164, -35, 154, 1.6, '#ffbe78');
      if (car === 0) {
        path('M-8 -30 Q-2 -26 -1 -17 L-9 -17Z', fg);
        oval(-2, -14, 2.5, 2.8, '#fff5a7');
        glow(-2, -14, 13, '#fff0adcc');
        poly(
          [
            [0, -14],
            [54, -17],
            [54, -6],
            [0, -12],
          ],
          '#fff0a321',
        );
      }
      if (car === 3) {
        oval(-174, -12, 2.2, 2.2, '#ff4445');
        glow(-174, -12, 9, '#ff4445dd');
      }
      if (car === 1 || car === 3) {
        line(-62, -36, -75, -43, 1.6, fg);
        line(-75, -43, -60, -49, 1.5, fg);
        line(-71, -49, -47, -49, 1.7, fg);
      }
      c.restore();
    }
    c.restore();
  }
  function birds(t) {
    for (let k = 0; k < 5; k++) {
      const x = -227 + 173 * t + k * 40,
        y = 208 + k * 10 - 6.4 * t + 21 * Math.sin(t * 0.7 + k * 0.96);
      const a = Math.cos(2.8 * t + k * 1.1) * 5.2 - 1,
        s = [1, 0.78, 1.1, 0.9, 0.58][k];
      c.save();
      c.translate(x, y);
      c.scale(s, s);
      path(
        'M-11 ' +
          a +
          ' Q-3 ' +
          (a - 0.2) +
          ' 0 1 Q4 ' +
          (a - 1) +
          ' 10 ' +
          (a - 3) +
          ' Q4 ' +
          (a + 1) +
          ' 0 3 Q-3 ' +
          (a + 2) +
          ' -11 ' +
          a +
          'Z',
        '#432b56',
      );
      c.restore();
    }
  }
  function fore() {
    seed = 413;
    for (const flip of [false, true]) {
      c.save();
      if (flip) {
        c.translate(W, 0);
        c.scale(-1, 1);
        c.translate(-31, 44);
      }
      poly(
        [
          [0, 531],
          [65, 563],
          [136, 640],
          [256, 677],
          [346, 720],
          [0, 720],
        ],
        '#181834',
      );
      for (let k = 0; k < 190; k++) {
        let x = 32 + rnd() * 358,
          y = 551 + Math.pow(x / 400, 0.58) * 193 + rnd() * 41;
        let r = (rnd() * 0.78 + 0.33) * (1.16 - x / 800);
        const color = ['#131832', '#191936', '#222042', '#212042', '#111631'][k % 5];
        const angle = -1.45 + rnd() * 1.86;
        c.save();
        c.translate(x, y);
        c.rotate(angle);
        c.scale(r, r);
        line(0, 0, 0, -84, 1.6, color);
        for (let m = 0; m < 7; m++) {
          let yy = -12 - m * 10,
            d = m % 2 ? -1 : 1;
          path(
            'M0 ' +
              yy +
              'q ' +
              d * 17 +
              ' -2 ' +
              d * 31 +
              ' -24 q ' +
              d * -21 +
              ' 2 ' +
              d * -31 +
              ' 24',
            color,
          );
        }
        c.restore();
      }
      c.restore();
    }
  }
  function still(fn) {
    let s = createCanvas(W, H),
      ctx = c;
    c = s.getContext('2d');
    fn();
    c = ctx;
    return s;
  }
  const base = still(bank),
    top = still(() => {
      bridge();
      fore();
    }),
    polesOnly = still(poles);
  function render(idx) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= F)
      throw new RangeError('Invalid frame number');
    const t = idx / FPS,
      k = idx / F;
    c.drawImage(base, 0, 0);
    seed = 701;
    const nose = 640 + 358 + (t - 5) * 252;
    for (let j = 0; j < 284; j++) {
      let y = 452 + Math.pow(rnd(), 1.55) * 248,
        a = 1 - (y - 452) / 284;
      let x = xSun + (rnd() + rnd() - 1) * (100 + (y - 450) * 0.34);
      const w = (3 + rnd() * 34) * (0.84 + 0.32 * Math.sin(j + tau * k * 2));
      c.globalAlpha = (0.2 + 0.8 * a) * (0.64 + 0.3 * Math.sin(j + tau * k * 3));
      rect(x - w / 2 + Math.cos(j + tau * k * 2) * 5, y, w, 0.4 + rnd() * 2.5, '#fff098');
    }
    c.globalAlpha = 1;
    for (let j = 0; j < 144; j++) {
      const y = 551 + rnd() * 102;
      const x = nose - rnd() * 714;
      rect(x, y, 4 + 20 * rnd(), 0.3 + rnd() * 1.6, '#ffbd7d64');
    }
    birds(t);
    c.drawImage(polesOnly, 0, 0);
    train(nose);
    c.drawImage(top, 0, 0);
    glow(
      1015,
      155,
      10,
      `#ff7a70${Math.floor(95 + 78 * Math.cos(k * 4 * tau))
        .toString(16)
        .padStart(2, '0')}`,
    );
    return v;
  }

  return Object.freeze({ width: W, height: H, fps: FPS, count: F, render });
})();
