const NOMOR_WA = '6281245710261';

const GAMBAR_PRODUK = {
  'fleur-cardigan': 'images/16.png',
  'sienna-cardigan': 'images/12.png',
  'mocca-zip-top': 'images/13.png',
  'coco-cardigan': 'images/14.png',
  'dahlia-shirt': 'images/hm2.png',
  'aurora-shirt': 'images/18.png',
  'honey-shirt': 'images/19.png',
  'bunny-shirt': 'images/20.png',
  'noura-dress': 'images/21.png',
  'selena-dress': 'images/24.png',
  'safira-dress': 'images/26.png',
  'queen-elora-dress': 'images/27.png',
  'amara-dress': 'images/29.png',
  'rosie-dress': 'images/30.png',
  'flora-set': 'images/31.png',
  'luna-set': 'images/32.png',
  'ivory-set': 'images/33.png',
  'lilac-skirt': 'images/34.png',
  'misty-pants': 'images/35.png',
  'smoky-pants': 'images/36.png',
  'denim-muse-jacket': 'images/46.png',
  'mocha-bloom-shirt': 'images/47.png',
  'mauve-pearl-top': 'images/48.png',
  'latte-collar-top': 'images/49.png',
  'white-rose-blouse': 'images/50.png',
  'ribbon-crop-cardigan': 'images/51.png'
};

function katFilter(kategori) {
  switch (kategori) {
    case 'Cardigan':
    case 'Atasan':
      return 'rajut';
    case 'Kemeja':
    case 'Blus':
      return 'kemeja';
    case 'Dress':
      return 'gamis';
    case 'Set':
      return 'oneset';
    case 'Rok':
    case 'Celana':
      return 'bawahan';
    default:
      return (kategori || '').toLowerCase();
  }
}

function rp(n) {
  return 'Rp' + Number(n).toLocaleString('id-ID');
}

function siapkanProduk(p) {
  return {
    ...p,
    nama: p.name,
    kat: katFilter(p.kategori),
    img: GAMBAR_PRODUK[p.slug] || '',
    asli: p.harga_normal,
    diskonPct: p.diskon_persen || 0
  };
}

async function muatProduk() {
  const res = await fetch(new URL('products.json', document.baseURI).href);
  if (!res.ok) throw new Error('Gagal memuat produk');
  const data = await res.json();
  return data.map(siapkanProduk);
}

function slugDariUrl() {
  const dariQuery = new URLSearchParams(location.search).get('slug');
  if (dariQuery) return dariQuery;
  const parts = location.pathname.replace(/\/+$/, '').split('/');
  const last = parts.pop() || '';
  if (last && last !== 'produk-detail' && last !== 'produk-detail.html') {
    return decodeURIComponent(last);
  }
  return '';
}

function tautanWa(p) {
  const pesan = `Halo A2 Store, saya mau pesan:\n${p.nama}\nHarga: ${rp(p.harga)}`;
  return `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
}
