/** Dibuja la planta isométrica como SVG. Unidades de la escena: x hacia la derecha, y hacia la izquierda, z hacia arriba. */
let caj = [0, 0, 0, 0];
const P = (x: number, y: number, z = 0) => {
  const p = [+((x - y) * 26).toFixed(1), +((x + y) * 15 - z * 30).toFixed(1)] as const;
  caj = [Math.min(caj[0], p[0]), Math.min(caj[1], p[1]), Math.max(caj[2], p[0]), Math.max(caj[3], p[1])];
  return p;
};
type V = [number, number, number];
const poly = (pts: V[], fill: string, extra = '') => `<path d="M${pts.map((p) => P(...p).join(' ')).join('L')}Z" fill="${fill}" ${extra}/>`;
const linea = (pts: V[], stroke: string, w = 2, extra = '') => `<path d="M${pts.map((p) => P(...p).join(' ')).join('L')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

type Tono = [string, string, string]; // arriba, cara izquierda, cara derecha
const T: Record<string, Tono> = {
  piso: ['#dfe6f2', '#a3b1cb', '#8595b5'],
  muro: ['#ffffff', '#e4ecf9', '#c3cee6'],
  azul: ['#5f95f0', '#2f6fe4', '#1f4fae'],
  oscuro: ['#24427f', '#13306e', '#071536'],
  naranja: ['#ffc45c', '#f5a623', '#c97f0a'],
  metal: ['#f5f7fa', '#b7c3d9', '#8c9bb8'],
  madera: ['#e6bd8a', '#c08f5a', '#9b6f41'],
};
const caja = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tono) =>
  poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], t[1]) +
  poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], t[2]) +
  poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], t[0]);
const sombra = (x: number, y: number, w: number, d: number, l = 1) =>
  poly([[x, y + d, 0], [x, y, 0], [x + w, y, 0], [x + w + l, y + l * .2, 0], [x + w + l, y + d + l * .2, 0], [x + w, y + d, 0]], '#0b1f4d', 'opacity=".18"');

const tanque = (x: number, y: number, r: number, h: number) => {
  const [cx, cy] = P(x, y); const rx = r * 36.8, ry = r * 21.2, H = h * 30;
  return `<ellipse cx="${cx + 24}" cy="${cy + 8}" rx="${rx}" ry="${ry}" fill="#0b1f4d" opacity=".18"/>
  <path d="M${cx - rx} ${cy - H}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - H}Z" fill="#e4ecf9"/>
  <path d="M${cx + rx * .25} ${cy - H}V${cy + ry * .97}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - H}Z" fill="#b7c3d9"/>
  <path d="M${cx - rx} ${cy - H * .72}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - H * .72}V${cy - H * .55}A${rx} ${ry} 0 0 1 ${cx - rx} ${cy - H * .55}Z" fill="#2f6fe4"/>
  <ellipse cx="${cx}" cy="${cy - H}" rx="${rx}" ry="${ry}" fill="#ffffff"/><ellipse cx="${cx}" cy="${cy - H}" rx="${rx * .4}" ry="${ry * .4}" fill="#c3cee6"/>`;
};

const persona = (x: number, y: number, o: { casco?: boolean; marco?: boolean } = {}) => {
  const { casco = true, marco = false } = o; const [cx, cy] = P(x, y);
  const c = casco ? '#ffffff' : '#f5a623';
  return `<g transform="translate(${cx} ${cy})"><ellipse cx="8" cy="2" rx="15" ry="6" fill="#0b1f4d" opacity=".22"/>
  <path d="M-7-22H7L6 0H1L0-14-1 0H-6Z" fill="#14213d"/><path d="M-9-42Q0-47 9-42L11-22 7-20H-7L-11-22Z" fill="#f0541b"/>
  <path d="M3-44Q7-44 9-42L11-22 7-20H4Z" fill="#c23d0d"/><path d="M-10-31H10.500V-28H-10.500Z" fill="#fff3c9"/>
  <circle cy="-50" r="6.5" fill="#b98058"/>${casco ? '<path d="M-9-51a9 9 0 0 1 18 0Z" fill="#ffffff"/><path d="M3-59.500a9 9 0 0 1 6 8.500H4Z" fill="#c3cee6"/>' : '<path d="M-7-51a7 7 0 0 1 14 0L4-54Z" fill="#2a1b14"/>'}
  ${marco ? `<g class="marca-ia"><g fill="none" stroke="${c}" stroke-width="2.5"><path d="M-20-58V-68H-10M10-68H20V-58M20-4V6H10M-10 6H-20V-4"/></g><g transform="translate(20 -68)"><rect width="17" height="17" x="-8" y="-8" fill="${casco ? '#0b1f4d' : '#f5a623'}"/>${casco ? '<path d="M-4 0L-1 3.5 5-3.5" fill="none" stroke="#fff" stroke-width="2.5"/>' : '<path d="M.5-5V1.500M.5 4V5.5" fill="none" stroke="#fff" stroke-width="2.5"/>'}</g></g>` : ''}</g>`;
};

const bocina = (x: number, y: number, z: number, dir: 1 | -1) => {
  const [cx, cy] = P(x, y, z);
  return `<g transform="translate(${cx} ${cy}) scale(${dir} 1)"><path d="M0-4L20-13V15L0 5Z" fill="#ffffff"/><path d="M0 0L20 1V15L0 5Z" fill="#c3cee6"/><ellipse cx="20" cy="1" rx="5" ry="14" fill="#14213d"/><g class="onda" fill="none" stroke="#f5a623" stroke-width="3" stroke-linecap="round"><path d="M32-10Q38 1 32 12"/><path d="M40-16Q49 1 40 18"/></g></g>`;
};

const gabinete = (x: number, y: number, i: number) => {
  const c = y + 1.41; let t = caja(x, y, 0, 1.5, 1.4, 3.4, T.oscuro);
  for (let k = 0; k < 6; k++) {
    const z = .5 + k * .46;
    t += poly([[x + .15, c, z], [x + 1.35, c, z], [x + 1.35, c, z + .28], [x + .15, c, z + .28]], '#5f95f0');
    t += poly([[x + .95, c + .01, z + .08], [x + 1.22, c + .01, z + .08], [x + 1.22, c + .01, z + .2], [x + .95, c + .01, z + .2]], (k + i) % 3 ? '#d5e3fb' : '#f5a623');
  }
  return t;
};

/** Objetos sueltos para el catálogo: cada uno sobre su propia base. */
const base = (w: number, d: number) => caja(0, 0, -.35, w, d, .35, T.piso);
const dibujos: Record<string, () => string> = {
  epp: () => base(4.4, 4.4) + poly([[.5, .5, 0], [3.9, .5, 0], [3.9, 3.9, 0], [.5, 3.9, 0]], '#f5a623', 'opacity=".28"') + persona(1.5, 2.6, { marco: true }) + persona(3.2, 1.7, { marco: true, casco: false }),
  acceso: () => base(4.6, 4.6) + sombra(1.6, 1, 2.4, .5, .5) + caja(1.6, 1, 0, 2.4, .5, 1.3, T.metal) + caja(.7, .6, 0, .6, .6, 1.9, T.oscuro) + poly([[.8, 1.21, 1.1], [1.2, 1.21, 1.1], [1.2, 1.21, 1.7], [.8, 1.21, 1.7]], '#f5a623') + linea([[2.8, 1.5, 1], [2.8, 2.9, 1]], '#f5a623', 5) + persona(1.2, 2.5) + sombra(1.6, 3.4, 2.4, .5, .5) + caja(1.6, 3.4, 0, 2.4, .5, 1.3, T.metal),
  sala: () => base(6, 4.6) + caja(0, 0, 0, .25, 4.6, 3, T.muro) + caja(.25, 0, 0, 5.75, .25, 3, T.muro) + poly([[1.4, .27, .9], [4.8, .27, .9], [4.8, .27, 2.6], [1.4, .27, 2.6]], '#071536') + poly([[1.6, .28, 1.1], [3, .28, 1.1], [3, .28, 2.4], [1.6, .28, 2.4]], '#2f6fe4') + [.4, .8, .6, 1.1].map((h, i) => poly([[3.3 + i * .34, .28, 1.1], [3.54 + i * .34, .28, 1.1], [3.54 + i * .34, .28, 1.1 + h], [3.3 + i * .34, .28, 1.1 + h]], i === 3 ? '#f5a623' : '#ffffff')).join('') + [1.8, 3.4].map((x) => caja(x, 1.2, 0, .7, .6, .8, T.azul)).join('') + sombra(1.4, 2, 3.4, 1.2, .5) + caja(1.4, 2, .7, 3.4, 1.2, .2, T.madera) + [1.8, 3.4].map((x) => caja(x, 3.5, 0, .7, .6, .8, T.azul)).join(''),
  redes: () => base(5, 3) + linea([[1.4, 2.1, 0], [1.4, 2.6, 0], [4.6, 2.6, 0]], '#0b1f4d', 5) + linea([[1.4, 2.1, 0], [1.4, 2.6, 0], [4.6, 2.6, 0]], '#ffc45c', 2.5, 'stroke-dasharray="10 14"') + sombra(.7, .5, 3.4, 1.4, .8) + gabinete(.7, .5, 0) + gabinete(2.4, .5, 1),
  perifoneo: () => base(3, 3) + caja(1, 1, 0, 1, 1, .35, T.metal) + caja(1.35, 1.35, .35, .3, .3, 3.6, T.metal) + bocina(1.5, 1.5, 3.7, 1) + bocina(1.5, 1.5, 3.3, -1),
  camara: () => base(4, 3.4) + poly([[2.3, 1.3, 2.9], [3.8, .7, 0], [3.8, 3, 0], [2, 3, 0]], '#f5a623', 'opacity=".25"') + caja(.6, 1.1, 0, .9, .9, .3, T.metal) + caja(.9, 1.4, .3, .3, .3, 2.6, T.metal) + caja(.5, 1, 2.8, 2, 1.1, .9, T.muro) + poly([[2.51, 1.2, 2.95], [2.51, 1.9, 2.95], [2.51, 1.9, 3.55], [2.51, 1.2, 3.55]], '#071536'),
};
export const objetos = Object.keys(dibujos);
export function objeto(tipo: string): { vista: string; dentro: string } {
  caj = [0, 0, 0, 0]; const dentro = dibujos[tipo](); const [x0, y0, x1, y1] = caj; const m = 14;
  const alto = tipo === 'epp' ? 46 : 0, lado = tipo === 'perifoneo' ? 8 : 0;
  return { vista: [x0 - m - lado, y0 - m - alto, x1 - x0 + 2 * (m + lado), y1 - y0 + 2 * m + alto].map(Math.round).join(' '), dentro };
}

export function escena(): string {
  const s: string[] = [];
  s.push(caja(0, 0, -.7, 20, 16, .7, T.piso));
  // Zonas y vías pintadas
  s.push(poly([[8.6, 7.2, 0], [20, 7.2, 0], [20, 16, 0], [8.6, 16, 0]], '#cbd6ea'));
  s.push(linea([[8.6, 7.6, 0], [15.2, 7.6, 0], [15.2, 15.6, 0]], '#ffffff', 3, 'stroke-dasharray="14 9"'));
  // Sala inteligente
  s.push(poly([[0, 0, 0], [8, 0, 0], [8, 6, 0], [0, 6, 0]], '#a9c6f7'));
  s.push(caja(0, 0, 0, .3, 6, 3.8, T.muro), caja(.3, 0, 0, 7.7, .3, 3.8, T.muro));
  s.push(poly([[2, .32, 1.1], [6.6, .32, 1.1], [6.6, .32, 3.3], [2, .32, 3.3]], '#071536'));
  s.push(poly([[2.3, .33, 1.4], [4.4, .33, 1.4], [4.4, .33, 3], [2.3, .33, 3]], '#2f6fe4'));
  [.5, .9, .7, 1.2].forEach((h, i) => s.push(poly([[4.7 + i * .42, .33, 1.4], [5 + i * .42, .33, 1.4], [5 + i * .42, .33, 1.4 + h], [4.7 + i * .42, .33, 1.4 + h]], i === 3 ? '#f5a623' : '#ffffff')));
  s.push(poly([[.32, 2, 1.5], [.32, 4.4, 1.5], [.32, 4.4, 3], [.32, 2, 3]], '#d5e3fb'));
  [2.6, 4, 5.4].forEach((x) => s.push(caja(x, 1.5, 0, .7, .6, .8, T.azul)));
  s.push(sombra(2.2, 2.4, 4.4, 1.5, .6), caja(2.2, 2.4, .7, 4.4, 1.5, .2, T.madera));
  [2.6, 4, 5.4].forEach((x) => s.push(caja(x, 4.3, 0, .7, .6, .8, T.azul)));
  s.push(poly([[0, 6, 0], [6, 6, 0], [6, 6, 1.6], [0, 6, 1.6]], '#e4ecf9', 'opacity=".45"'), linea([[0, 6, 1.6], [6, 6, 1.6]], '#ffffff', 3));
  s.push(poly([[8, 0, 0], [8, 6, 0], [8, 6, 1.6], [8, 0, 1.6]], '#e4ecf9', 'opacity=".45"'), linea([[8, 0, 1.6], [8, 6, 1.6], [8, 6, 0]], '#ffffff', 3));
  // Red de datos sobre el piso
  const red: V[][] = [[[12, 3, 0], [12, 3.7, 0], [18, 3.7, 0], [18, 2, 0]], [[9.2, 3.7, 0], [12, 3.7, 0]], [[9.2, 3.7, 0], [9.2, 9, 0]], [[16, 3.7, 0], [16, 9.6, 0]], [[8, 3.7, 0], [9.2, 3.7, 0]]];
  red.forEach((r) => s.push(linea(r, '#0b1f4d', 5), linea(r, '#ffc45c', 2.5, 'class="dato" stroke-dasharray="10 14"')));
  // Gabinetes de red
  s.push(sombra(9.8, .8, 4.9, 1.4, 1.2));
  [0, 1, 2].forEach((i) => s.push(gabinete(9.8 + i * 1.7, .8, i)));
  // Torre de perifoneo
  s.push(caja(17.4, 1.2, 0, 1.2, 1.2, .4, T.metal), caja(17.85, 1.65, .4, .3, .3, 7.2, T.metal));
  s.push(bocina(18, 1.8, 7, 1), bocina(18, 1.8, 6.6, -1));
  // Contenedor
  s.push(sombra(10.4, 4.6, 4.6, 2, 1.1), caja(10.4, 4.6, 0, 4.6, 2, 2.2, T.azul));
  for (let x = 10.8; x < 15; x += .5) s.push(linea([[x, 6.6, .2], [x, 6.6, 2]], '#1f4fae', 2));
  // Tanques y faja transportadora
  s.push(tanque(2.6, 9, 1.5, 4.4), linea([[2.6, 10, 1.4], [2.6, 12, 1.4]], '#8c9bb8', 9), tanque(2.6, 13, 1.5, 3.4));
  s.push(sombra(5.2, 12.4, 7.4, 1.5, .8));
  [5.6, 8.6, 11.8].forEach((x) => s.push(caja(x, 13.4, 0, .3, .3, .9, T.metal)));
  s.push(caja(5.2, 12.4, .9, 7.4, 1.5, .3, T.oscuro));
  [5.7, 7.6, 9.5, 11.2].forEach((x, i) => s.push(caja(x, 12.7, 1.2, 1, .9, .8, i === 2 ? T.naranja : T.madera)));
  // Poste con cámara y campo de visión
  s.push(poly([[9.3, 9.2, 4.7], [14.8, 7.8, 0], [14.8, 11, 0], [10.6, 11.6, 0]], '#f5a623', 'opacity=".2" class="vision"'));
  s.push(poly([[10.6, 8.4, 0], [14.8, 7.8, 0], [14.8, 11, 0], [10.6, 11.6, 0]], '#f5a623', 'opacity=".22"'));
  s.push(caja(8.9, 9, 0, .7, .7, .3, T.metal), caja(9.1, 9.2, .3, .25, .25, 4.9, T.metal), caja(9, 9, 4.8, 1.5, .7, .6, T.muro), poly([[10.51, 9.12, 4.9], [10.51, 9.58, 4.9], [10.51, 9.58, 5.3], [10.51, 9.12, 5.3]], '#071536'));
  s.push(persona(11.7, 10.3, { marco: true }), persona(13.8, 9.3, { marco: true, casco: false }));
  // Ingreso con alcoholímetro
  s.push(sombra(16.6, 10, 2.4, .5, .5), caja(16.6, 10, 0, 2.4, .5, 1.3, T.metal));
  s.push(caja(15.8, 9.5, 0, .6, .6, 1.9, T.oscuro), poly([[15.9, 10.11, 1.1], [16.3, 10.11, 1.1], [16.3, 10.11, 1.7], [15.9, 10.11, 1.7]], '#f5a623'));
  s.push(linea([[17.8, 10.5, 1], [17.8, 11.7, 1]], '#f5a623', 5), persona(16.2, 11.4));
  s.push(sombra(16.6, 12.4, 2.4, .5, .5), caja(16.6, 12.4, 0, 2.4, .5, 1.3, T.metal));
  s.push(caja(16.6, 12.9, 0, .15, 3, 1.5, T.metal), sombra(12, 14.5, 1, 1, .5));
  return s.join('');
}

export const vistas: Record<string, string> = {
  // Encuadres 3:2 del escenario por etapas
  'plano-epp': '-90 100 420 280',
  'plano-acceso': '0 290 270 180',
  'plano-sala': '-130 -70 330 220',
  'plano-redes': '150 40 345 230',
  'plano-perifoneo': '290 10 270 180',
  'plano-camara': '-100 75 240 160',
  todo: '-440 -140 990 710',
  sala: '-110 -60 270 203',
  epp: '-40 205 230 172',
  acceso: '40 310 190 143',
  redes: '195 60 240 180',
  perifoneo: '345 10 175 131',
  camara: '-90 85 200 150',
};
