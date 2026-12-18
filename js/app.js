'use strict';
let state = getData() || initialData(),
  page,
  key,
  slide = 0,
  provider = -1,
  product = -1;
save();
function render() {
  header();
  document.title = 'BayarKita — ' + pages[page][1];
  main.innerHTML = {
    beranda: dashboard,
    tagihan: lookupView,
    kuliah: lookupView,
    pulsa: topupView,
    riwayat: historyView,
  }[page]();
  provider = product = -1;
  window.scrollTo(0, 0);
}
function navigate() {
  if (busy) return;
  dialog.close();
  let [route, sub] = location.hash.slice(1).split('/');
  if (route === 'utama' && page) {
    main.focus();
    return;
  }
  page = Object.hasOwn(pages, route) ? route : 'beranda';
  if (page === 'tagihan') key = Object.hasOwn(billData, sub) ? sub : 'pln';
  if (page === 'kuliah') key = sub === 'kode' ? 'kode' : 'spp';
  if (page === 'pulsa') key = sub === 'data' ? 'data' : 'pulsa';
  updateState();
  render();
  main.focus({ preventScroll: true });
}
function go(path) {
  dialog.close();
  if (location.hash !== '#' + path) history.pushState(null, '', '#' + path);
  navigate();
}
function service(k) {
  if (k === 'more')
    return openDialog(
      'Semua Layanan',
      `<div class="service-grid">${Object.keys(services)
        .filter((x) => x !== 'more')
        .map(shortcut)
        .join('')}</div>`,
    );
  if (k === 'saldo') return deposit();
  go(k === 'spp' ? 'kuliah' : ['pulsa', 'data'].includes(k) ? 'pulsa/' + k : 'tagihan/' + k);
}
function showError(message) {
  $('#error').textContent = message;
  $('#number').setAttribute('aria-invalid', Boolean(message));
  return !message;
}
function validate() {
  const number = $('#number').value;
  if (page === 'pulsa') {
    const match = providers.findIndex(([, prefixes]) =>
      prefixes.split(' ').includes(number.slice(0, 4)),
    );
    setProvider(number.length >= 4 ? match : -1);
    if (!/^08\d{8,11}$/.test(number))
      return showError('Gunakan 10–13 digit angka yang diawali 08.');
    if (match < 0) return showError('Awalan nomor tidak terdaftar pada enam provider.');
  } else {
    if (key === 'spp' && !/^\d{12}$/.test(number))
      return showError('NIM harus terdiri dari 12 digit angka.');
    if (key === 'kode' && !/^\d{15}$/.test(number))
      return showError('Masukkan 15 digit nomor tagihan.');
    if (key === 'seminar' && !/^[a-z0-9]{8,12}$/i.test(number))
      return showError('Gunakan 8–12 huruf atau angka.');
    if (billData[key] && key !== 'seminar' && !/^\d{8,12}$/.test(number))
      return showError('Nomor pelanggan harus terdiri dari 8–12 digit angka.');
  }
  return showError('');
}
function renderResult(id) {
  const result = $('#results');
  result.innerHTML = '';
  order = null;
  if (key === 'spp' && tuition[id]) {
    result.innerHTML = installmentTable(tuition[id]);
  } else if (key === 'kode') {
    const item = invoices.find((x) => x.code === id);
    if (item) {
      order = {
        key: 'spp',
        title: 'Biaya Kuliah',
        target: id,
        codes: [id],
        amount: item.amount,
        info: [
          ['Mahasiswa', item.name],
          ['NIM', item.nim],
          ['Deskripsi', item.desc],
        ],
      };
      result.innerHTML = billCard(order, isPaid(item));
    }
  } else if (billData[key]?.[id]) {
    const [name, address, amount, fine = 0, paid] = billData[key][id];
    const date = new Date(),
      due = new Date(date.getFullYear(), date.getMonth() + (fine ? -1 : 0), 25);
    const code = key + '-' + id,
      event = key === 'seminar';
    order = {
      key,
      title: services[key],
      target: id,
      codes: [code],
      amount: amount + fine,
      info: [
        [event ? 'Peserta' : 'Pelanggan', name],
        [event ? 'Acara' : 'Alamat / layanan', address],
        ['Periode', when(due, { month: 'long', year: 'numeric' })],
        ['Jatuh tempo', when(due)],
        ['Tagihan pokok', rupiah(amount)],
        ['Denda', rupiah(fine)],
      ],
    };
    result.innerHTML = billCard(order, paid || used());
  }
  if (!result.innerHTML) {
    const message =
      (key === 'spp' ? 'NIM' : key === 'kode' ? 'Kode tagihan' : 'Nomor') +
      ' tidak terdaftar. Coba salah satu contoh simulasi.';
    showError(message);
    toast(message, 'error');
  } else result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
async function lookup(form) {
  const field = $('#number'),
    id = field.value.toUpperCase(),
    button = $('button', form);
  const label = button.innerHTML;
  button.disabled = field.disabled = true;
  $('#results').innerHTML = '';
  button.innerHTML = loading('Memeriksa tagihan...');
  await pause();
  if (!form.isConnected) return;
  field.disabled = button.disabled = false;
  button.innerHTML = label;
  updateState();
  renderResult(id);
}
function selectInstallments(target) {
  const boxes = $$('.spp tbody input:enabled');
  if (target.id === 'all') boxes.forEach((b) => (b.checked = target.checked));
  const codes = boxes.filter((b) => b.checked).map((b) => b.value);
  const items = invoices.filter((item) => codes.includes(item.code));
  $('#all').checked = items.length === boxes.length;
  $('#all').indeterminate = items.length > 0 && !$('#all').checked;
  const amount = items.reduce((sum, item) => sum + item.amount, 0);
  $('#sum').textContent = `${items.length} cicilan · ${rupiah(amount)}`;
  order = items.length
    ? {
        key: 'spp',
        title: 'Biaya Kuliah',
        target: items[0].nim,
        amount,
        codes,
        info: [
          ['Mahasiswa', items[0].name],
          ...items.map((item) => [item.desc, rupiah(item.amount)]),
        ],
      }
    : null;
}
function mark(action, value) {
  $$(`[data-action="${action}"]`).forEach((b) =>
    b.setAttribute('aria-pressed', +b.dataset.value === value),
  );
}
function setProvider(i) {
  provider = i;
  mark('provider', i);
}
function chooseProvider(i) {
  const field = $('#number'),
    prefixes = providers[i][1].split(' ');
  if (field.value.length > 4 && !prefixes.includes(field.value.slice(0, 4))) {
    return toast('Provider tidak cocok dengan nomor. Ubah nomor HP terlebih dahulu.', 'error');
  }
  setProvider(i);
  if (field.value.length <= 4) field.value = prefixes[0];
  showError('');
  field.focus();
}
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) return $('#number').focus();
  if (e.target.id === 'lookup') return lookup(e.target);
  if (product < 0) return toast('Pilih nominal pulsa atau paket data.', 'error');
  const [desc, price] = products[key][product],
    name = providers[provider][0];
  order = {
    key,
    title: services[key] + ' ' + name,
    target: $('#number').value,
    amount: price,
    info: [
      ['Provider', name],
      [key === 'pulsa' ? 'Nominal' : 'Paket', desc],
      ['Harga', rupiah(price)],
    ],
  };
  checkout();
});
document.addEventListener('input', ({ target }) => {
  if (target.id === 'number') {
    if ($('#results')) $('#results').innerHTML = '';
    validate();
  }
  if (target.closest('.filters')) filterHistory();
});
document.addEventListener('change', ({ target }) => {
  if (target.closest('.spp')) selectInstallments(target);
  if (target.id === 'bank') {
    bank = target.value;
    showMethod('va');
    $('#bank').focus();
  }
});
function promo() {
  const [title, sub, k, , limit] = promos[slide];
  const claimed = state.claimed.includes(k);
  openDialog(
    'Promo Spesial',
    `<section class="offer"><h2>${title}</h2><p>${sub}. Cashback maksimal ${rupiah(limit)} akan masuk ke saldo simulasi setelah transaksi pertama berhasil. Berlaku satu kali per layanan, untuk semua metode.</p></section>
    ${claimed ? '<strong>Promo sudah digunakan.</strong>' : btn('service', 'Gunakan Promo', 'primary', k)}`,
  );
}
function help() {
  openDialog(
    'Pusat Bantuan',
    `<details open><summary>Bagaimana cara mencoba pembayaran?</summary><p>Pilih layanan, klik salah satu nomor contoh, lalu cek tagihan. Pilih metode dan klik Bayar Sekarang untuk menyelesaikan simulasi. Tidak perlu transfer uang.</p></details>
    <details><summary>Bagaimana cara membayar cicilan?</summary><p>Buka Biaya Kuliah, masukkan ${user.nim}, lalu pilih satu atau beberapa cicilan yang belum lunas. Untuk UTS, gunakan Kode Tagihan 986248962486438.</p></details>
    <details><summary>Di mana saya bisa mencetak struk?</summary><p>Klik transaksi di Riwayat, lalu pilih Cetak Struk. Di dialog cetak, pilih printer atau Simpan sebagai PDF.</p></details>
    <details><summary>Ke mana data saya disimpan?</summary><p>Data hanya tersimpan di peramban ini. Menghapus riwayat tidak membatalkan pembayaran atau mengembalikan promo dan saldo.</p></details>`,
  );
}
// Satu pengendali klik juga melayani tombol yang dirender setelah pencarian.
const actions = {
  close: () => dialog.close(),
  help,
  promo,
  service,
  deposit,
  switch: (v) => go(page + '/' + v),
  theme: () => {
    state.dark = !state.dark;
    save();
    header();
    $('[data-action="theme"]').focus();
  },
  hide: () => {
    state.hidden = !state.hidden;
    save();
    $('.wallet').innerHTML = balance();
    $('[data-action="hide"]').focus();
  },
  slide: (v) => {
    slide = +v;
    $('.promo').innerHTML = banner();
  },
  profile: () =>
    openDialog(
      'Profil Saya',
      `<div class="summary">${detail('Nama', user.name)}${detail('NIM', user.nim)}${detail('Kelas', user.kelas)}</div><p>Project UAS · Pemrograman Web 2</p>${btn('help', icon('circle-help') + ' Pusat Bantuan', 'link')}`,
    ),
  alerts: () => {
    state.seen = true;
    save();
    header();
    openDialog(
      'Notifikasi',
      `<div class="messages">${
        state.history
          .slice(0, 4)
          .map((t) =>
            btn(
              'receipt',
              icon('circle-check') + escapeHTML(t.title) + ' · ' + rupiah(t.amount) + ' berhasil',
              '',
              t.id,
            ),
          )
          .join('') || '<p>Belum ada pemberitahuan transaksi.</p>'
      }</div>`,
    );
  },
  example: (v) => {
    if ($('#number').disabled) return;
    $('#number').value = v;
    $('#number').dispatchEvent(new Event('input', { bubbles: true }));
    $('#number').focus();
  },
  provider: (v) => chooseProvider(+v),
  product: (v) => {
    product = +v;
    mark('product', product);
    $('#sum').textContent = 'Total · ' + rupiah(products[key][product][1]);
  },
  checkout: () =>
    order ? checkout() : toast('Pilih minimal satu cicilan yang belum lunas.', 'error'),
  amount: (v) => {
    order = { key: 'saldo', title: 'Isi Saldo', target: user.name, amount: +v, info: [] };
    checkout();
  },
  method: showMethod,
  renew: () => showMethod('qr'),
  copy: async () => {
    try {
      await navigator.clipboard.writeText(ref);
      toast('Kode disalin.', 'success');
    } catch {
      toast('Pilih teks kode untuk menyalinnya secara manual.');
    }
  },
  pay: (_, b) => pay(b),
  receipt: (id) => {
    const t = state.history.find((x) => x.id === id);
    if (t) receipt(t);
  },
  print: () => window.print(),
  clear: () =>
    openDialog(
      'Hapus semua riwayat?',
      `<p>Semua struk akan dihapus permanen. Saldo dan status lunas tetap tersimpan.</p><div class="buttons">${btn('close', 'Batal', 'secondary')}${btn('confirm-clear', 'Hapus Semua', 'danger')}</div>`,
    ),
  'confirm-clear': () => {
    state.history = [];
    save();
    dialog.close();
    render();
    toast('Riwayat dihapus.', 'success');
  },
};
document.addEventListener('click', (event) => {
  const control = event.target.closest('[data-action]');
  if (control && !busy) actions[control.dataset.action](control.dataset.value, control);
});
dialog.addEventListener('cancel', (event) => {
  if (busy) event.preventDefault();
});
dialog.addEventListener('close', () => {
  clearInterval(timer);
  if ($('#toast', dialog)) document.body.append($('#toast'));
});
$('.skip').addEventListener('click', (e) => {
  e.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', navigate);
window.addEventListener('storage', (e) => {
  if (e.key === storageKey) updateState();
});
navigate();
