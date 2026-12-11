// =====================================================
// PENGATURAN TOKO - isi nomor WhatsApp di sini
// =====================================================
const TOKO = {
  wa: '082268497144'   // nomor WhatsApp tujuan pesanan
};

// Buka chat WhatsApp. Nomor berawalan 0 otomatis diubah ke 62.
function kirimWA(teks) {
  const nomor = TOKO.wa.replace(/\D/g, '').replace(/^0/, '62');
  if (!nomor) return alert('Nomor WhatsApp belum diisi. Buka js/script.js, isi bagian wa.');
  const url = 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(teks);
  if (!window.open(url, '_blank')) location.href = url;
}

// =====================================================
// DATA PRODUK
// foto  : alamat foto milikmu di folder img/ (ganti nama file di sini)
// kata  : kata kunci foto sementara dari internet kalau fotomu belum ada
// warna : [nama, kode warna]    ukuran : pilihan ukuran
// =====================================================
const UK = ['S', 'M', 'L', 'XL'];
const PRODUK = [
  { id: 1, nama: 'Kemeja Linen', jenis: 'Atasan', ket: 'Linen katun, potongan longgar', harga: 329000, tag: 'Terlaris', foto: 'img/produk-1.jpeg', kata: 'linen,shirt', ukuran: UK,
    warna: [['Putih', '#f1f1ee'], ['Biru muda', '#a9bfd8'], ['Hijau sage', '#9aa98f'], ['Hitam', '#1d1f22']] },
  { id: 2, nama: 'Kaos Boxy', jenis: 'Atasan', ket: 'Katun 24s tebal, potongan boxy', harga: 169000, tag: '', foto: 'img/produk-2.jpeg', kata: 'tshirt', ukuran: UK,
    warna: [['Hitam', '#1d1f22'], ['Putih', '#f1f1ee'], ['Abu', '#8b9199'], ['Navy', '#1f2f55']] },
  { id: 3, nama: 'Hoodie Zip', jenis: 'Jaket', ket: 'Fleece lembut, ada saku dalam', harga: 449000, tag: 'Baru', foto: 'img/produk-3.jpeg', kata: 'hoodie', ukuran: UK,
    warna: [['Abu', '#8b9199'], ['Hitam', '#1d1f22'], ['Hijau army', '#4f5b3f']] },
  { id: 4, nama: 'Jaket Denim', jenis: 'Jaket', ket: 'Denim washed, kancing logam', harga: 599000, tag: 'Populer', foto: 'img/produk-4.jpeg', kata: 'denim,jacket', ukuran: UK,
    warna: [['Biru muda', '#7f9dbf'], ['Biru tua', '#2b3f66'], ['Hitam', '#1d1f22']] },
  { id: 5, nama: 'Celana Chino', jenis: 'Celana', ket: 'Slim fit, bahan melar nyaman', harga: 389000, tag: '', foto: 'img/produk-5.jpeg', kata: 'chinos,pants', ukuran: ['28', '30', '32', '34'],
    warna: [['Krem', '#d6c9ad'], ['Hitam', '#1d1f22'], ['Olive', '#667052'], ['Navy', '#1f2f55']] },
  { id: 6, nama: 'Celana Kargo', jenis: 'Celana', ket: 'Ripstop ringan, enam saku', harga: 429000, tag: '', foto: 'img/produk-6.jpeg', kata: 'cargo,pants', ukuran: ['28', '30', '32', '34'],
    warna: [['Olive', '#667052'], ['Hitam', '#1d1f22'], ['Coklat', '#7a5d43']] },
  { id: 7, nama: 'Topi Baseball', jenis: 'Aksesori', ket: 'Katun washed, tali bisa diatur', harga: 129000, tag: 'Klasik', foto: 'img/produk-7.jpeg', kata: 'cap,hat', ukuran: ['All size'],
    warna: [['Hitam', '#1d1f22'], ['Krem', '#d6c9ad'], ['Navy', '#1f2f55'], ['Merah', '#a8322d']] },
  { id: 8, nama: 'Tas Selempang', jenis: 'Aksesori', ket: 'Kanvas tebal, tahan percikan air', harga: 249000, tag: '', foto: 'img/produk-8.jpeg', kata: 'canvas,bag', ukuran: ['All size'],
    warna: [['Hitam', '#1d1f22'], ['Olive', '#667052'], ['Krem', '#d6c9ad']] }
];

const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');
const $ = id => document.getElementById(id);
function toast(t) {
  $('toast').textContent = t; $('toast').classList.add('show');
  clearTimeout(toast.w); toast.w = setTimeout(() => $('toast').classList.remove('show'), 1800);
}
// Foto milikmu dulu. Kalau belum ada: foto sementara dari internet. Kalau gagal juga: kotak polos.
document.addEventListener('error', e => {
  const t = e.target;
  if (t.tagName !== 'IMG' || !t.dataset.nama) return;
  if (t.dataset.online && !t.dataset.tried) { t.dataset.tried = 1; t.src = t.dataset.online; }
  else t.outerHTML = '<div class="ph">' + t.dataset.nama + '</div>';
}, true);

// ===== Tas belanja (tersimpan di browser). Kunci: id|warna|ukuran =====
let tas = {};
try { tas = JSON.parse(localStorage.getItem('kelana-tas')) || {}; } catch (e) {}
const simpan = () => { try { localStorage.setItem('kelana-tas', JSON.stringify(tas)); } catch (e) {} };

