'use strict';
function header() {
  document.documentElement.classList.toggle('dark', state.dark);
  $('nav').innerHTML = Object.entries(pages)
    .map(
      ([id, [img, text]]) =>
        `<a href="#${id}" ${page === id ? 'aria-current="page"' : ''}>${icon(img, 19)}<span>${text}</span><small>${{ tagihan: 'Tagihan', kuliah: 'Kuliah', pulsa: 'Pulsa' }[id] || text}</small></a>`,
    )
    .join('');
  $('.tools').innerHTML =
    round('theme', state.dark ? 'sun' : 'moon', state.dark ? 'Mode terang' : 'Mode gelap') +
    `<div class="${state.seen ? '' : 'dot'}">${round('alerts', 'bell', 'Notifikasi')}</div>
    <button class="profile" data-action="profile" aria-label="Profil saya"><b>MR</b>${icon('chevron-down', 16)}</button>`;
}
function banner() {
  const [title, sub] = promos[slide];
  return `<img src="assets/promo.webp" alt="">
    <div class="promo-label">${icon('ticket-percent', 16)} Promo Spesial</div>
    <h2>${title}</h2><p>${sub}</p>
    ${btn('promo', 'Lihat Promo ' + icon('arrow-right', 16), 'primary')}
    <div class="dots">${promos.map((_, i) => `<button data-action="slide" data-value="${i}" aria-label="Promo ${i + 1}" aria-pressed="${i === slide}"></button>`).join('')}</div>
    <div class="arrows">${round('slide', 'chevron-left', 'Promo sebelumnya', (slide + 2) % 3)}${round('slide', 'chevron-right', 'Promo berikutnya', (slide + 1) % 3)}</div>`;
}
const shortcut = (key) =>
  btn('service', art(key) + `<span>${services[key]}</span>`, 'shortcut', key);
