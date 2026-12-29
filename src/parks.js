// Original park layouts. z runs downhill, x runs across (negative = rider's right when facing down).
// a shaped jump: lip at x,z, heading a, everything else in metres, degrees and metres per second
const K = (x, z, a, o) => ({ k: "jump", x, z, a, R: +((o.v * o.v) / 10).toFixed(1), h: 0, ...o });
const J = (x, z, R, h, T, Ld, w) => {
    const th = Math.min(24, Math.max(13, Math.atan((1.9 * h) / R) * 43)),
      t = Math.tan(th / 57.3),
      f = T * 1.1,
      v = Math.sqrt((9.81 * f * f) / (2 * Math.cos(th / 57.3) ** 2 * (f * t + 0.6 + T * 0.06)));
    return K(x, z, 0, { v: +v.toFixed(1), th: +th.toFixed(1), T, ld: 27 + T * 0.2, Ld, w: w + 1, H: h * 0.8 });
  },
  r = (t, x, z, L, o = {}) => ({ t, x, z, L, ...o });
const line = (x, z, n, gap, f) => Array.from({ length: n }, (_, i) => f(x, z + i * gap, i));
export const PARKS = {
  // One run, three lines. Each jump is data: v = design speed at the lip (m/s, no pop, clears the knuckle by about a
  // tenth), th = lip angle, R = radius of the transition, T = table, ld = landing slope (degrees), Ld = landing length,
  // w = width at the lip, H = height of the knoll the jump is dug into, a = heading. Change v and the rest can follow:
  // T = flight at v, R = v*v/10, Ld = about 1.6 T.
  cloudline: {
    n: "Cloudline Park",
    d: "Three lines, one creek, one pipe",
    time: "cycle",
    // buttresses in the heightfield (tools/park.py CRG): x, z, half width, half length, height, side that faces the run
    crags: [
      [-116, 48, 24, 34, 17, 1], [104, 66, 26, 30, 19, -1], [-148, -168, 18, 40, 12, 1], [-122, -14, 14, 24, 9, 1], [92, 152, 18, 36, 11, -1],
      [-112, 208, 20, 34, 12, 1], [168, -250, 16, 60, 9, -1], [-168, -330, 18, 60, 9, 1], [116, 300, 22, 40, 12, -1], [-118, 340, 18, 30, 8, 1],
    ],
    // single boulders on the wooded knolls: scan, x, z, yaw, scale, buried
    rocks: [
      [3, -45, -322, 1.2, 1.1, 0.4], [2, -41, -290, 3.3, 1.5, 0.35], [3, 17, -306, 0.4, 1.3, 0.35], [2, -44, -160, 5.1, 1.7, 0.35], [3, -38, -138, 2.2, 1, 0.4],
      [3, 25, -104, 4, 1.4, 0.35], [2, -34, 156, 1, 1.9, 0.35], [3, -31, 128, 2.8, 1.2, 0.4], [2, 75, -58, 2, 1.6, 0.4], [3, -76, 288, 0.7, 1.7, 0.3], [2, 24, 270, 3.9, 1.3, 0.35],
    ],
    sc: [
      // big line
      K(-18, -330, 0, { v: 16.5, th: 16.5, T: 21.5, ld: 35, Ld: 49, w: 11, H: 6.4 }),
      K(5, -190, 0.09, { v: 18.1, th: 16, T: 23, ld: 35, Ld: 52, w: 10, H: 5.4 }),
      K(-14, -36, -0.09, { v: 18.5, th: 16.5, T: 23.5, ld: 35, Ld: 55, w: 11, H: 5 }),
      K(12, 205, 0, { v: 17.2, th: 17.5, T: 21.5, ld: 35, Ld: 49, w: 12, H: 5 }),
      // medium line
      K(-70, -370, 0, { v: 12.3, th: 17, T: 8.75, ld: 31, Ld: 23, w: 8, H: 1.8 }),
      K(-77, -286, -0.04, { v: 13.4, th: 18, T: 11.25, ld: 32, Ld: 27, w: 8, H: 1.6 }),
      K(-62, -203, 0.11, { v: 16.4, th: 17, T: 15.5, ld: 32, Ld: 32, w: 9, H: 2 }),
      K(-70, -28, 0.02, { v: 15.0, th: 18, T: 14.5, ld: 32, Ld: 31, w: 9, H: 2.2 }),
      K(-56, 180, 0.03, { v: 14.1, th: 19, T: 12.5, ld: 32.5, Ld: 28, w: 9, H: 2.4 }),
      // small line, then the creek does the work
      K(-112, -385, 0, { v: 12.4, th: 12, T: 7.5, ld: 28, Ld: 22, w: 7, H: 0.9 }),
      K(-111, -276, 0.02, { v: 15.6, th: 11, T: 11, ld: 28, Ld: 26, w: 5.5, H: 0.5 }),
      K(-93, -146, -0.05, { v: 16.3, th: 11.5, T: 12.5, ld: 29, Ld: 28, w: 5.5, H: 0.5 }),
      // steps the jib line rides down: th 3 is a rolled edge, not a kicker
      K(50, -330, 0.02, { v: 9, th: 3, R: 40, T: 13, ld: 22, Ld: 18, w: 24, H: 0.8, step: 1 }),
      K(45, -128, 0.06, { v: 9, th: 3, R: 40, T: 14, ld: 23, Ld: 18, w: 20, H: 0.8, step: 1 }),
      K(40, 84, 0.04, { v: 9, th: 3, R: 40, T: 13, ld: 24, Ld: 18, w: 18, H: 1, step: 1 }),
      // side hits
      K(-41, -112, -0.42, { v: 9.5, th: 19, T: 4.5, ld: 32, Ld: 13, w: 5, H: 1.6 }),
      K(27, -52, 0.36, { v: 9.5, th: 20, T: 4.5, ld: 32, Ld: 13, w: 5, H: 1.6 }),
      K(-33, 108, 0.3, { v: 9.5, th: 19, T: 4.5, ld: 32, Ld: 13, w: 5, H: 1.5 }),
      { k: "pipe", x: 112, z0: -330, z1: -60 },
      // rollers out of the pipe and into the notch
      { k: "roller", x: 105, z: -22, w: 13, h: 1.3, len: 15, a: -0.35 },
      { k: "roller", x: 98, z: -3, w: 13, h: 1.4, len: 15, a: -0.42 },
      { k: "roller", x: 89, z: 16, w: 12, h: 1.5, len: 16, a: -0.45 },
      // berms: skier's left after the second big jump, right side of the notch, and into the bowl
      { k: "bank", h: 3.2, w: 11, p: [[28, -152], [34, -132], [35, -112], [30, -94], [21, -80]] },
      { k: "bank", h: 3, w: 10, p: [[-84, 8], [-82, 26], [-76, 44], [-66, 60], [-54, 72]] },
      { k: "bank", h: 3.4, w: 12, p: [[64, 232], [66, 256], [62, 280], [53, 302], [40, 320]] },
      { k: "bank", h: 3, w: 11, p: [[-80, 236], [-80, 262], [-73, 288], [-60, 310]] },
      // finish bowl
      { k: "dome", x: -36, z: 352, r: 17, h: 3.2 },
      { k: "cone", x: 32, z: 372, r: 11, h: 3 },
      { k: "dome", x: 0, z: 418, r: 20, h: 2.6 },
    ],
    rails: [
      r("box", 38, -404, 9, { a: 0.03 }),
      r("rail", 55, -396, 11, { a: 0.05 }),
      // first step: two ways down the face, one across the deck
      r("flatdown", 43, -326, 17, { a: 0.02, fit: [0, 9.4, 17] }),
      r("kink", 56, -324, 18, { a: 0, fit: [0, 7.4, 13, 18] }),
      r("rainbow", 45, -262, 13, { A: 1.9, a: -0.1 }),
      r("rail", 33, -212, 22, { a: 0.05 }),
      r("box", 60, -196, 10, { a: -0.06 }),
      r("flatdown", 40, -125, 17, { a: 0.06, fit: [0, 11, 17] }),
      r("ledge", 53, -124, 12, { a: 0.06 }),
      r("s", 54, -70, 16, { a: -0.04 }),
      r("up", 39, -34, 13, { a: 0.03 }),
      r("kink", 47, 12, 21, { a: -0.05 }),
      r("flatdown", 36, 88, 17, { a: 0.04, fit: [0, 9, 17] }),
      r("rainbow", 49, 86, 12, { A: 1.4, a: 0.1 }),
      r("rail", 44, 156, 20, { a: 0 }),
      r("box", 58, 172, 11, { a: 0.05 }),
      // one down rail beside a table on the medium line, one on the way to the notch
      r("flatdown", -90, -199, 18, { a: 0.1, fit: [0, 7, 18] }),
      r("rail", -52, 62, 15, { a: 0.1 }),
      // plaza
      r("rainbow", 14, 318, 16, { A: 2.3, a: -0.08 }),
      r("kink", -14, 322, 18, { a: 0.06 }),
      r("box", -58, 352, 12, { a: 0.22 }),
      r("rail", 8, 366, 18, { a: -0.03 }),
      r("ledge", 52, 346, 12, { a: -0.2 }),
    ],
    spots: [
      ["Medium line", -70, -425, 52],
      ["Small line", -112, -425, 36],
      ["Big line", -18, -432, 84],
      ["Rail line", 46, -440, 30],
      ["Superpipe", 112, -372, 42],
    ],
    lifts: [
      [
        "t-bar",
        [
          [156, 430],
          [156, -440],
        ],
      ],
      [
        "chair_lift",
        [
          [-158, 440],
          [-158, -450],
        ],
      ],
    ],
    // masts stand in pairs where people hit something at night, never on a grid
    lamps: [
      [-36, -398], [-92, -398], [10, -352], [-46, -350], [-92, -322], [28, -350], [70, -346],
      [96, -300], [96, -212], [96, -124], [-30, -222], [26, -200], [-88, -214], [22, -168],
      [66, -140], [-52, -128], [64, -72], [-34, -44], [12, -22], [-88, -44], [32, -4],
      [62, 14], [-36, 34], [24, 72], [58, 98], [-66, 72], [-10, 118], [30, 158],
      [-30, 190], [32, 226], [-76, 172], [62, 196], [-34, 250], [40, 294], [-50, 312], [30, 346], [-22, 386], [54, 392],
    ],
    // crash netting only where a mistake would cost you
    nets: [
      [[-29, -330], [-30, -312], [-31, -300]],
      [[-140, -300], [-142, -270], [-139, -240], [-134, -214], [-128, -190]],
      [[-104, -10], [-97, 10], [-92, 28], [-88, 48], [-86, 66]],
      [[93, 30], [84, 46], [80, 64], [78, 84]],
      [[25, 200], [26, 220], [26, 238]],
    ],
    b: [
      [-140, -462, 9, 6.5, 0.12, 3.4],
      [137, 446, 8, 6, -0.1, 3.2],
      [-128, 456, 15, 9, 0.22, 4.2],
    ],
  },
  crown: {
    n: "Crown Slopestyle",
    d: "Contest course: rails, giant kickers, pipe finish",
    time: "teal",
    sc: [
      ...[-215, -55, 110].flatMap((z) => [
        J(-40, z, 11, 2.9, 15, 29, 9),
        J(2, z, 16, 4.4, 23, 40, 11),
        J(48, z, 19, 5.5, 30, 48, 12),
      ]),
      { k: "pipe", x: 0, z0: 275, z1: 500 },
      { k: "cone", x: -52, z: 235, r: 11, h: 4 },
      { k: "cone", x: 54, z: 240, r: 11, h: 4 },
    ],
    rails: [
      r("flatdown", -36, -455, 16),
      r("rainbow", 0, -455, 18, { A: 2.4 }),
      r("kink", 36, -455, 19),
      r("box", -18, -455, 14),
      r("rail", 18, -455, 16),
      r("up", -36, -385, 17),
      r("s", 0, -385, 20),
      r("flatdown", 36, -385, 18),
      r("ledge", 18, -385, 15),
      r("rail", -18, -385, 18),
      r("kink", -36, -318, 24),
      r("rail", 0, -318, 26),
      r("rainbow", 36, -318, 22, { A: 3.2 }),
      r("box", 18, -318, 16, { h: 0.75 }),
      r("log", -18, -318, 16),
    ],
    spots: [
      ["Course start", 0, -505, 30],
      ["Kicker row, medium", -40, -275, 52],
      ["Kicker row, big", 2, -285, 64],
      ["Kicker row, giant", 48, -290, 74],
      ["Pipe finish", 0, 215, 46],
    ],
    lifts: [
      [
        "chair_lift",
        [
          [-94, 500],
          [-94, -510],
        ],
      ],
    ],
    lamps: [-440, -340, -240, -130, -20, 90, 200, 310, 420].flatMap((z) => [
      [-72, z],
      [80, z + 30],
    ]),
    b: [
      [-60, -528, 16, 9, 0.1, 5],
      [62, -532, 14, 9, -0.15, 5],
      [70, 520, 22, 12, 0.1, 6],
    ],
  },
  ridge: {
    n: "Wolf Ridge",
    d: "Natural gully, spines, cliffs, tight trees",
    time: "violet",
    sc: [
      ...line(0, -420, 7, 140, (x, z, i) => ({
        k: "cliff",
        x: [-70, 62, -64, 78, -82, 58, -70][i],
        z,
        w: [26, 30, 24, 32, 28, 30, 34][i],
        h: [2.8, 3.8, 4.6, 5.2, 3.6, 6, 7.2][i],
        run: 22,
      })),
      ...line(0, -470, 22, 46, (x, z, i) => ({
        k: "dome",
        x: (i % 2 ? 1 : -1) * (58 + Math.sin(i * 2.7) * 26),
        z: z + Math.cos(i * 3.1) * 12,
        r: 5 + (i % 3) * 1.8,
        h: 1.6 + (i % 4) * 0.5,
      })),
    ],
    rails: [r("log", 60, -380, 14), r("log", -58, -150, 17), r("log", 64, 90, 18), r("log", -66, 330, 20)],
    spots: [
      ["The gully", 3, -575, 34],
      ["Spine face", 70, -540, 30],
      ["Cliff bands", -70, -520, 32],
      ["Lower gully", 27, 60, 40],
    ],
    lifts: [
      [
        "chair_lift",
        [
          [150, 540],
          [150, -590],
        ],
      ],
    ],
    lamps: [],
  },
  dropside: {
    n: "Dropside",
    d: "Steep trees, cliff bands and pillows",
    time: "teal",
    sc: [
      ...line(0, -440, 8, 122, (x, z, i) => ({
        k: "cliff",
        x: [-14, 30, -34, 12, -8, 38, -26, 8][i],
        z,
        w: [24, 20, 22, 34, 20, 20, 26, 36][i],
        h: [2.6, 3.6, 4.2, 5.4, 3.2, 5, 6.5, 7.5][i],
        run: 26,
      })),
      ...line(0, -400, 26, 34, (x, z, i) => ({
        k: "dome",
        x: Math.sin(i * 2.4) * 62,
        z: z + Math.cos(i * 3.1) * 10,
        r: 5 + (i % 3) * 1.6,
        h: 1.5 + (i % 4) * 0.45,
      })),
      J(-60, -250, 9, 2.2, 9, 26, 8),
      J(58, 60, 11, 2.8, 12, 32, 9),
      J(-50, 260, 12, 3, 14, 34, 9),
    ],
    rails: [r("log", 6, -330, 13), r("log", -22, -90, 16), r("log", 30, 170, 15), r("log", -6, 390, 18)],
    spots: [
      ["Main face", 0, -520, 28],
      ["Left trees", 55, -500, 26],
      ["Right ridge", -60, -420, 30],
      ["Big cliff", 8, 360, 38],
    ],
    lifts: [
      [
        "chair_lift",
        [
          [118, 470],
          [118, -520],
        ],
      ],
    ],
    lamps: [],
  },
  nightshift: {
    n: "Nightshift",
    d: "Street spots: stair sets, ledges, handrails",
    time: "night",
    sc: [
      ...line(0, -360, 8, 96, (x, z, i) => ({
        k: "stairs",
        x: 0,
        z,
        w: 20,
        h: [1.7, 2.1, 2.5, 2.2, 2.9, 2.4, 3.3, 3.8][i],
        run: 30,
        len: [6, 7, 8, 7, 9.5, 8, 11, 12.5][i],
      })),
    ],
    stairRails: 1,
    rails: [
      ...line(
        0,
        -318,
        7,
        96,
        (x, z, i) => [r("ledge", -5, z, 11), r("ledge", 6, z + 3, 9, { h: 0.75 }), r("kink", -1, z + 14, 13)][i % 3],
      ),
      ...line(0, -300, 6, 110, (x, z, i) => r(["flatdown", "rainbow", "rail"][i % 3], [14.5, -14.5][i % 2], z, 12, { A: 1.7 })),
    ],
    spots: [
      ["Top of the street", 0, -418, 30],
      ["Middle stairs", 0, -130, 32],
      ["The big set", 0, 170, 38],
    ],
    lifts: [],
    lamps: line(0, -400, 17, 50, (x, z, i) => [i % 2 ? 11.5 : -11.5, z]),
    b: [
      ...line(0, -390, 16, 54, (x, z, i) => [30 + (i % 3) * 3, z, 18, 26 + (i % 2) * 8, 0, 9 + ((i * 7) % 4) * 3]),
      ...line(0, -370, 16, 54, (x, z, i) => [-31 - (i % 4) * 2, z, 18, 28, 0, 8 + ((i * 5) % 4) * 3]),
    ],
  },
  cove: {
    n: "The Cove",
    d: "Mellow laps to the lake, big rainbow rails",
    time: "sunset",
    sc: [
      ...line(-60, -340, 6, 58, (x, z) => ({ k: "roller", x, z, w: 18, h: 1.2, len: 20 })),
      J(0, -300, 8, 1.8, 9, 20, 8),
      J(0, -200, 9, 2.1, 10, 22, 8),
      J(0, -95, 10, 2.5, 12, 25, 9),
      J(0, 30, 12, 3.1, 15, 30, 10),
      J(0, 165, 14, 3.8, 19, 36, 11),
      { k: "dome", x: 90, z: -150, r: 16, h: 3.4 },
      { k: "dome", x: 80, z: 40, r: 18, h: 3.9 },
      { k: "dome", x: 95, z: 210, r: 20, h: 4.6 },
      { k: "cone", x: 48, z: -80, r: 8, h: 2.5 },
      { k: "cone", x: 46, z: 182, r: 10, h: 3.1 },
      ...line(-118, -300, 5, 115, (x, z) => ({ k: "dome", x, z, r: 17, h: 3.8 })),
    ],
    rails: [
      r("rainbow", 50, -330, 12, { A: 1.4 }),
      r("rainbow", 50, -265, 15, { A: 2 }),
      r("box", 50, -205, 14),
      r("rainbow", 48, -90, 20, { A: 3 }),
      r("s", 48, -20, 20),
      r("rail", 48, 110, 18),
      r("rainbow", 46, 170, 24, { A: 3.6 }),
      r("kink", -62, 60, 18),
      r("flatdown", -62, 120, 15),
      r("box", -62, 185, 18),
      r("rail", -62, 250, 22),
      r("ledge", 0, 270, 18),
    ],
    spots: [
      ["Lake line", 0, -345, 38],
      ["Rainbow line", 50, -375, 32],
      ["Rollers", -60, -385, 30],
    ],
    lifts: [
      [
        "t-bar",
        [
          [130, 360],
          [130, -370],
        ],
      ],
    ],
    b: [
      [-112, 455, 13, 9, 0.2, 5],
      [-82, 470, 11, 8, -0.1, 5],
      [96, 440, 15, 10, -0.3, 6],
      [128, 400, 11, 8, 0.4, 5],
    ],
    lamps: [
      [25, -260],
      [25, -120],
      [25, 30],
      [25, 180],
      [-85, 120],
    ],
  },
};
