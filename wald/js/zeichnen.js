/* Wildwuchs · eigene Zeichnungen (für alles, wovon es kein Foto gibt). WW.sy('fichte') liefert ein SVG-Element. */
(function () {
  'use strict';
  var WW = window.WW, K = '#10261c';
  function p(d, f, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (w === undefined ? 4 : w) + '" stroke-linejoin="round" stroke-linecap="round"' + (x || '') + '/>'; }
  function o(d, f, op) { return '<path d="' + d + '" fill="' + f + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function l(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + (c || K) + '" stroke-width="' + (w || 4) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function k(x, y, r, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + K + '" stroke-width="' + (w || 4) + '"') + '/>'; }
  function e(x, y, a, b, f, w, dr) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + K + '" stroke-width="' + (w || 4) + '"') + (dr ? ' transform="rotate(' + dr + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  function auge(x, y, r) { return k(x, y, r || 4, K, 0) + k(x + (r || 4) * .35, y - (r || 4) * .35, (r || 4) * .35, '#fff', 0); }
  var F = 'M50 4 L72 46 L62 44 L82 82 L70 79 L92 120 L8 120 L30 79 L18 82 L38 44 L28 46Z', FS = 'M50 4 L72 46 L62 44 L82 82 L70 79 L92 120 L58 120 Q66 60 50 4Z';
  function fichte(c, s) { return p('M44 118h12v20H44z', '#6b4a30') + p(F, c) + o(FS, s, .55) + l(F); }
  function krone(d, c, hl, stamm, st2) { return p(stamm, st2) + p(d, c) + o(hl, '#fff', .22); }
  var BK = 'M50 5 C70 1 88 14 87 33 C99 44 95 70 78 76 C70 91 34 92 25 78 C6 75 0 48 13 36 C10 16 28 2 50 5Z';
  var blatt = 'M50 6 C82 22 90 58 50 94 C10 58 18 22 50 6Z';

  WW.SY = {
    /* Bäume: 100 × 140, stehen auf der unteren Kante */
    fichte: [140, fichte('#2f8557', '#14533a')], fichte_krank: [140, fichte('#c07a35', '#7d4518')],
    fichte_tot: [140, p('M45 138 L48 12 L52 12 L56 138Z', '#8d8377') + l('M49 40L30 30M51 52L74 40M49 70L22 58M52 84L80 70M49 100L24 92M53 108L74 98', '#6f665b', 5)],
    buche: [140, krone(BK, '#7fc64c', 'M30 20 C40 10 60 10 66 18 C54 18 40 24 32 36 C26 34 26 26 30 20Z', 'M42 138 L45 74 L36 58 M45 74 L55 74 L64 56 M55 74 L58 138Z', '#a3a895') + p('M42 138 L45 82 L55 82 L58 138Z', '#a3a895')],
    eiche: [140, krone('M50 8 C62 0 76 8 78 20 C94 20 99 38 90 48 C100 62 88 78 74 76 C68 90 52 88 48 80 C38 92 22 86 22 74 C6 76 0 58 10 48 C0 36 8 18 24 20 C26 6 42 2 50 8Z', '#55923f', 'M28 26 C36 14 52 14 58 20 C46 22 36 28 32 40 C24 38 24 32 28 26Z', 'M38 138 L43 78 L57 78 L62 138Z', '#7b5535')],
    kiefer: [140, p('M44 138 C47 112 44 92 47 64 L46 34 L54 34 L53 64 C56 92 53 112 57 138Z', '#8d5c3e') + o('M46.5 84 L47 64 L46 36 L54 36 L53 64 L54.5 84Z', '#e0904c') + l('M49 66 L28 54 M52 60 L76 50 M52 86 L72 77', '#b0683a', 5) + p('M22 44 C32 39 46 46 44 55 C42 63 14 65 7 59 C1 52 11 43 22 44Z', '#2f7a72') + p('M79 40 C91 37 101 46 96 54 C90 62 62 61 60 52 C60 44 68 40 79 40Z', '#2f7a72') + p('M74 68 C83 66 91 71 88 77 C84 83 64 82 62 76 C62 70 67 68 74 68Z', '#2f7a72') + p('M50 4 C62 0 74 6 76 15 C89 17 91 31 80 36 C70 42 30 42 20 36 C9 31 11 17 24 15 C26 6 38 0 50 4Z', '#3f9a8c') + o('M30 16 C38 8 54 6 62 12 C50 14 39 18 33 26 C27 24 27 20 30 16Z', '#fff', .25)],
    kohle: [140, p('M44 138 L47 26 L53 26 L57 138Z', '#2d2825') + l('M49 52L32 41M51 64L72 51M49 82L26 71M52 96L76 85', '#2d2825', 5) + k(50, 118, 3.5, '#ff8a2a', 0) + k(47, 96, 2.5, '#ff8a2a', 0)],
    birke: [140, krone('M50 4 C64 2 72 18 72 32 C84 44 80 72 66 78 C58 90 42 90 34 78 C20 72 16 44 28 32 C28 18 36 2 50 4Z', '#b9dd5d', 'M38 22 C44 12 56 12 58 20 C48 24 42 32 40 42 C34 38 34 30 38 22Z', 'M45 138 L46 80 L54 80 L55 138Z', '#fbfbf4') + l('M46 96h5M50 108h5M46 122h5', K, 3.5)],
    kastanie: [100, l('M50 98V56', '#6b4a2f', 6) + [-78, -52, -26, 0, 26, 52, 78].map(function (w, i) { var g = [22, 30, 38, 42, 38, 30, 22][i]; return '<g transform="translate(50 58) rotate(' + w + ')">' + p('M0 0 C-10 ' + -g * .5 + ' -9 ' + -g * 1.05 + ' 0 ' + -g * 1.3 + ' C9 ' + -g * 1.05 + ' 10 ' + -g * .5 + ' 0 0Z', i % 2 ? '#4f9a3f' : '#66b04c') + '</g>'; }).join('')],
    setzling: [100, l('M50 96V50', '#5d8a3a', 6) + p('M50 60 C28 60 20 44 20 32 C38 32 50 42 50 60Z', '#a9dc5c') + p('M50 50 C50 30 62 18 80 18 C80 36 70 50 50 50Z', '#7fc64c')],
    stumpf: [100, p('M22 92 L28 52 L72 52 L78 92Z', '#7b5535') + e(50, 52, 22, 9, '#e2bd86') + e(50, 52, 11, 4.5, '#e2bd86', 2.5)],
    hasel: [100, l('M50 96L34 56M50 96L50 50M50 96L68 56', '#7b5535', 7) + p('M50 8 C64 2 80 12 80 26 C96 32 96 56 80 60 C72 72 56 70 50 64 C42 72 26 70 20 60 C4 56 4 32 20 26 C20 12 36 2 50 8Z', '#6fb544') + k(34, 38, 5, '#c98c3f', 3) + k(62, 30, 5, '#c98c3f', 3) + k(68, 48, 5, '#c98c3f', 3)],
    holunder: [100, l('M50 96V56', '#8a6a48', 8) + p('M50 8 C66 2 82 14 80 28 C94 36 92 58 76 62 C64 72 36 72 24 62 C8 58 6 36 20 28 C18 14 34 2 50 8Z', '#4f9b45') + [[34, 30], [58, 26], [46, 48], [68, 48]].map(function (q) { return k(q[0], q[1], 7, '#fff7df', 3); }).join('')],
    farn: [100, ['-50', '-25', '0', '25', '50'].map(function (r) { return '<g transform="rotate(' + r + ' 50 94)">' + p('M50 94 C40 70 42 34 50 14 C58 34 60 70 50 94Z', '#4fa046') + l('M50 88V30M50 74l-7-6M50 74l7-6M50 60l-7-6M50 60l7-6M50 46l-5-5M50 46l5-5', '#1d5a34', 2.5) + '</g>'; }).join('')],
    kraut: [100, p('M46 94 C20 70 18 38 30 18 C46 38 52 66 46 94Z', '#58ad4c') + p('M54 94 C80 72 86 46 76 26 C58 42 50 68 54 94Z', '#7fc64c') + l('M50 94V34', '#3b7a3a', 4) + [[50, 22], [40, 28], [60, 28], [44, 14], [56, 14]].map(function (q) { return k(q[0], q[1], 7, '#fff', 3); }).join('')],
    roeschen: [100, l('M50 96V52', '#5d8a3a', 5) + p('M50 74 C34 80 22 74 16 64 C32 60 44 64 50 74Z', '#58ad4c') + p('M50 74 C66 80 78 74 84 64 C68 60 56 64 50 74Z', '#58ad4c') + [0, 60, 120, 180, 240, 300].map(function (r) { return e(50, 20, 9, 14, '#fff', 3, 0).replace('/>', ' transform="rotate(' + r + ' 50 36)"/>'); }).join('') + k(50, 36, 7, '#ffc928', 3)],
    moos: [100, p('M6 84 C6 62 22 58 30 62 C34 44 58 42 64 56 C76 48 94 60 94 84Z', '#6fae3f') + l('M28 62V46M42 52V34M56 50V36M70 58V42', '#3f7a34', 3.5) + k(28, 44, 3.5, '#c98c3f', 2) + k(42, 32, 3.5, '#c98c3f', 2) + k(56, 34, 3.5, '#c98c3f', 2) + k(70, 40, 3.5, '#c98c3f', 2)],
    steinpilz: [100, p('M38 92 C34 74 38 60 42 52 L58 52 C62 60 66 74 62 92Z', '#f4e8cc') + p('M8 56 C10 26 32 12 50 12 C68 12 90 26 92 56 C70 64 30 64 8 56Z', '#a4602c') + o('M22 38 C28 26 38 20 48 19 C40 26 32 34 30 42Z', '#fff', .3)],
    beere: [100, l('M50 30C52 18 60 12 70 10', '#5d8a3a', 5) + p('M50 30 C36 34 26 28 22 18 C38 14 48 20 50 30Z', '#58ad4c') + [[36, 44], [56, 42], [28, 60], [47, 60], [66, 58], [38, 76], [57, 76]].map(function (q) { return k(q[0], q[1], 11, '#4b2a6b', 3) + k(q[0] - 3, q[1] - 4, 3, '#a78bd0', 0); }).join('')],
    gras: [100, p('M50 94 C40 60 30 40 14 30 C36 34 46 48 50 66 C50 40 50 22 56 8 C60 30 58 50 56 66 C62 50 72 38 88 34 C72 48 62 70 58 94Z', '#7fc64c')],
    loewenzahn: [100, l('M50 96V44', '#7fae3f', 6) + p('M48 94 L20 86 L28 78 L16 70 L30 66 L26 56 L48 82Z', '#58ad4c') + p('M52 94 L80 86 L72 78 L84 70 L70 66 L74 56 L52 82Z', '#58ad4c') + k(50, 28, 22, '#ffc928') + l('M50 10v10M34 18l6 7M66 18l-6 7M30 34l9-2M70 34l-9-2', '#e39a12', 4)],
    knoet: [100, l('M50 96 C48 70 54 46 48 12', '#b5533a', 8) + p('M50 74 C34 80 16 74 10 56 C30 48 46 56 50 74Z', '#5da24a') + p('M51 54 C66 60 86 54 92 36 C72 28 54 36 51 54Z', '#74b956') + p('M50 34 C36 38 22 30 18 16 C36 10 48 20 50 34Z', '#5da24a')],
    spring: [100, l('M50 96V36', '#c25a72', 7) + p('M50 76 C32 78 20 68 16 56 C34 52 48 60 50 76Z', '#5da24a') + p('M50 68 C68 70 80 60 84 48 C66 44 52 52 50 68Z', '#5da24a') + p('M50 10 C66 6 78 18 74 32 C70 44 58 46 50 42 C42 46 30 44 26 32 C22 18 34 6 50 10Z', '#f06ba6') + p('M44 30 C46 40 54 40 56 30 L50 24Z', '#c42d75', 3)],
    /* Tiere */
    specht: [100, p('M64 6h20v90H64z', '#8a6a48') + l('M70 24h8M68 44h8M72 64h8', '#5c4430', 3) + p('M58 28 C40 30 26 48 28 70 L36 92 L46 74 C58 68 64 52 62 40Z', '#24282b') + p('M60 40 C50 44 46 58 48 72 C58 66 63 54 62 42Z', '#f7f2e4', 2.5) + p('M46 74 C52 72 56 68 58 64 L50 82Z', '#dd3b34', 2.5) + k(54, 26, 13, '#24282b') + p('M42 22 C46 12 58 10 64 16 L58 22Z', '#dd3b34', 3) + p('M65 22 L82 25 L66 30Z', '#5c6470', 3) + k(58, 26, 5, '#f7f2e4', 0) + auge(59, 26, 3) + p('M32 52 C30 60 32 68 36 74 L46 62Z', '#f7f2e4', 2)],
    haeher: [100, p('M22 30 C30 14 52 14 58 30 C76 38 88 56 94 84 L78 80 C60 84 36 78 30 56 C28 46 26 40 22 30Z', '#c99a80') + p('M44 46 C60 46 74 58 82 76 C64 78 48 68 44 46Z', '#23262a') + p('M46 48 L62 52 L58 62 L49 58Z', '#3f8fd6', 3) + p('M22 30 L8 34 L24 38Z', '#23262a', 3) + auge(36, 28, 3.5) + l('M48 78v14M58 80v12', '#8a6a48', 4)],
    bussard: [100, p('M50 34 C34 26 16 26 4 38 L12 44 L8 52 L20 54 L18 62 L32 60 L42 62 L40 86 L50 80 L60 86 L58 62 L68 60 L82 62 L80 54 L92 52 L88 44 L96 38 C84 26 66 26 50 34Z', '#8f6237') + l('M22 44l10 6M78 44l-10 6M14 42l8 4M86 42l-8 4', '#f0dcb4', 4) + k(50, 32, 10, '#a77645') + p('M46 38h8l-4 8z', '#ffc928', 3) + auge(46, 30, 2.5) + auge(54, 30, 2.5)],
    fledermaus: [100, p('M50 40 C40 24 22 20 4 28 C12 36 10 50 14 58 C22 50 30 54 32 64 C38 58 46 60 50 70 C54 60 62 58 68 64 C70 54 78 50 86 58 C90 50 88 36 96 28 C78 20 60 24 50 40Z', '#5a4a7d') + p('M40 34 L36 18 L48 28 L52 28 L64 18 L60 34 C64 46 58 56 50 58 C42 56 36 46 40 34Z', '#7a68a3') + auge(45, 38, 3) + auge(55, 38, 3) + l('M46 47q4 4 8 0', K, 3)],
    maulwurf: [100, p('M6 92 C14 70 32 64 50 64 C68 64 86 70 94 92Z', '#7b5535') + p('M24 76 C22 44 36 26 50 26 C64 26 78 44 76 76 C62 84 38 84 24 76Z', '#3a3740') + p('M50 34 L58 46 L50 54 L42 46Z', '#f2a5a5', 3) + p('M20 74 l-12-6 M22 80 l-13 0 M80 74 l12-6 M78 80 l13 0', 'none') + e(24, 76, 10, 8, '#f2a5a5', 3) + e(76, 76, 10, 8, '#f2a5a5', 3) + auge(40, 40, 2.5) + auge(60, 40, 2.5)],
    salamander: [100, l('M26 60l-14 10M40 66l-6 16M60 58l10 16M72 46l16 4', K, 9) + p('M14 40 C8 28 20 16 32 24 C46 34 42 54 58 50 C72 46 74 26 92 20 C90 44 78 66 58 68 C36 70 30 48 22 46 C18 45 16 43 14 40Z', '#23262a') + e(26, 34, 5, 4, '#ffd23c', 0) + e(42, 52, 5, 6, '#ffd23c', 0) + e(58, 59, 6, 4, '#ffd23c', 0) + e(74, 46, 4, 6, '#ffd23c', 0) + e(84, 31, 3, 4, '#ffd23c', 0) + k(18, 30, 3, '#fff', 0)],
    heuschrecke: [100, l('M34 62L20 44L8 80M52 62l-6 24M66 60l8 24', '#4a8a34', 6) + p('M8 60 C30 44 60 40 82 40 C94 40 96 56 86 62 C64 70 32 70 8 60Z', '#8fc94a') + p('M14 58 C30 50 48 46 62 48 L58 60 C40 64 26 62 14 58Z', '#66a53a', 3) + auge(84, 49, 4) + l('M88 40C90 28 82 20 74 14M92 42C98 32 96 22 92 14', K, 3)],
    schnecke: [100, p('M8 84 C20 72 30 78 44 78 L78 78 C82 64 76 50 84 42 C92 42 94 56 92 68 C90 84 82 88 70 88 L10 88Z', '#e3b57a') + l('M84 42V26M92 46V30', K, 4) + k(84, 24, 3.5, K, 0) + k(92, 28, 3.5, K, 0) + k(44, 52, 28, '#b06a37') + l('M44 52 C44 44 56 46 56 56 C56 68 36 70 34 54 C32 36 60 32 66 50', '#6f3d1b', 4)],
    igel: [100, p('M8 76 C2 40 30 18 54 22 C74 26 82 44 80 58 L96 68 C96 76 88 80 78 80 L20 82Z', '#8a6440') + l('M18 62l-8-6M22 48l-8-8M34 36l-5-10M50 32l0-11M62 38l6-10M30 62l-6-8M42 50l-4-9M54 48l3-9', '#4d3520', 4) + p('M60 78 C56 62 66 50 80 58 L96 68 C96 76 88 80 78 80Z', '#edcf9f') + auge(78, 65, 3) + k(95, 69, 4, K, 0)],
    kaninchen: [100, p('M34 44 C24 26 24 8 34 6 C44 6 46 26 46 42Z', '#b99a78') + p('M66 44 C76 26 76 8 66 6 C56 6 54 26 54 42Z', '#b99a78') + p('M20 66 C20 46 34 38 50 38 C66 38 80 46 80 66 C80 84 66 92 50 92 C34 92 20 84 20 66Z', '#c9ab88') + auge(37, 60, 5) + auge(63, 60, 5) + p('M45 70h10l-5 6z', '#f2a5a5', 3) + l('M50 76v6M22 72l-14-2M22 78l-13 4M78 72l14-2M78 78l13 4', K, 3)],
    ameise: [100, l('M46 50L30 34M46 54L26 60M48 56L34 78M58 50L70 32M58 54L78 58M58 56L70 78', K, 4) + k(24, 48, 13, '#8c3b22') + e(52, 52, 10, 8, '#8c3b22') + e(80, 52, 16, 12, '#8c3b22') + l('M18 38L10 24M26 36L26 22', K, 4) + auge(20, 46, 3)],
    kaefer: [100, l('M26 40L10 32M24 54L8 56M28 68L14 80M74 40L90 32M76 54L92 56M72 68L86 80', K, 5) + p('M50 34 C68 34 76 48 76 62 C76 80 64 92 50 92 C36 92 24 80 24 62 C24 48 32 34 50 34Z', '#a0541f') + p('M50 10 C64 10 72 22 70 36 C58 42 42 42 30 36 C28 22 36 10 50 10Z', '#7c3c13') + l('M50 40V90M38 50v30M62 50v30', '#5a2a0c', 3) + auge(42, 22, 3) + auge(58, 22, 3)],
    marienkaefer: [100, k(50, 26, 14, '#23262a') + p('M50 28 C76 28 86 48 84 64 C82 82 66 92 50 92 C34 92 18 82 16 64 C14 48 24 28 50 28Z', '#e23b34') + l('M50 30V90') + k(34, 52, 6, K, 0) + k(66, 52, 6, K, 0) + k(32, 72, 6, K, 0) + k(68, 72, 6, K, 0)],
    muecke: [100, e(36, 34, 20, 9, '#dff1f7', 3, 30) + e(66, 34, 20, 9, '#dff1f7', 3, -30) + p('M50 34 C56 42 56 60 50 80 C44 60 44 42 50 34Z', '#6b6a66', 3) + k(50, 28, 7, '#6b6a66', 3) + l('M46 52L24 58M54 52L76 58M46 56L28 74M54 56L72 74M47 62L36 86M53 62L64 86', K, 3)],
    larve: [100, p('M20 66 C10 52 20 34 34 38 C40 28 56 28 60 38 C72 34 86 44 84 58 C80 74 62 70 60 62 C50 72 40 66 40 60 C36 72 26 74 20 66Z', '#fff0cf') + l('M36 40v20M50 34v30M64 38v26', '#d9b987', 3) + k(80, 54, 6, '#b8652a', 3)],
    laich: [100, p('M4 62 C10 44 34 40 52 44 C74 40 96 50 96 66 C94 84 70 88 48 86 C22 88 4 80 4 62Z', '#7cc3e2') + [[26, 62], [42, 56], [58, 60], [74, 62], [36, 74], [54, 75], [68, 74]].map(function (q) { return k(q[0], q[1], 9, 'rgba(255,255,255,.65)', 2.5) + k(q[0], q[1], 3.5, K, 0); }).join('')],
    unke: [100, p('M14 70 C10 46 28 30 50 30 C72 30 90 46 86 70 C74 82 26 82 14 70Z', '#8a7a4a') + k(32, 32, 10, '#8a7a4a') + k(68, 32, 10, '#8a7a4a') + auge(32, 32, 5) + auge(68, 32, 5) + p('M24 70 C34 60 66 60 76 70 C66 80 34 80 24 70Z', '#ffd23c', 3) + l('M36 50q14 8 28 0', K, 3.5)],
    /* unbelebt */
    regen: [100, p('M24 56 C8 56 6 36 22 34 C22 16 46 10 54 24 C70 16 88 28 82 42 C94 46 90 58 78 56Z', '#dfeaf0') + l('M28 68l-5 14M46 68l-5 20M64 68l-5 14M80 66l-5 18', '#2f8fc9', 6)],
    sonne: [100, l('M50 4v12M50 84v12M4 50h12M84 50h12M17 17l9 9M74 74l9 9M83 17l-9 9M26 74l-9 9', '#f0a010', 7) + k(50, 50, 24, '#ffc928')],
    feuer: [100, p('M50 3 C57 24 80 36 82 62 C83 84 67 97 50 97 C33 97 17 84 18 62 C20 48 31 44 33 29 C42 35 45 42 45 50 C53 40 55 22 50 3Z', '#ff7418') + o('M51 47 C54 58 67 64 66 79 C65 89 58 93 50 93 C42 93 35 88 36 78 C37 68 46 64 51 47Z', '#ffd23f')],
    blitz: [100, p('M24 50 C8 50 6 30 22 28 C22 10 46 4 54 18 C70 10 88 22 82 36 C94 40 90 52 78 50Z', '#8b98a3') + p('M54 40 L34 70 L48 70 L40 96 L70 60 L56 60 L64 40Z', '#ffc928')],
    wind: [100, l('M6 38h50c14 0 16-20 2-20-8 0-10 8-6 12M6 54h70c18 0 18 22 2 22-8 0-10-8-6-12M14 70h34c12 0 10 18 0 16', '#4fa3cf', 7)],
    stein: [100, p('M10 80 L20 44 L46 22 L78 34 L92 78 L70 90 L26 90Z', '#a9adac') + o('M20 44 L46 22 L54 50 L30 64Z', '#fff', .35)],
    nebel: [100, l('M12 28h60M28 44h64M8 60h56M34 76h56', '#9fb7c2', 9)],
    frost: [100, l('M50 8v84M14 29l72 42M86 29L14 71M50 24l-10-9M50 24l10-9M50 76l-10 9M50 76l10 9', '#3f9fd6', 6)],
    wasser: [100, p('M50 6 C66 30 82 46 82 64 C82 82 68 94 50 94 C32 94 18 82 18 64 C18 46 34 30 50 6Z', '#4fb3e6') + o('M30 62 C30 50 38 42 44 34 C42 48 38 58 40 72 C34 72 30 68 30 62Z', '#fff', .5)],
    thermo: [100, p('M42 60 V16 C42 4 58 4 58 16 V60 C72 68 70 94 50 94 C30 94 28 68 42 60Z', '#fff') + k(50, 76, 12, '#e23b34', 0) + l('M50 72V30', '#e23b34', 8) + l('M64 22h12M64 34h8M64 46h12', K, 3.5)],
    licht: [100, p('M30 4 L70 4 L92 92 L8 92Z', '#ffe27a', 0) + l('M36 14L26 80M50 14V80M64 14L74 80', '#f0a010', 5)],
    boden: [100, p('M6 38 C24 30 40 40 54 34 C70 28 84 38 94 34 V92 H6Z', '#8a5f3c') + p('M6 38 C24 30 40 40 54 34 C70 28 84 38 94 34 V52 C80 58 60 48 44 56 C30 60 16 52 6 56Z', '#4f3726') + k(30, 74, 6, '#b9a78f', 3) + k(64, 70, 8, '#b9a78f', 3) + k(80, 84, 5, '#b9a78f', 3)],
    luft: [100, p('M20 66 C4 62 6 42 22 42 C22 22 48 16 56 32 C74 24 92 38 84 54 C94 60 86 72 74 70Z', '#eef7fb') + l('M20 84h56M34 94h30', '#9fc6da', 5)],
    /* Kreislauf und Fotosynthese */
    bakterien: [100, k(44, 44, 36, '#d9f2ea') + '<g>' + e(34, 34, 11, 6, '#e8637f', 3, 30) + e(56, 40, 11, 6, '#5fae58', 3, -40) + e(38, 58, 11, 6, '#f0a83a', 3, -10) + e(58, 60, 8, 5, '#e8637f', 3, 60) + '</g>' + l('M70 70L92 92', K, 12) + l('M71 71L91 91', '#c98c3f', 6)],
    harz: [100, p('M30 4h40v92H30z', '#8a6a48') + p('M52 18 C70 34 72 52 66 72 C62 84 46 84 44 72 C40 52 44 34 52 18Z', '#ffab2e') + o('M52 34 C50 46 48 56 51 66 C46 62 47 46 52 34Z', '#fff', .6)],
    blatt: [100, p(blatt, '#7fc64c') + l('M50 22V90M50 44L34 34M50 44l16-10M50 62L30 48M50 62l20-14', '#2f7a34', 3.5)],
    laubb: [100, p(blatt, '#d58a3a') + l('M50 22V90M50 44L34 34M50 44l16-10M50 62L30 48M50 62l20-14', '#8a4e19', 3.5)],
    zucker: [100, p('M50 8 L88 30 V72 L50 94 L12 72 V30Z', '#fffdf5') + p('M12 30 L50 50 L88 30 M50 50 V94', 'none', 3.5) + o('M50 50 L88 30 V72 L50 94Z', '#cfe0ea', .8) + l('M12 30 L50 50 L88 30 M50 50 V94') + l('M12 30 L50 8 L88 30 V72 L50 94 L12 72Z')],
    sauerstoff: [100, k(36, 52, 26, '#66c4ee') + k(66, 52, 26, '#8fd8f6') + o('M22 44 C24 34 32 30 40 30 C34 36 28 42 26 50Z', '#fff', .7)],
    kohlendi: [100, k(20, 52, 17, '#e06a5a') + k(80, 52, 17, '#e06a5a') + k(50, 52, 23, '#5d6b72') + o('M36 44 C38 36 44 32 50 32 C46 38 42 42 41 48Z', '#fff', .5)],
    energie: [100, p('M58 4 L18 56 H44 L36 96 L82 38 H54Z', '#ffc928')],
    holz: [100, p('M22 30 H78 C92 30 92 70 78 70 H22Z', '#9a6b41') + e(22, 50, 14, 20, '#e8c48e') + e(22, 50, 7, 10, '#e8c48e', 3) + l('M46 42h22M52 56h26', '#6d4727', 3.5)],
    erde: [100, p('M4 86 C14 56 34 40 52 40 C70 40 88 58 96 86Z', '#6b4630') + k(36, 68, 4, '#a98867', 0) + k(56, 58, 4, '#a98867', 0) + k(70, 74, 5, '#a98867', 0) + k(48, 78, 3, '#a98867', 0)],
    mineral: [100, p('M50 10 L66 34 L50 58 L34 34Z', '#c39bf0') + p('M26 46 L40 66 L26 90 L12 66Z', '#8fd8f6') + p('M74 46 L88 66 L74 90 L60 66Z', '#ffd86b')],
    kot: [100, k(32, 66, 14, '#6b4a30') + k(56, 70, 13, '#7b5535') + k(44, 48, 13, '#7b5535') + k(70, 54, 11, '#6b4a30')],
    humus: [100, p('M4 84 C10 50 34 34 52 34 C72 34 92 52 96 84Z', '#33241b') + l('M30 34V20M30 24l-8-7M30 26l8-7', '#7fc64c', 5) + k(34, 66, 3, '#7a5b45', 0) + k(56, 54, 3, '#7a5b45', 0) + k(72, 70, 4, '#7a5b45', 0)],
    /* Technik und Essen */
    auto: [100, p('M6 66 C6 52 14 50 24 48 L36 30 H66 L80 48 C92 50 96 56 94 68 L90 74 H10Z', '#e0503f') + p('M38 34 H50 V48 H29Z', '#d5effa', 3) + p('M55 34 H64 L74 48 H55Z', '#d5effa', 3) + k(28, 74, 11, '#2a2e30') + k(72, 74, 11, '#2a2e30') + k(28, 74, 4, '#cdd3d4', 0) + k(72, 74, 4, '#cdd3d4', 0)],
    kraftwerk: [100, p('M10 92V58L30 44V58L50 44V58L70 44V92Z', '#c9b79c') + p('M74 92L77 18H89L92 92Z', '#d8694a') + p('M76.500 32H89.500M75.800 48H90.300', 'none', 5) + p('M18 68H28V78H18ZM38 68H48V78H38ZM56 68H64V78H56Z', '#ffe48f', 3)],
    lampe: [100, p('M50 8C72 8 84 24 82 42C80 56 68 62 66 74H34C32 62 20 56 18 42C16 24 28 8 50 8Z', '#fff2b8') + p('M34 74H66V84H34Z', '#c9d0d3', 3.500) + p('M39 84H61L56 93H44Z', '#8c9296', 3.500) + l('M40 72V46L46 52L50 44L54 52L60 46V72', '#e39a12', 4)],
    led: [100, p('M50 8C72 8 84 24 82 42C80 56 68 62 66 72H34C32 62 20 56 18 42C16 24 28 8 50 8Z', '#eafcff') + p('M34 72H66V84H34Z', '#3aa0c9', 3.500) + p('M39 84H61L56 93H44Z', '#8c9296', 3.500) + [[36, 38], [50, 28], [64, 38], [42, 54], [58, 54]].map(function (q) { return k(q[0], q[1], 5.500, '#ffc928', 2.600); }).join('')],
    haus: [100, p('M18 48V92H82V48', '#f4e3bd') + p('M6 52L50 12L94 52L84 56L50 26L16 56Z', '#c4483c') + p('M42 66H58V92H42Z', '#7b5535') + p('M24 60H36V72H24ZM64 60H76V72H64Z', '#bfe3f5', 3.500)],
    kuh: [100, l('M26 74V94M38 76V94M66 76V94M78 74V94', K, 7) + p('M16 44C16 34 26 30 38 32H74C86 32 90 42 90 54V68C90 78 82 80 74 80H30C20 80 16 72 16 62Z', '#fffaf0') + o('M46 34C58 34 66 40 62 52C54 60 42 54 42 44C42 38 44 34 46 34ZM76 56C84 54 90 60 89 68C86 76 76 76 72 70C70 64 72 58 76 56Z', '#3b3431') + p('M4 34C4 24 14 18 24 20C34 18 40 26 38 38C38 52 30 60 21 60C10 60 4 48 4 34Z', '#fffaf0') + p('M8 50C8 44 34 44 34 50C34 60 28 64 21 64C14 64 8 60 8 50Z', '#f3b9b0', 3.500) + k(14, 36, 3, K, 0) + k(28, 36, 3, K, 0) + l('M8 22L2 14M34 22L40 14', K, 5) + l('M90 46C98 52 96 66 94 72', K, 3.500)],
    acker: [100, p('M2 92C20 82 80 82 98 92Z', '#8a5a34') + [14, 32, 50, 68, 86].map(function (x, i) { var y = [36, 26, 20, 26, 36][i]; return l('M' + x + ' 86V' + (y + 22), '#b98a2e', 4) + p('M' + x + ' ' + y + 'C' + (x + 8) + ' ' + (y + 8) + ' ' + (x + 7) + ' ' + (y + 22) + ' ' + x + ' ' + (y + 28) + 'C' + (x - 7) + ' ' + (y + 22) + ' ' + (x - 8) + ' ' + (y + 8) + ' ' + x + ' ' + y + 'Z', '#ffc928', 3); }).join('')],
    idee: [100, p('M50 10C70 10 82 24 80 42C78 55 67 60 65 72H35C33 60 22 55 20 42C18 24 30 10 50 10Z', '#ffc928') + p('M35 72H65V82H35Z', '#cdd3d4', 3.500) + p('M40 82H60L56 90H44Z', '#8c9296', 3.500) + l('M50 0V4M12 14L16 18M88 14L84 18M4 44H9M96 44H91', '#e39a12', 5) + l('M42 42L50 50L58 42', '#fff', 5)],
    flugzeug: [100, p('M6 52 L30 46 L40 16 L52 16 L54 44 L80 42 C96 42 98 56 82 58 L56 58 L44 88 L34 88 L38 60 L22 62 L12 74 L4 72Z', '#f1f4f5') + l('M62 50h16', '#2f8fc9', 5)],
    brot: [100, p('M12 40 C8 24 24 18 34 22 C44 14 58 14 68 22 C80 18 92 26 88 40 L84 86 H16Z', '#d99a4e') + p('M22 42 C22 34 34 32 38 36 C46 30 56 30 62 36 C68 32 78 34 78 42 L74 78 H26Z', '#ffe7bb', 3)],
    huhn: [100, p('M20 56 C8 48 8 34 16 30 C22 40 34 42 44 40 C48 22 62 14 74 20 C84 26 82 40 80 50 C82 72 66 82 50 82 C34 82 24 72 20 56Z', '#fffaf0') + p('M62 18 C62 8 72 8 72 14 C78 8 84 14 80 22Z', '#e23b34', 3) + p('M82 32 L96 36 L82 42Z', '#ffc928', 3) + auge(74, 30, 3) + l('M44 82V96M58 82V96', '#e39a12', 5)],
    eimer: [100, p('M18 30H82L76 94H24Z', '#6d7a80') + p('M12 20H88V32H12Z', '#8d9aa0') + l('M40 20V10H60V20M36 44v36M50 44v36M64 44v36', K, 4)],
    schutzzaun: [100, l('M4 40H96M4 66H96', '#8a6a48', 7) + [14, 36, 58, 80].map(function (x) { return p('M' + x + ' 92V22l7-10 7 10V92Z', '#c79a63', 3); }).join('')],
    saege: [100, p('M4 40 H66 V60 H4Z', '#cfd6d8') + l('M4 62l6 8 6-8 6 8 6-8 6 8 6-8 6 8 6-8 6 8 6-8', K, 4) + p('M64 34 C80 26 96 34 96 50 C96 66 80 74 64 66Z', '#e2703a')],
    pokal: [100, p('M26 10H74V34C74 54 62 62 50 62C38 62 26 54 26 34Z', '#ffc928') + l('M26 18H10C10 38 20 42 28 42M74 18H90C90 38 80 42 72 42', K, 5) + p('M44 62H56V78H44Z', '#e39a12') + p('M30 78H70V92H30Z', '#7b5535')],
    herz: [100, p('M50 90 C10 62 6 40 14 26 C24 10 42 14 50 30 C58 14 76 10 86 26 C94 40 90 62 50 90Z', '#e23a78')]
  };
  // Hirsch (schaut nach rechts, Geweih gesenkt) für das Duell: 200 × 150
  WW.HIRSCH = function (c, d) {
   const K='#10261c';
   const P=(p,f,w)=>'<path d="'+p+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(w||4)+'" stroke-linejoin="round" stroke-linecap="round"/>';
   const F=(p,f,o)=>'<path d="'+p+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>';
   const L=(p,col,w)=>'<path d="'+p+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
   const HUF='#3a2a20', HELL='#fff3dc';
   let s='';
   s+=P('M58 92C62 104 66 112 63 122L61 140H70L73 121C78 110 78 100 76 92Z',d)+P('M60 138H71L72 147H57Z',HUF,3);
   s+=P('M116 96L121 120L122 140H131L131 118L133 96Z',d)+P('M121 138H132L134 147H119Z',HUF,3);
   s+=P('M31 66C22 66 18 74 20 82C27 82 33 78 36 72Z',HELL,3.5);
   s+=P('M32 74C32 58 48 52 66 54C84 56 98 54 110 48C122 42 136 46 147 58L160 72L150 98C142 104 136 106 131 112C122 116 112 110 98 106C84 104 74 106 62 104C44 104 32 94 32 74Z',c,4.5);
   s+=F('M112 48C124 43 136 47 147 58L158 71L150 97C143 103 138 104 133 110L128 102L124 108L119 98L114 102C108 84 106 62 112 48Z',d)+L('M110 48C122 42 136 46 147 58M150 98C142 104 137 106 131 112',K,4.5);
   s+=F('M64 103C80 103 90 101 100 105C94 98 76 96 64 103Z',HELL,.55);
   s+=F('M36 80C40 98 48 106 46 118L41 140H51L56 119C64 108 66 96 62 78Z',c)+L('M34 86C40 98 48 106 46 118L41 140H51L56 119C62 110 65 101 64 92',K,4)+P('M40 138H52L53 147H37Z',HUF,3);
   s+=F('M98 90L107 121L105 140H115L118 120L121 92Z',c)+L('M101 102L107 121L105 140H115L118 120L120 104',K,4)+P('M104 138H116L118 147H102Z',HUF,3);
   s+=P('M146 62C136 54 128 56 124 62C130 70 140 72 148 70Z',c,3.8)+F('M143 63C137 59 132 60 129 62C134 66 139 67 144 67Z','#f2b9a0');
   s+=P('M147 58C158 58 165 68 170 80C176 90 184 98 183 106C181 113 171 113 164 109C155 104 148 98 145 88C142 76 141 64 147 58Z',c,4.5)+F('M172 88C178 95 184 100 183 106C181 113 171 113 164 109C166 102 168 94 172 88Z',HELL,.5)+P('M177 99C182 98 186 102 184 107C180 109 176 106 177 99Z',K,1);
   s+='<circle cx="159" cy="79" r="4" fill="'+K+'"/><circle cx="160.4" cy="77.6" r="1.4" fill="#fff"/>'+L('M154 71L163 73',K,3.4);
   const g='M150 60C158 44 174 34 192 36M157 50C166 50 174 54 178 60M164 43C166 32 172 24 180 20M176 37C180 28 186 22 194 20M147 60C146 42 154 26 168 14M147 46C140 40 136 32 136 24M153 32C150 24 151 16 154 9';
   return s+L(g,K,10)+L(g,'#f0d9a8',4.6)};

  WW.SY.waldbrand = WW.SY.feuer; WW.SY.mischen = [100, '<g transform="translate(-4 14) scale(.61)">' + WW.SY.fichte[1] + '</g><g transform="translate(44 14) scale(.61)">' + WW.SY.buche[1] + '</g>'];
  WW.syText = function (n, w) { var s = WW.SY[n]; if (!s) return ''; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 106 ' + (s[0] + 6) + '"' + (w ? ' width="' + w + '" height="' + Math.round(w * (s[0] + 6) / 106) + '"' : '') + '>' + s[1] + '</svg>'; };
  WW.sy = function (n, w, kl) { var e = document.createElement('span'); e.className = 'sy' + (kl ? ' ' + kl : ''); e.innerHTML = WW.syText(n, w); return e; };
  // dieselbe Zeichnung als Bild für Leinwände
  var cache = {};
  WW.syBild = function (n) { if (!cache[n]) { var i = new Image(), s = WW.SY[n]; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(WW.syText(n, 212)); i.verh = (s[0] + 6) / 106; cache[n] = i; } return cache[n]; };
  // Motiv: Tiere, Pflanzen und alles auf Karten sind Fotos (freie Fotos oder mit Gemini erzeugt, siehe LIESMICH). Kulissen und Spielfiguren in gezeichneten Szenen holen sich ihre Zeichnung mit WW.sy.
  var FOTOS = ('pilz amsel blaumeise buche bucheckern eichhoernchen fuchs habicht kraeuter maus raupe reh waldkauz gewoelle nachtpfauenauge haselnuss schillerfalter kellerassel regenwurm springschwanz laub skelettblatt totholz laubstreu waschbaer springkraut knoeterich roetelmaus luchs schneeschuhhase buchdrucker kahlflaeche fichtensterben winterwald buchen_winter weizen rinder ' +
    'specht muecke bussard fledermaus larve engerling maulwurf salamander heuschrecke schnecke igel kaninchen ameise frosch laich haeher huhn eiche fichte birke hasel holunder weissdorn brombeere farn moos baerlauch roeschen eichenkeim gras loewenzahn steinpilz harz windwurf holz dachstuhl ' +
    'regen gewitter wind stein nebel frost trocken bodenwasser luft licht quelle feuchte kies mineral sonne schnee sand thermo hagel bakterien kot bach mauer grube waldboden teich unke kiefer waldbrand').split(' ');
  // Namen, für die es ein Foto unter anderem Namen gibt
  var AUCH = { kaefer: 'buchdrucker', beere: 'brombeere', kraut: 'baerlauch', setzling: 'eichenkeim', blitz: 'gewitter', haus: 'dachstuhl', rmaus: 'roetelmaus', feldmaus: 'maus', kauz: 'waldkauz', spring: 'springkraut', knoet: 'knoeterich', ecker: 'bucheckern', brot: 'weizen', boden: 'waldboden', erde: 'bodenwasser', humus: 'waldboden', wasser: 'quelle', assel: 'kellerassel' };
  WW.hatFoto = function (n) { return FOTOS.indexOf(AUCH[n] || n) >= 0; };
  WW.fotoVon = function (n) { return AUCH[n] || n; };
  // freigestelltes Foto (durchsichtiger Hintergrund) für Tiere, die sich in einer gezeichneten Kulisse bewegen: maus, kauz, kauz_flug, kaefer
  WW.frei = function (n, kl) { var h = WW.h; return h('span.sy.frei' + (kl ? '.' + kl : ''), h('img', { src: 'bilder/frei_' + n + '.webp', alt: '', draggable: 'false' })); };
  WW.motiv = function (n, kl) { if (/^w_/.test(n)) return WW.h('img.ganz' + (kl ? '.' + kl : ''), { src: WW.bild(n), alt: '', draggable: 'false' }); if (WW.hatFoto(n)) return WW.h('img' + (kl ? '.' + kl : ''), { src: WW.bild(AUCH[n] || n, true), alt: '', draggable: 'false' }); return WW.sy(n, null, kl); };
})();
