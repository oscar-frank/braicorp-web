/** Pantallas de software dibujadas en 240 × 180. */
const fondo = '<rect width="240" height="180" fill="#5f95f0"/><path d="M36 38H240V180H48Z" fill="#0b1f4d" opacity=".35"/>';
const ventana = (dentro: string) => `${fondo}<rect x="28" y="28" width="230" height="170" rx="4" fill="#ffffff"/><path d="M28 32a4 4 0 0 1 4-4H258V44H28Z" fill="#071536"/><circle cx="38" cy="36" r="2.5" fill="#f5a623"/><rect x="46" y="34" width="46" height="4" fill="#7fb2ff"/>${dentro}`;
const r = (x: number, y: number, w: number, h: number, f: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;

export const pantallas: Record<string, string> = {
  panel: ventana(
    r(28, 44, 44, 140, '#e4ecf9') + [0, 1, 2, 3, 4].map((i) => r(36, 56 + i * 16, i === 1 ? 30 : 24, 5, i === 1 ? '#f5a623' : '#a3b1cb')).join('') +
    r(82, 54, 70, 8, '#0b1f4d') + r(196, 53, 32, 11, '#f5a623') +
    [0, 1, 2, 3, 4, 5].map((i) => r(82, 76 + i * 18, 160, 1, '#dfe6f2') + `<circle cx="89" cy="${86 + i * 18}" r="4" fill="${['#2f6fe4', '#a9c6f7', '#e6bd8a'][i % 3]}"/>` + r(99, 83 + i * 18, 34 + (i * 17) % 28, 5, '#24427f') + r(172, 83 + i * 18, 22, 5, '#c3cee6') + r(208, 81 + i * 18, 22, 9, i === 2 ? '#fdebc8' : '#d5e3fb')).join('')),
  grafico: ventana(
    [0, 1, 2].map((i) => r(40 + i * 66, 54, 58, 30, i === 1 ? '#0b1f4d' : '#e4ecf9') + r(46 + i * 66, 60, 20, 4, i === 1 ? '#a9c6f7' : '#a3b1cb') + r(46 + i * 66, 69, 34, 8, i === 1 ? '#ffffff' : '#0b1f4d')).join('') +
    [110, 130, 150].map((y) => r(40, y, 200, 1, '#dfe6f2')).join('') +
    [34, 46, 40, 58, 52, 66, 74, 62, 82].map((h, i) => r(44 + i * 21, 180 - h, 13, h, i === 8 ? '#f5a623' : i % 2 ? '#5f95f0' : '#2f6fe4')).join('') +
    '<path d="M50 138L71 126 92 131 113 114 134 119 155 105 176 97 197 108 218 90" fill="none" stroke="#e6bd8a" stroke-width="3"/>'),
  flujo: ventana(
    '<path d="M76 84H116M156 84H176V130H196M156 84H196M96 84V140H116" fill="none" stroke="#a3b1cb" stroke-width="3"/>' +
    [[40, 70, '#0b1f4d'], [116, 70, '#5f95f0'], [196, 70, '#e4ecf9'], [116, 126, '#e4ecf9'], [196, 116, '#f5a623']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="42" height="28" rx="3" fill="${f}"/>` + r(+x + 7, +y + 8, 20, 4, f === '#e4ecf9' ? '#24427f' : '#ffffff') + r(+x + 7, +y + 16, 14, 4, f === '#e4ecf9' ? '#a3b1cb' : '#fff8')).join('')),
};
/** La misma ventana sin fondo, para el catálogo. */
export const suelta = (tipo: string) => pantallas[tipo].replace(fondo, '');
