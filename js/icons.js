// Lucide (ISC) — lihat assets/lucide-license.txt
const paths = {
  house:
    '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  'receipt-text':
    '<path d="M13 16H8" />\n  <path d="M14 8H8" />\n  <path d="M16 12H8" />\n  <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />',
  'graduation-cap':
    '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />\n  <path d="M22 10v6" />\n  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />',
  smartphone:
    '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" />\n  <path d="M12 18h.01" />',
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n  <path d="M12 7v5l4 2" />',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0" />\n  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
  moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
  sun: '<circle cx="12" cy="12" r="4" />\n  <path d="M12 2v2" />\n  <path d="M12 20v2" />\n  <path d="m4.93 4.93 1.41 1.41" />\n  <path d="m17.66 17.66 1.41 1.41" />\n  <path d="M2 12h2" />\n  <path d="M20 12h2" />\n  <path d="m6.34 17.66-1.41 1.41" />\n  <path d="m19.07 4.93-1.41 1.41" />',
  'chevron-down': '<path d="m6 9 6 6 6-6" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  'chevron-left': '<path d="m15 18-6-6 6-6" />',
  'calendar-days':
    '<path d="M8 2v3" />\n  <path d="M16 2v3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M8 13h.01" />\n  <path d="M12 13h.01" />\n  <path d="M16 13h.01" />\n  <path d="M8 17h.01" />\n  <path d="M12 17h.01" />\n  <path d="M16 17h.01" />',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />\n  <circle cx="12" cy="12" r="3" />',
  'eye-off':
    '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />\n  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />\n  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />\n  <path d="m2 2 20 20" />',
  wallet:
    '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />\n  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
  plus: '<path d="M5 12h14" />\n  <path d="M12 5v14" />',
  'circle-plus':
    '<circle cx="12" cy="12" r="10" />\n  <path d="M8 12h8" />\n  <path d="M12 8v8" />',
  'arrow-right': '<path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />',
  'badge-percent':
    '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />\n  <path d="m15 9-6 6" />\n  <path d="M9 9h.01" />\n  <path d="M15 15h.01" />',
  x: '<path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />',
  info: '<circle cx="12" cy="12" r="10" />\n  <path d="M12 16v-4" />\n  <path d="M12 8h.01" />',
  check: '<path d="M20 6 9 17l-5-5" />',
  'circle-check': '<circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />',
  printer:
    '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />\n  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />\n  <rect x="6" y="14" width="12" height="8" rx="1" />',
  'qr-code':
    '<rect width="5" height="5" x="3" y="3" rx="1" />\n  <rect width="5" height="5" x="16" y="3" rx="1" />\n  <rect width="5" height="5" x="3" y="16" rx="1" />\n  <path d="M21 16h-3a2 2 0 0 0-2 2v3" />\n  <path d="M21 21v.01" />\n  <path d="M12 7v3a2 2 0 0 1-2 2H7" />\n  <path d="M3 12h.01" />\n  <path d="M12 3h.01" />\n  <path d="M12 16v.01" />\n  <path d="M16 12h1" />\n  <path d="M21 12v.01" />\n  <path d="M12 21v-1" />',
  landmark:
    '<path d="M10 18v-7" />\n  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />\n  <path d="M14 18v-7" />\n  <path d="M18 18v-7" />\n  <path d="M3 22h18" />\n  <path d="M6 18v-7" />',
  store:
    '<path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />\n  <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />\n  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />\n  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" />\n  <path d="M19 12H5" />',
  'trash-2':
    '<path d="M10 11v6" />\n  <path d="M14 11v6" />\n  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />\n  <path d="M3 6h18" />\n  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
  search: '<path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />',
  'circle-help':
    '<circle cx="12" cy="12" r="10" />\n  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />\n  <path d="M12 17h.01" />',
  'help-circle':
    '<circle cx="12" cy="12" r="10" />\n  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />\n  <path d="M12 17h.01" />',
  'refresh-cw':
    '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />\n  <path d="M8 16H3v5" />',
  'user-round': '<circle cx="12" cy="8" r="5" />\n  <path d="M20 21a8 8 0 0 0-16 0" />',
  'wallet-cards':
    '<path d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21" />\n  <path d="M3 7h18" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />',
  'list-filter': '<path d="M2 5h20" />\n  <path d="M6 12h12" />\n  <path d="M9 19h6" />',
  'clock-3': '<circle cx="12" cy="12" r="10" />\n  <path d="M12 6v6h4" />',
  'shield-check':
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n  <path d="m9 12 2 2 4-4" />',
  'triangle-alert':
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />\n  <path d="M12 9v4" />\n  <path d="M12 17h.01" />',
  'circle-x':
    '<circle cx="12" cy="12" r="10" />\n  <path d="m15 9-6 6" />\n  <path d="m9 9 6 6" />',
  banknote:
    '<rect width="20" height="12" x="2" y="6" rx="2" />\n  <circle cx="12" cy="12" r="2" />\n  <path d="M6 12h.01M18 12h.01" />',
  'arrow-down-left': '<path d="M17 7 7 17" />\n  <path d="M17 17H7V7" />',
  'arrow-up-right': '<path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />',
  'map-pin':
    '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />\n  <circle cx="12" cy="10" r="3" />',
  'ticket-percent':
    '<path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />\n  <path d="M9 9h.01" />\n  <path d="m15 9-6 6" />\n  <path d="M15 15h.01" />',
  'book-open':
    '<path d="M12 5v16" />\n  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'rows-3':
    '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M21 9H3" />\n  <path d="M21 15H3" />',
  'chart-no-axes-column': '<path d="M5 21v-6" />\n  <path d="M12 21V3" />\n  <path d="M19 21V9" />',
};
function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