function balance() {
  return `<div class="wallet-label">${icon('wallet', 21)} Saldo BayarKita ${round('hide', state.hidden ? 'eye-off' : 'eye', state.hidden ? 'Tampilkan saldo' : 'Sembunyikan saldo')}</div>
    <strong>${state.hidden ? 'Rp •••••••' : rupiah(state.balance)}</strong>
    <div class="actions">${btn('deposit', icon('circle-plus', 18) + ' Isi Saldo', 'white')}
    <a href="#riwayat" class="glass">${icon('history', 18)} Riwayat</a></div>`;
}
function dashboard() {
  return `<div class="intro line"><div><h1>Halo, ${escapeHTML(state.user.name)}! <img src="assets/wave.svg" alt="" width="29"></h1>
    <p>Mau bayar apa hari ini?</p></div><span class="date">${icon('calendar-days', 18)} ${when(Date.now(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
    <div class="hero">
      <section class="wallet">${balance()}</section>
      <section aria-label="Promo" class="promo" aria-live="polite">${banner()}</section>
    </div>
    <section class="panel services"><h2>Layanan</h2>
      <div class="service-grid">${Object.keys(services).slice(0, 8).map(shortcut).join('')}</div>
    </section>
    <section class="panel activity">
      <div class="line"><h2>Transaksi Terakhir</h2><a class="link" href="#riwayat">Lihat Semua ${icon('arrow-right', 17)}</a></div>
      ${historyTable(state.history.slice(0, 5))}
    </section>`;
}
function historyTable(rows) {
  if (!rows.length)
    return `<div class="empty">${icon('receipt-text', 36)}<h3>Belum ada transaksi</h3><p>Transaksi yang sesuai akan muncul di sini.</p></div>`;
  return `<table class="transactions"><thead><tr><th>Layanan</th><th>Tanggal</th><th>Metode Pembayaran</th><th>Nominal</th><th>Status</th><th aria-label="Detail"></th></tr></thead>
    <tbody>${rows
      .map(
        (t) => `<tr data-action="receipt" data-value="${escapeHTML(t.id)}">
      <td><button data-action="receipt" data-value="${escapeHTML(t.id)}">${art(t.key)}<span>${escapeHTML(t.title)}<small>${escapeHTML(t.target)}</small></span></button></td>
      <td>${when(t.date)}</td><td>${escapeHTML(t.method)}</td><td>${t.key === 'saldo' ? '+ ' : ''}${rupiah(t.amount)}</td>
      <td><span class="status">Berhasil</span></td><td>${icon('chevron-right', 18)}</td></tr>`,
      )
      .join('')}</tbody></table>`;
}
function historyView() {
  const spent = state.history.reduce((n, t) => (t.key === 'saldo' ? n : n + t.amount), 0);
  return `<div class="intro line"><div><h1>Riwayat Transaksi</h1><p>Total pengeluaran tercatat · ${rupiah(spent)}</p></div>
    ${state.history.length ? btn('clear', icon('trash-2', 17) + ' Hapus Riwayat', 'danger') : ''}</div>
    <section class="panel activity">
    <div class="filters"><label>${icon('search', 18)}<input type="search" placeholder="Cari layanan, nomor, atau ID transaksi" aria-label="Cari transaksi"></label>
      <select aria-label="Filter layanan"><option value="">Semua layanan</option>${Object.keys(
        services,
      )
        .filter((k) => k !== 'more')
        .map((k) => `<option value="${k}">${services[k]}</option>`)
        .join('')}</select>
    </div><div id="results">${historyTable(state.history)}</div></section>`;
}
function filterHistory() {
  const term = $('.filters input').value.trim().toLowerCase();
  const key = $('.filters select').value;
  $('#results').innerHTML = historyTable(
    state.history.filter(
      (t) =>
        (!key || t.key === key) &&
        [t.title, t.target, t.method, t.id].join(' ').toLowerCase().includes(term),
    ),
  );
}
function tabs(keys, names = services) {
  return `<div class="tabs">${keys.map((k) => `<button data-action="switch" data-value="${k}" aria-pressed="${key === k}">${billData[k] ? art(k) : ''}${names[k]}</button>`).join('')}</div>`;
}
function lookupView() {
  const school = page === 'kuliah',
    nim = key === 'spp',
    code = key === 'kode',
    event = key === 'seminar';
  const ids = nim
    ? Object.keys(students)
    : code
      ? exams.map((x) => x.code)
      : Object.keys(billData[key]);
  const label = nim
    ? 'Nomor Induk Mahasiswa (NIM)'
    : code
      ? 'Nomor Tagihan'
      : event
        ? 'Nomor Referensi'
        : 'Nomor Pelanggan';
  return `<div class="intro"><h1>${school ? 'Biaya Kuliah' : 'Bayar Tagihan'}</h1>
    <p>${school ? 'Cek cicilan semester atau cari dengan nomor tagihan.' : 'Pilih layanan dan cek rincian tagihan sebelum membayar.'}</p></div>
    <section class="panel">
    ${school ? tabs(['spp', 'kode'], { spp: 'Cicilan SPP', kode: 'Kode Tagihan' }) : tabs(Object.keys(billData))}
    <form id="lookup" novalidate><label for="number">${label}</label>
      <div class="entry"><input type="text" inputmode="${event ? 'text' : 'numeric'}" id="number" aria-describedby="error" placeholder="Masukkan ${nim ? '12 digit NIM' : code ? '15 digit nomor tagihan' : event ? '8–12 huruf atau angka' : '8–12 digit nomor pelanggan'}" autocomplete="off">
      <button class="primary" type="submit">${icon('search', 18)} ${nim ? 'Lihat Tagihan Semester' : 'Cek Tagihan'}</button></div>
      <div id="error" role="alert"></div></form>
      <div class="examples"><span>Contoh ${nim ? 'NIM' : code ? 'kode' : 'nomor'} simulasi</span> ${ids.map((id) => btn('example', id, 'example', id)).join('')}</div>
    </section><div id="results" aria-live="polite"></div>`;
}
function statusLabel(paid) {
  return `<span class="status ${paid ? '' : 'pending'}">${paid ? 'Lunas' : 'Belum Lunas'}</span>`;
}
function installmentTable(items) {
  return `<section class="panel"><div class="line"><h2>Tagihan Semester</h2><strong>${items[0].name} · ${items[0].nim}</strong></div>
    <table class="spp"><thead><tr><th>No.</th><th>Deskripsi</th><th>Jumlah</th><th>Status</th><th><input aria-label="Pilih semua cicilan yang belum lunas" type="checkbox" id="all" ${items.every(isPaid) ? 'disabled' : ''}></th></tr></thead>
    <tbody>${items
      .map(
        (
          item,
          i,
        ) => `<tr><td>${i + 1}</td><td>${item.desc}<small>${item.code}</small></td><td>${rupiah(item.amount)}</td><td>${statusLabel(isPaid(item))}</td>
    <td><input aria-label="Pilih cicilan ${i + 1}" type="checkbox" value="${item.code}" ${isPaid(item) ? 'disabled' : ''}></td></tr>`,
      )
      .join('')}</tbody></table>
    <div class="line total"><strong id="sum" aria-live="polite">Total · Rp0</strong>${items.every(isPaid) ? 'Semua cicilan sudah lunas' : btn('checkout', 'Bayar Cicilan')}</div></section>`;
}
function billCard(order, paid) {
  return `<section class="panel bill"><div class="line"><h2>${order.title}</h2>${statusLabel(paid)}</div>
    ${detail(key === 'kode' ? 'No. Tagihan' : key === 'seminar' ? 'No. Referensi' : 'No. Pelanggan', order.target)}
    ${order.info.map((pair) => detail(...pair)).join('')}
    <div class="total line"><strong>Total tagihan · ${rupiah(order.amount)}</strong>${paid ? 'Tagihan sudah lunas' : btn('checkout', 'Lanjutkan Pembayaran')}</div></section>`;
}

function topupView() {
  return `<div class="intro"><h1>Pulsa & Paket Data</h1><p>Masukkan nomor HP untuk mendeteksi provider secara otomatis.</p></div>
    <section class="panel">${tabs(['pulsa', 'data'])}
    <form id="topup" novalidate>
      <label for="number">Nomor HP</label><input id="number" type="tel" inputmode="numeric" aria-describedby="error" placeholder="Contoh 081234567890" autocomplete="off">
      <div id="error" role="alert"></div>
      <h3>Pilih Provider</h3><div class="options providers">${providers.map(([name], i) => `<button type="button" data-action="provider" data-value="${i}" aria-pressed="false"><span class="logo logo${i}">${['Telkomsel', 'XL', 'im3', '3', 'smartfren', 'AXIS'][i]}</span>${name}</button>`).join('')}</div>
      <h3>${key === 'pulsa' ? 'Nominal Pulsa' : 'Pilihan Paket Data'}</h3>
      <div class="options products">${products[key].map(([desc, price], i) => `<button type="button" data-action="product" data-value="${i}" aria-pressed="false">${desc}<small>Harga ${rupiah(price)}</small></button>`).join('')}</div>
      <div class="total line"><strong id="sum">Total · Rp0</strong><button class="primary" type="submit">Lanjutkan Pembayaran</button></div>
    </form></section>`;
}
