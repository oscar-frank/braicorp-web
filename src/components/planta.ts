/** Dibuja la planta isométrica como SVG. Unidades de la escena: x hacia la derecha, y hacia la izquierda, z hacia arriba. */
const P = (x: number, y: number, z = 0) => [+((x - y) * 26).toFixed(1), +((x + y) * 15 - z * 30).toFixed(1)] as const;
type V = [number, number, number];
const poly = (pts: V[], fill: string, extra = '') => `<path d="M${pts.map((p) => P(...p).join(' ')).join('L')}Z" fill="${fill}" ${extra}/>`;
const linea = (pts: V[], stroke: string, w = 2, extra = '') => `<path d="M${pts.map((p) => P(...p).join(' ')).join('L')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

type Tono = [string, string, string]; // arriba, cara izquierda, cara derecha
const T: Record<string, Tono> = {
  piso: ['#d9d4c8', '#a9a395', '#8d877a'],
  muro: ['#fffdf8', '#e4dfd3', '#c4beb0'],
  petroleo: ['#2b7a7c', '#17595c', '#0d4447'],
  oscuro: ['#2c4a4c', '#12302f', '#0a2322'],
  naranja: ['#ff8350', '#f0541b', '#c23d0d'],
  metal: ['#f3f1ea', '#b9bdb9', '#8f9894'],
  madera: ['#e2b683', '#c08f5a', '#9b6f41'],
};
const caja = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tono) =>
  poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], t[1]) +
  poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], t[2]) +
  poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], t[0]);
const sombra = (x: number, y: number, w: number, d: number, l = 1) =>
  poly([[x, y + d, 0], [x, y, 0], [x + w, y, 0], [x + w + l, y + l * .2, 0], [x + w + l, y + d + l * .2, 0], [x + w, y + d, 0]], '#06363a', 'opacity=".18"');

const tanque = (x: number, y: number, r: number, h: number) => {
  const [cx, cy] = P(x, y); const rx = r * 36.8, ry = r * 21.2, H = h * 30;
  return `<ellipse cx="${cx + 24}" cy="${cy + 8}" rx="${rx}" ry="${ry}" fill="#06363a" opacity=".18"/>
  <path d="M${cx - rx} ${cy - H}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - H}Z" fill="#e4dfd3"/>
  <path d="M${cx + rx * .25} ${cy - H}V${cy + ry * .97}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - H}Z" fill="#b5b0a3"/>
  <path d="M${cx - rx} ${cy - H * .72}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - H * .72}V${cy - H * .55}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy - H * .55}Z" fill="#f0541b"/>
  <ellipse cx="${cx}" cy="${cy - H}" rx="${rx}" ry="${ry}" fill="#fffdf8"/><ellipse cx="${cx}" cy="${cy - H}" rx="${rx * .4}" ry="${ry * .4}" fill="#c4beb0"/>`;
};

const persona = (x: number, y: number, o: { casco?: boolean; marco?: boolean } = {}) => {
  const { casco = true, marco = false } = o; const [cx, cy] = P(x, y);
  const c = casco ? '#ffffff' : '#ff5b1f';
  return `<g transform="translate(${cx} ${cy})"><ellipse cx="8" cy="2" rx="15" ry="6" fill="#06363a" opacity=".22"/>
  <path d="M-7-22H7L6 0H1L0-14-1 0H-6Z" fill="#17393b"/><path d="M-9-42Q0-47 9-42L11-22 7-20H-7L-11-22Z" fill="#f0541b"/>
  <path d="M3-44Q7-44 9-42L11-22 7-20H4Z" fill="#c23d0d"/><path d="M-10-31H10.500V-28H-10.500Z" fill="#fff3c9"/>
  <circle cy="-50" r="6.5" fill="#b98058"/>${casco ? '<path d="M-9-51a9 9 0 0 1 18 0Z" fill="#fffdf8"/><path d="M3-59.500a9 9 0 0 1 6 8.500H4Z" fill="#c4beb0"/>' : '<path d="M-7-51a7 7 0 0 1 14 0L4-54Z" fill="#2a1b14"/>'}
  ${marco ? `<g fill="none" stroke="${c}" stroke-width="2.5"><path d="M-20-58V-68H-10M10-68H20V-58M20-4V6H10M-10 6H-20V-4"/></g><g transform="translate(20 -68)"><rect width="17" height="17" x="-8" y="-8" fill="${casco ? '#06363a' : '#ff5b1f'}"/>${casco ? '<path d="M-4 0L-1 3.5 5-3.5" fill="none" stroke="#fff" stroke-width="2.5"/>' : '<path d="M.5-5V1.500M.5 4V5.5" fill="none" stroke="#fff" stroke-width="2.5"/>'}</g>` : ''}</g>`;
};

const bocina = (x: number, y: number, z: number, dir: 1 | -1) => {
  const [cx, cy] = P(x, y, z);
  return `<g transform="translate(${cx} ${cy}) scale(${dir} 1)"><path d="M0-4L20-13V15L0 5Z" fill="#fffdf8"/><path d="M0 0L20 1V15L0 5Z" fill="#c4beb0"/><ellipse cx="20" cy="1" rx="5" ry="14" fill="#17393b"/><g class="onda" fill="none" stroke="#ff5b1f" stroke-width="3" stroke-linecap="round"><path d="M32-10Q38 1 32 12"/><path d="M40-16Q49 1 40 18"/></g></g>`;
};

export function escena(): string {
  const s: string[] = [];
  s.push(caja(0, 0, -.7, 20, 16, .7, T.piso));
  // Zonas y vías pintadas
  s.push(poly([[8.6, 7.2, 0], [20, 7.2, 0], [20, 16, 0], [8.6, 16, 0]], '#c9c3b5'));
  s.push(linea([[8.6, 7.6, 0], [15.2, 7.6, 0], [15.2, 15.6, 0]], '#fffdf8', 3, 'stroke-dasharray="14 9"'));
  // Sala inteligente
  s.push(poly([[0, 0, 0], [8, 0, 0], [8, 6, 0], [0, 6, 0]], '#8fb5b0'));
  s.push(caja(0, 0, 0, .3, 6, 3.8, T.muro), caja(.3, 0, 0, 7.7, .3, 3.8, T.muro));
  s.push(poly([[2, .32, 1.1], [6.6, .32, 1.1], [6.6, .32, 3.3], [2, .32, 3.3]], '#0a2322'));
  s.push(poly([[2.3, .33, 1.4], [4.4, .33, 1.4], [4.4, .33, 3], [2.3, .33, 3]], '#17595c'));
  [.5, .9, .7, 1.2].forEach((h, i) => s.push(poly([[4.7 + i * .42, .33, 1.4], [5 + i * .42, .33, 1.4], [5 + i * .42, .33, 1.4 + h], [4.7 + i * .42, .33, 1.4 + h]], i === 3 ? '#ff5b1f' : '#fffdf8')));
  s.push(poly([[.32, 2, 1.5], [.32, 4.4, 1.5], [.32, 4.4, 3], [.32, 2, 3]], '#cfe3df'));
  [2.6, 4, 5.4].forEach((x) => s.push(caja(x, 1.5, 0, .7, .6, .8, T.petroleo)));
  s.push(sombra(2.2, 2.4, 4.4, 1.5, .6), caja(2.2, 2.4, .7, 4.4, 1.5, .2, T.madera));
  [2.6, 4, 5.4].forEach((x) => s.push(caja(x, 4.3, 0, .7, .6, .8, T.petroleo)));
  s.push(poly([[0, 6, 0], [6, 6, 0], [6, 6, 1.6], [0, 6, 1.6]], '#dff0ec', 'opacity=".45"'), linea([[0, 6, 1.6], [6, 6, 1.6]], '#fffdf8', 3));
  s.push(poly([[8, 0, 0], [8, 6, 0], [8, 6, 1.6], [8, 0, 1.6]], '#dff0ec', 'opacity=".45"'), linea([[8, 0, 1.6], [8, 6, 1.6], [8, 6, 0]], '#fffdf8', 3));
  // Red de datos sobre el piso
  const red: V[][] = [[[12, 3, 0], [12, 3.7, 0], [18, 3.7, 0], [18, 2, 0]], [[9.2, 3.7, 0], [12, 3.7, 0]], [[9.2, 3.7, 0], [9.2, 9, 0]], [[16, 3.7, 0], [16, 9.6, 0]], [[8, 3.7, 0], [9.2, 3.7, 0]]];
  red.forEach((r) => s.push(linea(r, '#06363a', 5), linea(r, '#ff8350', 2.5, 'class="dato" stroke-dasharray="10 14"')));
  // Gabinetes de red
  s.push(sombra(9.8, .8, 4.9, 1.4, 1.2));
  [0, 1, 2].forEach((i) => {
    const x = 9.8 + i * 1.7; s.push(caja(x, .8, 0, 1.5, 1.4, 3.4, T.oscuro));
    for (let k = 0; k < 6; k++) {
      const z = .5 + k * .46;
      s.push(poly([[x + .15, 2.21, z], [x + 1.35, 2.21, z], [x + 1.35, 2.21, z + .28], [x + .15, 2.21, z + .28]], '#2b7a7c'));
      s.push(poly([[x + .95, 2.22, z + .08], [x + 1.22, 2.22, z + .08], [x + 1.22, 2.22, z + .2], [x + .95, 2.22, z + .2]], (k + i) % 3 ? '#cfe3df' : '#ff5b1f'));
    }
  });
  // Torre de perifoneo
  s.push(caja(17.4, 1.2, 0, 1.2, 1.2, .4, T.metal), caja(17.85, 1.65, .4, .3, .3, 7.2, T.metal));
  s.push(bocina(18, 1.8, 7, 1), bocina(18, 1.8, 6.6, -1));
  // Contenedor
  s.push(sombra(10.4, 4.6, 4.6, 2, 1.1), caja(10.4, 4.6, 0, 4.6, 2, 2.2, T.petroleo));
  for (let x = 10.8; x < 15; x += .5) s.push(linea([[x, 6.6, .2], [x, 6.6, 2]], '#0d4447', 2));
  // Tanques y faja transportadora
  s.push(tanque(2.6, 9, 1.5, 4.4), linea([[2.6, 10, 1.4], [2.6, 12, 1.4]], '#8f9894', 9), tanque(2.6, 13, 1.5, 3.4));
  s.push(sombra(5.2, 12.4, 7.4, 1.5, .8));
  [5.6, 8.6, 11.8].forEach((x) => s.push(caja(x, 13.4, 0, .3, .3, .9, T.metal)));
  s.push(caja(5.2, 12.4, .9, 7.4, 1.5, .3, T.oscuro));
  [5.7, 7.6, 9.5, 11.2].forEach((x, i) => s.push(caja(x, 12.7, 1.2, 1, .9, .8, i === 2 ? T.naranja : T.madera)));
  // Poste con cámara y campo de visión
  s.push(poly([[9.3, 9.2, 4.7], [14.8, 7.8, 0], [14.8, 11, 0], [10.6, 11.6, 0]], '#ff5b1f', 'opacity=".2" class="vision"'));
  s.push(poly([[10.6, 8.4, 0], [14.8, 7.8, 0], [14.8, 11, 0], [10.6, 11.6, 0]], '#ff5b1f', 'opacity=".22"'));
  s.push(caja(8.9, 9, 0, .7, .7, .3, T.metal), caja(9.1, 9.2, .3, .25, .25, 4.9, T.metal), caja(9, 9, 4.8, 1.5, .7, .6, T.muro), poly([[10.51, 9.12, 4.9], [10.51, 9.58, 4.9], [10.51, 9.58, 5.3], [10.51, 9.12, 5.3]], '#0a2322'));
  s.push(persona(11.7, 10.3, { marco: true }), persona(13.8, 9.3, { marco: true, casco: false }));
  // Ingreso con alcoholímetro
  s.push(sombra(16.6, 10, 2.4, .5, .5), caja(16.6, 10, 0, 2.4, .5, 1.3, T.metal));
  s.push(caja(15.8, 9.5, 0, .6, .6, 1.9, T.oscuro), poly([[15.9, 10.11, 1.1], [16.3, 10.11, 1.1], [16.3, 10.11, 1.7], [15.9, 10.11, 1.7]], '#ff5b1f'));
  s.push(linea([[17.8, 10.5, 1], [17.8, 11.7, 1]], '#ff5b1f', 5), persona(16.2, 11.4));
  s.push(sombra(16.6, 12.4, 2.4, .5, .5), caja(16.6, 12.4, 0, 2.4, .5, 1.3, T.metal));
  s.push(caja(16.6, 12.9, 0, .15, 3, 1.5, T.metal), sombra(12, 14.5, 1, 1, .5));
  return s.join('');
}

export const vistas: Record<string, string> = {
  todo: '-440 -140 990 710',
  sala: '-110 -60 270 203',
  epp: '-40 205 230 172',
  acceso: '40 310 190 143',
  redes: '195 60 240 180',
  perifoneo: '345 10 175 131',
  camara: '-90 85 200 150',
};