// ===== Produk: filter, cari, urutkan =====
let filter = 'Semua';
function tampilProduk() {
  const kata = $('cari').value.trim().toLowerCase(), urut = $('urut').value;
  let data = PRODUK.filter(p => (filter === 'Semua' || p.jenis === filter) && p.nama.toLowerCase().includes(kata));
  if (urut) data.sort((a, b) => urut === 'murah' ? a.harga - b.harga : b.harga - a.harga);
  $('products').innerHTML = data.length ? data.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="thumb">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
        <img src="${p.foto}" alt="${p.nama}" data-nama="${p.nama}" data-online="https://loremflickr.com/640/800/${p.kata}?lock=${p.id}" loading="lazy">
        <button class="add">Tambah ke tas</button></div>
      <div class="info"><div><h3>${p.nama}</h3><small>${p.ket}</small></div><strong>${rupiah(p.harga)}</strong></div>
      <div class="sw" role="group" aria-label="Pilih warna">${p.warna.map((w, i) =>
        `<button data-w="${i}" aria-pressed="${i === 0}" aria-label="${w[0]}" title="${w[0]}" style="background:${w[1]}"></button>`).join('')}</div>
      <div class="sz" role="group" aria-label="Pilih ukuran">${p.ukuran.map((u, i) =>
        `<button data-u="${u}" aria-pressed="${i === 0}">${u}</button>`).join('')}</div>
    </article>`).join('') : '<p class="none">Produk tidak ditemukan.</p>';
}
function tampilFilter() {
  $('chips').innerHTML = ['Semua', 'Atasan', 'Jaket', 'Celana', 'Aksesori'].map(j =>
    `<button aria-pressed="${j === filter}" data-j="${j}">${j}</button>`).join('');
}
$('chips').onclick = e => { if (e.target.dataset.j) { filter = e.target.dataset.j; tampilFilter(); tampilProduk(); } };
$('cari').oninput = $('urut').onchange = tampilProduk;
$('products').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const card = b.closest('.card');
  if ('w' in b.dataset || 'u' in b.dataset) {
    b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    return;
  }
  if (b.classList.contains('add')) {
    const k = [card.dataset.id, card.querySelector('.sw [aria-pressed=true]').dataset.w, card.querySelector('.sz [aria-pressed=true]').dataset.u].join('|');
    tas[k] = (tas[k] || 0) + 1; simpan(); tampilTas();
    toast(PRODUK.find(p => p.id == card.dataset.id).nama + ' masuk ke tas');
  }
};

// ===== Tas =====
function detail(k) {
  const [id, w, u] = k.split('|'), p = PRODUK.find(x => x.id == id);
  return p && p.warna[w] ? { p, label: p.warna[w][0] + ' / ' + u } : null;
}
function tampilTas() {
  let total = 0, jumlah = 0, html = '';
  Object.keys(tas).forEach(k => {
    const d = detail(k);
    if (!d) { delete tas[k]; return; }
    total += d.p.harga * tas[k]; jumlah += tas[k];
    html += `<li><div><strong>${d.p.nama}</strong><br><small>${d.label} - ${rupiah(d.p.harga)}</small></div>
      <div class="qty"><button data-a="-" data-k="${k}" aria-label="Kurangi">-</button> ${tas[k]} <button data-a="+" data-k="${k}" aria-label="Tambah">+</button></div></li>`;
  });
  $('items').innerHTML = html || '<li class="empty">Tasmu masih kosong.</li>';
  $('count').textContent = jumlah;
  $('total').textContent = rupiah(total);
}
$('items').onclick = e => {
  const { a, k } = e.target.dataset;
  if (!a) return;
  tas[k] += a === '+' ? 1 : -1;
  if (tas[k] <= 0) delete tas[k];
  simpan(); tampilTas();
};
function bukaTas(buka) {
  $('drawer').classList.toggle('open', buka);
  $('drawer').setAttribute('aria-hidden', !buka);
  $('overlay').hidden = !buka;
  if (buka) $('closeBag').focus();
}
$('openBag').onclick = () => bukaTas(true);
$('closeBag').onclick = $('overlay').onclick = () => bukaTas(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape') bukaTas(false); });

// Checkout: buka WhatsApp dengan ringkasan pesanan
$('checkout').onclick = () => {
  const ks = Object.keys(tas);
  if (!ks.length) return toast('Tasmu masih kosong');
  let total = 0;
  const baris = ks.map(k => {
    const d = detail(k); total += d.p.harga * tas[k];
    return '- ' + d.p.nama + ' (' + d.label + ') x' + tas[k] + ' = ' + rupiah(d.p.harga * tas[k]);
  });
  const teks = 'Halo Kelana, saya ingin memesan:\n' + baris.join('\n') + '\nTotal: ' + rupiah(total);
  kirimWA(teks);
};

// ===== Menu mobile & form =====
$('burger').onclick = () => $('burger').setAttribute('aria-expanded', $('menu').classList.toggle('open'));
$('menu').onclick = () => $('menu').classList.remove('open');
$('form').onsubmit = e => {
  e.preventDefault();
  kirimWA('Halo Kelana, saya ' + $('nama').value + ' (' + $('email').value + ').\n' + $('pesan').value);
};

tampilFilter(); tampilProduk(); tampilTas();