// Ilustrasi kecil untuk pintasan dan baris transaksi.
const symbols = {
  pln: [
    '#fff4d6',
    '<path fill="#ffb409" d="M22 1 6 21Q4 24 8 24h8l-2 13q0 3 3 1l16-21q2-3-2-3h-9l3-11q0-3-3-2"/> <path fill="#ff9100" d="M14 37 26 19H15l7-5h9q4 0 2 3L17 38q-3 2-3-1"/>',
  ],
  pdam: [
    '#e3f3ff',
    '<path fill="#38adff" d="M20 2C16 8 6 18 6 24a14 14 0 0 0 28 0C34 18 24 8 20 2"/> <path fill="#1476ea" d="M29 14Q35 35 10 34C26 47 41 28 29 14"/><path d="M12 24q0 5 5 7" fill="none" stroke="white" stroke-linecap="round" stroke-width="3"/>',
  ],
  internet: [
    '#efeaff',
    '<path d="M4 14Q20 0 36 14M10 21q10-9 20 0m-14 6q4-4 8 0" fill="none" stroke="#8753ed" stroke-width="4.6" stroke-linecap="round"/><circle cx="20" cy="33" r="2.9" fill="#6533cf"/>',
  ],
  spp: [
    '#def8ef',
    '<path fill="#00ae88" d="M8 18v12q12 9 24 0V18"/><path fill="#00886f" d="m8 18 24 1v7l-12 5-12-5z"/><path fill="#00bd96" d="M1 15 20 5l19 10-19 10z"/><path d="m20 15 16 3v10" stroke="#006e59" stroke-width="2" fill="none"/><circle cx="36" cy="29" r="2.2" fill="#006e59"/>',
  ],
  pulsa: [
    '#e4efff',
    '<rect x="9" y="2" rx="5" width="22" height="36" fill="#3765e5"/><rect x="12" y="6" width="16" height="24" rx="2" fill="#82baff"/><path fill="white" d="m22 9-9 11h6l-1 7 9-11h-6Z"/><circle cx="20" cy="34" r="1.7" fill="white"/>',
  ],
  data: [
    '#dcf8fc',
    '<circle cx="20" cy="20" r="17" fill="#09accc"/><path stroke="#dfffff" d="M4 20h32M7 11q13 5 26 0M7 29q13-5 26 0" fill="none" stroke-width="2"/><ellipse cx="20" cy="20" rx="8" ry="16" fill="none" stroke="#dfffff" stroke-width="2"/>',
  ],
  seminar: [
    '#ffeaef',
    '<g transform="rotate(-30 20 20)"><path fill="#f45180" d="M5 8h30q3 0 3 3v5a4 4 0 0 0 0 8v5q0 3-3 3H5q-3 0-3-3v-5a4 4 0 0 0 0-8v-5q0-3 3-3Z"/><path stroke="white" stroke-width="2" d="M26 9v4m0 3v4m0 3v4m0 2v3"/><path fill="white" d="m15 13 2 5 5 .5-4 3 1 5-4-3-4 3 1-5-4-3 5-.5Z"/></g>',
  ],
  more: [
    '#eef1f6',
    [4, 21.5]
      .map((x) =>
        [4, 21.5]
          .map((y) => `<rect fill="#68768e" width="14" height="14" rx="4" x="${x}" y="${y}"/>`)
          .join(''),
      )
      .join(''),
  ],
};
function art(key) {
  if (!symbols[key])
    return `<span class="tile">${icon({ saldo: 'wallet', bpjs: 'shield-check', tv: 'rows-3' }[key])}</span>`;
  const [color, shape] = symbols[key];
  return `<span class="tile" style="background:${color}"><svg viewBox="0 0 40 40" aria-hidden="true">${shape}</svg></span>`;
}
