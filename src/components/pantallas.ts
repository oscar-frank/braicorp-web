/** Pantallas de software dibujadas en 240 × 180. */
const ventana = (dentro: string) => `<rect width="240" height="180" fill="#2b7a7c"/><path d="M36 38H240V180H48Z" fill="#06363a" opacity=".35"/><rect x="28" y="28" width="230" height="170" rx="4" fill="#fffdf8"/><path d="M28 32a4 4 0 0 1 4-4H258V44H28Z" fill="#0a2322"/><circle cx="38" cy="36" r="2.5" fill="#ff5b1f"/><rect x="46" y="34" width="46" height="4" fill="#5b8583"/>${dentro}`;
const r = (x: number, y: number, w: number, h: number, f: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;

export const pantallas: Record<string, string> = {
  panel: ventana(
    r(28, 44, 44, 140, '#e4dfd3') + [0, 1, 2, 3, 4].map((i) => r(36, 56 + i * 16, i === 1 ? 30 : 24, 5, i === 1 ? '#ff5b1f' : '#a9a395')).join('') +
    r(82, 54, 70, 8, '#06363a') + r(196, 53, 32, 11, '#ff5b1f') +
    [0, 1, 2, 3, 4, 5].map((i) => r(82, 76 + i * 18, 160, 1, '#d9d4c8') + `<circle cx="89" cy="${86 + i * 18}" r="4" fill="${['#17595c', '#8fb5b0', '#e2b683'][i % 3]}"/>` + r(99, 83 + i * 18, 34 + (i * 17) % 28, 5, '#2c4a4c') + r(172, 83 + i * 18, 22, 5, '#c4beb0') + r(208, 81 + i * 18, 22, 9, i === 2 ? '#ffc7ae' : '#cfe3df')).join('')),
  grafico: ventana(
    [0, 1, 2].map((i) => r(40 + i * 66, 54, 58, 30, i === 1 ? '#06363a' : '#ebe7de') + r(46 + i * 66, 60, 20, 4, i === 1 ? '#8fb5b0' : '#a9a395') + r(46 + i * 66, 69, 34, 8, i === 1 ? '#fffdf8' : '#06363a')).join('') +
    [110, 130, 150].map((y) => r(40, y, 200, 1, '#d9d4c8')).join('') +
    [34, 46, 40, 58, 52, 66, 74, 62, 82].map((h, i) => r(44 + i * 21, 180 - h, 13, h, i === 8 ? '#ff5b1f' : i % 2 ? '#2b7a7c' : '#17595c')).join('') +
    '<path d="M50 138L71 126 92 131 113 114 134 119 155 105 176 97 197 108 218 90" fill="none" stroke="#e2b683" stroke-width="3"/>'),
  flujo: ventana(
    '<path d="M76 84H116M156 84H176V130H196M156 84H196M96 84V140H116" fill="none" stroke="#a9a395" stroke-width="3"/>' +
    [[40, 70, '#06363a'], [116, 70, '#2b7a7c'], [196, 70, '#ebe7de'], [116, 126, '#ebe7de'], [196, 116, '#ff5b1f']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="42" height="28" rx="3" fill="${f}"/>` + r(+x + 7, +y + 8, 20, 4, f === '#ebe7de' ? '#2c4a4c' : '#fffdf8') + r(+x + 7, +y + 16, 14, 4, f === '#ebe7de' ? '#a9a395' : '#fff8')).join('')),
};
