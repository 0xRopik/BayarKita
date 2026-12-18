'use strict';
const user = { name: 'Muhamad ROpik', nim: '231011403029', kelas: '07TPLE016' };
const pages = {
  beranda: ['house', 'Beranda'],
  tagihan: ['receipt-text', 'Bayar Tagihan'],
  kuliah: ['graduation-cap', 'Biaya Kuliah'],
  pulsa: ['smartphone', 'Pulsa & Data'],
  riwayat: ['history', 'Riwayat'],
};
const services = {
  pln: 'Listrik PLN',
  pdam: 'Air PDAM',
  internet: 'Internet',
  spp: 'Biaya Kuliah',
  pulsa: 'Pulsa',
  data: 'Paket Data',
  seminar: 'Seminar',
  more: 'Lainnya',
  bpjs: 'BPJS Kesehatan',
  tv: 'TV Kabel',
  saldo: 'Isi Saldo',
};
const billData = {
  pln: {
    123456789012: ['Muhamad ROpik', 'Jl. Surya Kencana No. 8, Pamulang', 245000, 5000],
    521001234567: ['Fitri Lestari', 'Jl. Anggrek No. 7, Ciputat', 176500],
    521009876543: ['Indra Saputra', 'Jl. Melati No. 14, Depok', 327000, 10000],
    1234567890: ['Siti Aisyah', 'Jl. Benda Raya No. 25, Jakarta', 98500],
    987654321012: ['Fajar Nugroho', 'Jl. Sawo No. 7, Bogor', 419000, 0, true],
  },
  pdam: {
    12345678: ['Muhamad ROpik', 'Jl. Surya Kencana No. 8, Pamulang', 92500],
    1234567890: ['Anita Putri', 'Jl. Mawar No. 11, Jakarta', 107000, 3000],
    87654321: ['Adi Wijaya', 'Jl. Raya No. 1, Bandung', 65800],
  },
  internet: {
    123456789012: ['Muhamad ROpik', 'IndiHome · 50 Mbps, Pamulang', 315000],
    1234567890: ['Dewi Larasati', 'Biznet · 100 Mbps, Jakarta', 375000, 15000],
    9876543210: ['Bintang Putra', 'MyRepublic · 30 Mbps, Bogor', 248000],
  },
  seminar: {
    WEB20261: ['Muhamad ROpik', 'Seminar Teknologi Web · Aula A', 85000],
    EVENT123: ['Novi Anggraini', 'Workshop UI/UX · Lab 2', 125000],
    SEMINAR01: ['Putri Eka', 'Seminar Kewirausahaan · Aula B', 50000],
  },
  bpjs: { 112233445566: ['Dimas Ardi', 'Kelas II · Tangerang Selatan', 100000] },
  tv: { 12344321: ['Rani Indah', 'Paket Keluarga · Serpong', 175000] },
};
const students = {
  231011403029: [user.name, 450000, 2],
  231011403030: ['Salsabila Putri', 475000, 1],
  231011403031: ['Bagus Pratama', 500000, 0],
};
const tuition = Object.fromEntries(
  Object.entries(students).map(([nim, [name, amount, paid]], i) => [
    nim,
    Array.from({ length: 6 }, (_, j) => ({
      name,
      nim,
      amount,
      paid: j < paid,
      code: String(786248962486436 + i * 10 + j),
      desc: `SPP Semester Ganjil 2026/2027 · Cicilan ke-${j + 1}`,
    })),
  ]),
);
const exams = [
  {
    code: '986248962486438',
    desc: 'Tagihan UTS · Semester 20252',
    nim: user.nim,
    name: user.name,
    amount: 300000,
    paid: false,
  },
  {
    code: '986248962486439',
    desc: 'Tagihan UAS · Semester 20252',
    nim: user.nim,
    name: user.name,
    amount: 350000,
    paid: true,
  },
];
const invoices = [...exams, ...Object.values(tuition).flat()];
const providers = [
  ['Telkomsel', '0811 0812 0813 0821 0822 0823 0851 0852 0853'],
  ['XL Axiata', '0817 0818 0819 0859 0877 0878'],
  ['Indosat Ooredoo', '0814 0815 0816 0855 0856 0857 0858'],
  ['Tri (3)', '0895 0896 0897 0898 0899'],
  ['Smartfren', '0881 0882 0883 0884 0885 0886 0887 0888 0889'],
  ['AXIS', '0831 0832 0833 0838'],
];
const products = {
  pulsa: [10000, 25000, 50000, 100000, 200000].map((amount) => [rupiah(amount), amount + 1000]),
  data: [
    ['3 GB · 7 hari', 15000],
    ['8 GB · 14 hari', 30000],
    ['15 GB · 30 hari', 55000],
    ['30 GB · 30 hari', 85000],
    ['50 GB · 30 hari', 125000],
    ['100 GB · 30 hari', 180000],
  ],
};
const methods = {
  va: 'Virtual Account',
  qr: 'QRIS',
  cash: 'Teller / Kasir',
  wallet: 'Saldo BayarKita',
};
const promos = [
  ['Cashback 20%', 'Bayar tagihan listrik PLN pertamamu', 'pln', 0.2, 25000],
  ['Cashback 10%', 'Isi pulsa pertama di BayarKita', 'pulsa', 0.1, 10000],
  ['Cashback 15%', 'Beli paket data pertamamu', 'data', 0.15, 15000],
];
