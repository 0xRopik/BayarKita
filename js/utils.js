'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const dialog = $('dialog');
const main = $('main');
const rupiah = (value) => 'Rp' + Number(value).toLocaleString('id-ID');
const when = (date, options = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(date).toLocaleDateString('id-ID', options);
const pause = (ms = 900) => new Promise((resolve) => setTimeout(resolve, ms));
const randomDigits = (n) =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => x % 10).join('');
const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const detail = (key, value) =>
  `<div class="detail"><span>${key}</span><strong>${value}</strong></div>`;
const btn = (action, label, css = 'primary', value = '') =>
  `<button type="button" data-action="${action}" data-value="${value}" class="${css}">${label}</button>`;
const round = (action, img, title, value = '') =>
  `<button type="button" class="round" data-action="${action}" data-value="${value}" aria-label="${title}" title="${title}">${icon(img)}</button>`;
const loading = (label) => `<span class="spinner"></span>${label}`;
let toastTimeout;
function toast(message, type = 'info') {
  clearTimeout(toastTimeout);
  const el = $('#toast');
  (dialog.open ? dialog : document.body).append(el);
  el.innerHTML =
    icon(type === 'error' ? 'circle-x' : type === 'success' ? 'circle-check' : 'info') +
    escapeHTML(message);
  el.className = 'show ' + type;
  toastTimeout = setTimeout(() => (el.className = ''), 3200);
}
function openDialog(title, content, cls = '') {
  document.body.append($('#toast'));
  $('#toast').className = '';
  dialog.className = cls;
  dialog.innerHTML = `<div class="line dialog-head"><h2 id="title">${title}</h2>${round('close', 'x', 'Tutup')}</div>${content}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.dialog-head button').focus({ preventScroll: true });
}

// Riwayat awal hanya contoh tampilan. Pembayaran baru dicatat terpisah dari status tagihan.
const storageKey = 'bayarkita-v1';
function initialData() {
  const rows = [
    ['pln', 'Listrik PLN', '521012345678', 'Virtual Account BCA', 285000],
    ['pulsa', 'Pulsa Telkomsel', '081234567890', 'QRIS', 51000],
    ['internet', 'Internet IndiHome', '121987654321', 'Virtual Account BNI', 325000],
    ['spp', 'Biaya Kuliah', user.nim, 'Teller / Kasir', 450000],
    ['pdam', 'Air PDAM', '720012345', 'QRIS', 102000],
  ];
  const history = rows.map(([key, title, target, method, amount], i) => ({
    key,
    title,
    target,
    method,
    amount,
    date: Date.now() - (i + 1) * 86400000,
    id: 'BK-DEMO-1020' + i,
    info: [['Keterangan', 'Transaksi contoh']],
  }));
  return {
    user,
    history,
    balance: 2450000,
    paid: [],
    claimed: [],
    hidden: false,
    dark: false,
    seen: false,
  };
}
function getData() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (
      data?.user &&
      ['history', 'paid', 'claimed'].every((k) => Array.isArray(data[k])) &&
      Number.isFinite(data.balance)
    )
      return data;
  } catch {
    /* Penyimpanan mungkin dinonaktifkan di peramban. */
  }
  return null;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    toast('Penyimpanan lokal tidak tersedia. Data hanya berlaku selama sesi ini.', 'error');
  }
}
function updateState() {
  state = getData() || state;
}
