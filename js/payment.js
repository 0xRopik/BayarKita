'use strict';
let order,
  method,
  bank,
  ref,
  timer,
  deadline,
  busy = false;
const isPaid = (item) => item.paid || state.paid.includes(item.code);
const used = () => order.codes?.some((code) => state.paid.includes(code));
function reward() {
  const offer = promos.find((p) => p[2] === order.key);
  return offer && !state.claimed.includes(order.key)
    ? Math.min(Math.floor(order.amount * offer[3]), offer[4])
    : 0;
}
function checkout() {
  updateState();
  if (used()) return toast('Tagihan sudah dibayar. Silakan cek kembali.', 'error');
  method = '';
  bank = 'BCA';
  ref = '';
  const icons = { va: 'landmark', qr: 'qr-code', cash: 'store', wallet: 'wallet' };
  const choices = Object.keys(methods).filter((m) => m !== 'wallet' || order.key !== 'saldo');
  openDialog(
    'Konfirmasi Pembayaran',
    `
    <div class="summary">${detail(order.title, order.target)}${order.info.map((pair) => detail(...pair)).join('')}
    ${detail('Total pembayaran', rupiah(order.amount))}${reward() ? detail('Cashback ke saldo', '+ ' + rupiah(reward())) : ''}</div>
    <h3>Metode Pembayaran</h3>
    <div class="options methods">${choices.map((m) => `<button type="button" aria-pressed="false" data-action="method" data-value="${m}">${icon(icons[m])} ${methods[m]}</button>`).join('')}</div>
    <div id="instructions" aria-live="polite"></div>
    <p class="notice">${icon('info', 16)} Simulasi saja. Jangan transfer uang sungguhan.</p>
    <div class="buttons">${btn('close', 'Batal', 'secondary')}${btn('pay', 'Bayar Sekarang')}</div>`,
  );
}
function showMethod(value) {
  clearInterval(timer);
  $('#toast').className = '';
  method = value;
  $$('[data-action="method"]').forEach((b) =>
    b.setAttribute('aria-pressed', b.dataset.value === method),
  );
  const box = $('#instructions');
  const code = () =>
    `<div class="line ref"><strong>${ref}</strong>${round('copy', 'copy', 'Salin kode')}</div>`;
  if (method === 'va') {
    ref = { BCA: '8801', BNI: '8802', Mandiri: '8803' }[bank] + randomDigits(12);
    box.innerHTML = `<label for="bank">Bank tujuan</label><select id="bank">${['BCA', 'BNI', 'Mandiri'].map((b) => `<option ${bank === b ? 'selected' : ''}>${b}</option>`).join('')}</select>
      ${code()}<p>Pilih Transfer → Virtual Account di aplikasi ${bank}. Masukkan nomor di atas dan nominal ${rupiah(order.amount)}, lalu konfirmasi.</p>`;
  } else if (method === 'cash') {
    ref = 'BK' + randomDigits(9);
    box.innerHTML = `<b>Kode pembayaran</b>${code()}<p>Tunjukkan kode ke kasir di salah satu lokasi simulasi.</p><ul><li>Gerai Pamulang · Jl. Siliwangi No. 12</li><li>Kantor Ciputat · Jl. Dewi Sartika No. 8</li></ul>`;
  } else if (method === 'qr') {
    ref = 'QR' + randomDigits(12);
    const qr = qrcode(0, 'M');
    qr.addData(`SIMULASI BAYARKITA | ${ref} | IDR ${order.amount}`);
    qr.make();
    deadline = Date.now() + 300000;
    box.innerHTML = `<div class="qr" role="img" aria-label="Kode QR simulasi">${qr.createSvgTag(4, 16)}</div>
      <p style="text-align:center">QRIS simulasi · <strong id="timer" aria-live="off">05:00</strong></p>`;
    timer = setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      if (!s) {
        clearInterval(timer);
        box.innerHTML = 'QR kedaluwarsa. ' + btn('renew', 'Buat QR baru', 'link');
      } else
        $('#timer').textContent = [Math.floor(s / 60), s % 60]
          .map((n) => String(n).padStart(2, '0'))
          .join(':');
    }, 500);
  } else {
    ref = '';
    box.innerHTML = detail('Saldo tersedia', rupiah(state.balance));
  }
  $('.buttons', dialog).scrollIntoView({ block: 'nearest' });
}
function paymentError() {
  if (!method) return 'Pilih metode pembayaran terlebih dahulu.';
  if (method === 'qr' && Date.now() >= deadline) return 'QR kedaluwarsa. Buat QR baru.';
  if (method === 'va' && !/^\d{16}$/.test(ref)) return 'Nomor VA tidak valid.';
  if (method === 'wallet' && state.balance < order.amount)
    return 'Saldo tidak cukup. Pilih metode lain atau isi saldo.';
  if (used()) return 'Tagihan sudah lunas. Silakan cek kembali.';
}
async function pay(button) {
  if (busy) return;
  updateState();
  if (paymentError()) return toast(paymentError(), 'error');
  busy = true;
  $$('button,select', dialog).forEach((b) => (b.disabled = true));
  button.innerHTML = loading('Memproses pembayaran...');
  await pause(1150);
  // Periksa lagi setelah jeda untuk mengantisipasi perubahan pada tab lain.
  updateState();
  busy = false;
  if (paymentError()) {
    const error = paymentError();
    checkout();
    toast(error, 'error');
    return;
  }
  const cashback = reward();
  const tx = {
    ...order,
    method: methods[method] + (method === 'va' ? ' ' + bank : ''),
    ref,
    date: Date.now(),
    id: 'BK' + Date.now() + randomDigits(3),
    cashback,
  };
  if (cashback) state.claimed.push(order.key);
  state.balance +=
    cashback + (order.key === 'saldo' ? order.amount : method === 'wallet' ? -order.amount : 0);
  state.paid.push(...(order.codes || []));
  state.history.unshift(tx);
  state.seen = false;
  save();
  clearInterval(timer);
  if ((location.hash.slice(1).split('/')[0] || 'beranda') !== page) {
    // Saat tombol kembali ditekan ketika pembayaran sedang diproses.
    history.replaceState(null, '', '#' + page + (page === 'beranda' ? '' : '/' + key));
  }
  if ($('#lookup') && order.key !== 'saldo') {
    header();
    renderResult($('#number').value.toUpperCase());
  } else render();
  receipt(tx, true);
  if (getData()?.history[0]?.id === tx.id) toast('Transaksi berhasil disimpan.', 'success');
  else toast('Transaksi hanya tersedia sementara. Periksa izin penyimpanan.', 'error');
}
function receipt(tx, success = false) {
  const rows = [
    ['ID transaksi', tx.id],
    ['Waktu', when(tx.date) + ' · ' + new Date(tx.date).toLocaleTimeString('id-ID')],
    ['Layanan', tx.title],
    ['Tujuan', tx.target],
    ...tx.info,
    ['Metode', tx.method],
    ...(tx.ref ? [['Kode pembayaran', tx.ref]] : []),
    ...(tx.cashback ? [['Cashback', rupiah(tx.cashback)]] : []),
  ];
  openDialog(
    success ? 'Pembayaran Berhasil' : 'Bukti Transaksi',
    `
    <div class="receipt-top"><span>${icon('check', 32)}</span><h2>${rupiah(tx.amount)}</h2>BayarKita · Berhasil</div>
    <div class="summary">${rows.map(([k, v]) => detail(escapeHTML(k), escapeHTML(v))).join('')}</div>
    <p class="notice">Bukti simulasi untuk Project UAS Pemrograman Web 2.</p>
    <div class="buttons">${btn('close', 'Selesai', 'secondary')}${btn('print', icon('printer', 17) + ' Cetak Struk')}</div>`,
    'receipt',
  );
}
function deposit() {
  openDialog(
    'Isi Saldo',
    `<p>Pilih nominal saldo simulasi.</p><div class="options products">${[50000, 100000, 200000, 500000, 1000000, 2000000].map((n) => btn('amount', rupiah(n), '', n)).join('')}</div>`,
  );
}
