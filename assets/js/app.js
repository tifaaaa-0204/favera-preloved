/* FAVÉRA Competition Edition v4 — Private Payment Proof + Anti-Fraud Admin + Commission System */
const STORAGE_KEY = 'favera_competition_db_v5';

function icon(name, cls = '') {
  const paths = {
    spark: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>',
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-7h6v7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    bag: '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/>',
    mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    wallet: '<path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 14h2"/><path d="M4 7V5a2 2 0 0 1 2-2h12"/>'
  };
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
}

const DEFAULT_DB = {
  currentUser: null,
  commissionRate: 5,
  users: [
    { id: 1, name: 'Administrator FAVÉRA', email: 'admin@favera.id', password: 'password123', phone: '081200000001', role: 'admin', status: 'active' },
    { id: 2, name: 'Tifaa', email: 'tifaa@favera.id', password: 'password123', phone: '087774956429', role: 'customer', status: 'active' },
    { id: 3, name: 'Ikram', email: 'ikram@favera.id', password: 'password123', phone: '082260670030', role: 'customer', status: 'active' }
  ],
  categories: [
    { id: 1, name: 'Fashion', description: 'Sweater, cardigan, dan busana preloved estetik.', status: 'active' },
    { id: 2, name: 'Sepatu', description: 'Sneakers original dan alas kaki terawat.', status: 'active' },
    { id: 3, name: 'Elektronik', description: 'Laptop, audio, dan peralatan elektronik rumah tangga.', status: 'active' },
    { id: 4, name: 'Rumah Tangga', description: 'Rak susun, laci penyimpanan, dan perlengkapan rumah.', status: 'active' }
  ],
  districts: [
    'Tampan', 'Marpoyan Damai', 'Bukit Raya', 'Sukajadi',
    'Pekanbaru Kota', 'Rumbai', 'Tenayan Raya', 'Payung Sekaki'
  ],
  products: [
    {
      id: 101, seller_id: 2, category_id: 3,
      name: 'Speaker Karaoke Bluetooth K12 (2 Mic)',
      description: 'Colorful karaoke sound system model K12 warna krem aesthetic lengkap dengan 2 mikrofon wireless dan box asli.',
      price: 115000, stock: 2, district: 'Tampan', location_detail: 'Jl. HR. Soebrantas',
      condition: 'like_new', status: 'active', created_at: '2026-12-23', image: 'assets/img/karaoke_k12.jpg'
    },
    {
      id: 102, seller_id: 3, category_id: 4,
      name: 'Rak Laundry Susun 3 Tingkat Roda',
      description: 'Rak penyimpanan kamar mandi/laundry 3 tingkat warna putih bersih dengan keranjang bawah lepas-pasang dan roda.',
      price: 140000, stock: 1, district: 'Marpoyan Damai', location_detail: 'Jl. Kaharuddin Nasution',
      condition: 'good', status: 'active', created_at: '2026-12-22', image: 'assets/img/rak_laundry.jpg'
    },
    {
      id: 103, seller_id: 2, category_id: 1,
      name: 'Sweater Rajut Motif Kepang Dusty Pink',
      description: 'Sweater rajut tebal motif cable knit bentuk hati warna dusty pink lembut. Tidak berbulu, nyaman dipakai.',
      price: 78000, stock: 1, district: 'Sukajadi', location_detail: 'Jl. Ahmad Yani',
      condition: 'like_new', status: 'active', created_at: '2026-12-24', image: 'assets/img/sweater_rajut.jpg'
    },
    {
      id: 104, seller_id: 3, category_id: 4,
      name: 'Jemuran Baju Lipat 3 Tingkat Stainless',
      description: 'Jemuran pakaian serbaguna 3 susun dengan aksen biru putih dan roda bawah.',
      price: 125000, stock: 1, district: 'Bukit Raya', location_detail: 'Jl. Sudirman',
      condition: 'good', status: 'active', created_at: '2026-12-21', image: 'assets/img/jemuran_lipat.jpg'
    },
    {
      id: 105, seller_id: 2, category_id: 2,
      name: 'Adidas Handball Spezial Green Suede',
      description: 'Sepatu sneakers preloved warna hijau emerald bahan suede premium dengan sol gum klasik lengkap box.',
      price: 685000, stock: 1, district: 'Pekanbaru Kota', location_detail: 'Area Mal SKA',
      condition: 'like_new', status: 'active', created_at: '2026-12-24', image: 'assets/img/adidas_spezial.jpg'
    },
    {
      id: 106, seller_id: 3, category_id: 3,
      name: 'MacBook Pro Silver Fullset Box & Charger',
      description: 'Laptop Apple MacBook Pro warna silver mulus lengkap dus original dan adaptor charger.',
      price: 7450000, stock: 1, district: 'Tampan', location_detail: 'Dekat Kampus UIN Suska',
      condition: 'like_new', status: 'active', created_at: '2026-12-23', image: 'assets/img/macbook_pro.jpg'
    },
    {
      id: 107, seller_id: 2, category_id: 3,
      name: 'Samsung Microwave Oven Mirror Digital',
      description: 'Microwave oven Samsung warna silver dengan pintu kaca hitam elegan, panel digital, dan box asli.',
      price: 890000, stock: 1, district: 'Sukajadi', location_detail: 'Jl. Tuanku Tambusai',
      condition: 'good', status: 'active', created_at: '2026-12-20', image: 'assets/img/microwave_samsung.jpg'
    },
    {
      id: 108, seller_id: 2, category_id: 1,
      name: 'Cardigan Tweed Cream List Hitam',
      description: 'Outerwear/cardigan bahan bouclé lembut warna cream dengan aksen list hitam elegan.',
      price: 110000, stock: 1, district: 'Marpoyan Damai', location_detail: 'Jl. Arifin Achmad',
      condition: 'like_new', status: 'active', created_at: '2026-12-24', image: 'assets/img/cardigan_tweed.jpg'
    },
    {
      id: 109, seller_id: 3, category_id: 1,
      name: 'Cardigan Rajut Garis Maroon Putih',
      description: 'Cardigan rajut lengan panjang motif garis horizontal maroon dan putih dengan kancing depan berkilau.',
      price: 65000, stock: 1, district: 'Payung Sekaki', location_detail: 'Jl. Soekarno-Hatta',
      condition: 'good', status: 'active', created_at: '2026-12-19', image: 'assets/img/cardigan_garis.jpg'
    },
    {
      id: 110, seller_id: 2, category_id: 4,
      name: 'Laci Lemari Plastik 4 Susun Motif Anyaman',
      description: 'Lemari laci serbaguna 4 tingkat warna putih motif anyaman estetik.',
      price: 195000, stock: 1, district: 'Rumbai', location_detail: 'Jl. Yos Sudarso',
      condition: 'good', status: 'active', created_at: '2026-12-18', image: 'assets/img/laci_4susun.jpg'
    }
  ],
  cart: [],
  favorites: [],
  orders: [
    {
      id: 501,
      order_number: 'FVR-261224-7089',
      buyer_id: 3,
      seller_id: 2,
      items: [{ product_id: 101, name: 'Speaker Karaoke Bluetooth K12 (2 Mic)', price: 115000, qty: 1, image: 'assets/img/karaoke_k12.jpg' }],
      total: 115000,
      commission_rate: 5,
      commission_amount: 5750,
      seller_net: 109250,
      payment_method: 'QRIS',
      payment_status: 'paid',
      payment_proof: null,
      is_disputed: false,
      status: 'completed',
      delivery_address: 'Area Mal SKA Pekanbaru',
      created_at: '2026-12-24'
    },
    {
      id: 502,
      order_number: 'FVR-261224-9142',
      buyer_id: 3,
      seller_id: 2,
      items: [{ product_id: 105, name: 'Adidas Handball Spezial Green Suede', price: 685000, qty: 1, image: 'assets/img/adidas_spezial.jpg' }],
      total: 685000,
      commission_rate: 5,
      commission_amount: 34250,
      seller_net: 650750,
      payment_method: 'Transfer Bank',
      payment_status: 'waiting_verification',
      payment_proof: null,
      is_disputed: false,
      status: 'payment_review',
      delivery_address: 'Jl. Sudirman Pekanbaru',
      created_at: '2026-12-24'
    }
  ],
  notifications: [
    {
      id: 1,
      user_id: 2,
      title: 'Pesanan Selesai',
      message: 'Pesanan FVR-261224-7089 selesai. Pendapatan bersih Rp109.250 (setelah komisi platform 5% Rp5.750).',
      is_read: 0,
      created_at: '2026-12-24 15:10'
    },
    {
      id: 2,
      user_id: 1,
      title: 'Komisi Masuk',
      message: 'Komisi platform Rp5.750 tercatat dari pesanan FVR-261224-7089.',
      is_read: 0,
      created_at: '2026-12-24 15:10'
    }
  ]
};

function loadDB() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DB));
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }
  return JSON.parse(raw);
}

function saveDB(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let db = loadDB();
let currentView = 'home';
let viewParam = null;
let flashMsg = null;

function money(val) {
  return 'Rp' + Number(val || 0).toLocaleString('id-ID');
}

function getUser(id) {
  return db.users.find(u => u.id === id);
}

function getCat(id) {
  return db.categories.find(c => c.id === id);
}

function condLabel(c) {
  return {
    new: 'Baru',
    like_new: 'Seperti Baru',
    good: 'Baik',
    fair: 'Cukup Baik'
  }[c] || 'Baik';
}

function statusLabel(s) {
  return {
    pending: 'Menunggu Pembayaran / Konfirmasi',
    payment_review: 'Bukti Sedang Diverifikasi',
    awaiting_receipt: 'Siap Diserahkan (Meetup)',
    completed: 'Selesai',
    cancelled: 'Dibatalkan'
  }[s] || s;
}

function payStatusLabel(s) {
  return {
    pending: 'Belum Upload Bukti',
    waiting_verification: 'Menunggu Verifikasi',
    paid: 'Lunas / Terverifikasi',
    rejected: 'Bukti Ditolak (Upload Ulang)',
    pending_collection: 'Bayar saat COD'
  }[s] || s;
}

function waUrl(phone, msg) {
  let d = String(phone || '').replace(/\D+/g, '');
  if (!d) return '';
  if (d.startsWith('0')) d = '62' + d.slice(1);
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent(msg);
}

function showFlash(type, message) {
  flashMsg = { type, message };
  render();
  setTimeout(() => {
    flashMsg = null;
    const el = document.getElementById('flash-box');
    if (el) el.remove();
  }, 3800);
}

function navigate(view, param = null) {
  currentView = view;
  viewParam = param;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function resetDemoData() {
  if (!confirm('Reset semua data ke kondisi awal FAVÉRA v4?')) return;
  localStorage.removeItem(STORAGE_KEY);
  db = loadDB();
  showFlash('success', 'Data berhasil direset ke kondisi awal.');
  navigate('home');
}

/* SIDEBAR & TOPBAR */
function renderSidebar() {
  const u = db.currentUser ? getUser(db.currentUser) : null;
  const unread = u ? db.notifications.filter(n => n.user_id === u.id && !n.is_read).length : 0;

  let html = `
    <a class="side-brand" onclick="navigate('home')">
      <div class="side-brand-top">
        <span class="side-brand-logo">${icon('spark', 'ic-sm')}</span>
        <strong>FAVÉRA</strong>
      </div>
      <small>PRELOVED DENGAN MAKNA</small>
    </a>
  `;

  if (u && u.role === 'admin') {
    const disputedCount = db.orders.filter(o => o.is_disputed).length;
    html += `
      <div class="side-label">PANEL ADMINISTRATOR</div>
      <a class="side-link ${currentView === 'admin-dash' ? 'active' : ''}" onclick="navigate('admin-dash')">${icon('chart')} Dasbor & Komisi</a>
      <a class="side-link ${currentView === 'admin-orders' ? 'active' : ''}" onclick="navigate('admin-orders')">${icon('receipt')} Transaksi ${disputedCount ? `<span class="side-count">${disputedCount}</span>` : ''}</a>
      <a class="side-link ${currentView === 'admin-products' ? 'active' : ''}" onclick="navigate('admin-products')">${icon('box')} CRUD Barang</a>
      <a class="side-link ${currentView === 'admin-cats' ? 'active' : ''}" onclick="navigate('admin-cats')">${icon('tag')} CRUD Kategori</a>
      <a class="side-link ${currentView === 'admin-users' ? 'active' : ''}" onclick="navigate('admin-users')">${icon('users')} Kelola & Awasi Akun</a>
      <div class="side-promo">
        <small>KOMISI PLATFORM</small>
        <strong>${db.commissionRate}% PER<br>TRANSAKSI</strong>
        <p>Otomatis terhitung dari setiap pesanan selesai.</p>
        <a onclick="resetDemoData()">Reset Data Demo ${icon('arrowRight', 'ic-sm')}</a>
      </div>
    `;
  } else {
    html += `
      <div class="side-label">MENU UTAMA</div>
      <a class="side-link ${currentView === 'home' ? 'active' : ''}" onclick="navigate('home')">${icon('home')} Beranda</a>
      <a class="side-link ${currentView === 'catalog' && !viewParam ? 'active' : ''}" onclick="navigate('catalog')">${icon('search')} Jelajahi Barang</a>
      <a class="side-link ${currentView === 'collections' ? 'active' : ''}" onclick="navigate('collections')">${icon('grid')} Koleksi Kategori</a>
    `;

    if (u) {
      html += `
        <div class="side-label">RUANG PENJUAL (CRUD)</div>
        <a class="side-link ${currentView === 'seller-add' ? 'active' : ''}" onclick="navigate('seller-add')">${icon('plus')} Tambah Barang</a>
        <a class="side-link ${currentView === 'seller-products' ? 'active' : ''}" onclick="navigate('seller-products')">${icon('box')} Kelola Barang Saya</a>
        <a class="side-link ${currentView === 'seller-orders' ? 'active' : ''}" onclick="navigate('seller-orders')">${icon('inbox')} Pesanan Masuk</a>
        <div class="side-label">AKUN & AKTIVITAS</div>
        <a class="side-link ${currentView === 'orders' ? 'active' : ''}" onclick="navigate('orders')">${icon('receipt')} Pesanan Saya</a>
        <a class="side-link ${currentView === 'notifications' ? 'active' : ''}" onclick="navigate('notifications')">${icon('bell')} Notifikasi ${unread ? `<span class="side-count">${unread}</span>` : ''}</a>
        <a class="side-link ${currentView === 'profile' ? 'active' : ''}" onclick="navigate('profile')">${icon('settings')} Profil Saya</a>
      `;
    }

    html += `<div class="side-label">KATEGORI</div>`;
    db.categories.filter(c => c.status === 'active').forEach(c => {
      html += `<a class="side-link ${currentView === 'catalog' && viewParam === c.id ? 'active' : ''}" onclick="navigate('catalog', ${c.id})">${icon('tag')} ${c.name}</a>`;
    });
  }

  html += `<div class="side-bottom"><span class="side-dot"></span> Belanja bijak, gunakan kembali.</div>`;
  document.getElementById('sidebar').innerHTML = html;
}

function renderTopbar() {
  const u = db.currentUser ? getUser(db.currentUser) : null;
  const cartCount = db.cart.reduce((a, b) => a + b.qty, 0);
  const favCount = u ? db.favorites.filter(f => f.user_id === u.id).length : 0;

  let right = '';
  if (u) {
    if (u.role !== 'admin') {
      right += `
        <a class="top-icon-btn" title="Keranjang" onclick="navigate('cart')">${icon('bag')}${cartCount ? `<span class="badge-dot">${cartCount}</span>` : ''}</a>
        <a class="top-icon-btn" title="Favorit" onclick="navigate('favorites')">${icon('heart')}${favCount ? `<span class="badge-dot">${favCount}</span>` : ''}</a>
      `;
    } else {
      right += `<span class="pill gold">${icon('wallet', 'ic-sm')} Komisi ${db.commissionRate}%</span>`;
    }
    right += `<button class="btn-pill danger" onclick="logout()">${icon('logout', 'ic-sm')} Keluar</button>`;
  } else {
    right += `
      <button class="btn-pill" onclick="navigate('login')">Masuk</button>
      <button class="btn-pill primary" onclick="navigate('register')">Daftar</button>
    `;
  }

  document.getElementById('topbar').innerHTML = `
    <form class="top-search" onsubmit="event.preventDefault(); navigate('catalog', {q: this.q.value});">
      ${icon('search')}
      <input type="search" name="q" placeholder="Cari barang preloved di Pekanbaru...">
    </form>
    <div class="top-actions">${right}</div>
  `;
}

function logout() {
  db.currentUser = null;
  saveDB(db);
  showFlash('success', 'Berhasil keluar.');
  navigate('home');
}

function productCard(p, showCrud = false) {
  const cat = getCat(p.category_id);
  const sold = p.stock <= 0;
  return `
    <article class="product">
      <div class="product-img-wrap" onclick="navigate('product', ${p.id})">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${!sold ? `<span class="chip-new">TERSEDIA</span>` : `<span class="sold-ribbon">TERJUAL</span>`}
        ${cat ? `<span class="chip-cat">${cat.name}</span>` : ''}
      </div>
      <div class="product-body">
        <h3 onclick="navigate('product', ${p.id})">${p.name}</h3>
        <div class="price">${money(p.price)}</div>
        <div class="product-meta">${icon('mapPin', 'ic-sm')} ${p.district}, Pekanbaru</div>
        <div class="product-meta">${condLabel(p.condition)} · Stok: ${p.stock}</div>
        ${showCrud ? `
          <div class="product-actions">
            <button class="btn secondary sm" style="flex:1" onclick="openEditProduct(${p.id})">${icon('edit', 'ic-sm')} Edit</button>
            <button class="btn danger sm" style="flex:1" onclick="deleteProduct(${p.id})">${icon('trash', 'ic-sm')} Hapus</button>
          </div>
        ` : ''}
      </div>
    </article>
  `;
}

function renderContent() {
  const u = db.currentUser ? getUser(db.currentUser) : null;
  const flashHtml = flashMsg
    ? `<div id="flash-box" class="alert ${flashMsg.type}">${icon(flashMsg.type === 'success' ? 'check' : 'shield')} ${flashMsg.message}</div>`
    : '';

  if (currentView === 'home') {
    return flashHtml + `
      <section class="hero">
        <div>
          <div class="eyebrow" style="color:var(--gold-light)">PRELOVED MARKETPLACE PEKANBARU</div>
          <h1>Barang pilihan,<br><em>cerita baru.</em></h1>
          <p>Marketplace preloved dengan privasi bukti pembayaran (khusus Pembeli & Penjual), pengawasan akun anti-penipuan oleh Admin, dan komisi platform ${db.commissionRate}% otomatis.</p>
          <div class="row wrap">
            <button class="btn gold" onclick="navigate('catalog')">Jelajahi Barang ${icon('arrowRight', 'ic-sm')}</button>
            <button class="btn secondary" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.3)" onclick="navigate('${u ? 'orders' : 'login'}')">${u ? 'Lihat Pesanan Saya' : 'Masuk Akun'}</button>
          </div>
        </div>
        <div class="hero-badge">
          <small style="letter-spacing:0.16em;color:rgba(255,255,255,0.7);font-weight:700">KEAMANAN & PRIVASI</small>
          <strong>Privat & Terawasi</strong>
          <p style="font-size:13px;margin:8px 0 0;color:rgba(255,255,255,0.82)">Bukti bayar hanya dilihat Pembeli & Penjual terkait, kecuali ada laporan sengketa yang ditinjau Admin.</p>
        </div>
      </section>
      <div class="row between" style="margin-bottom:18px">
        <div>
          <div class="eyebrow">PILIHAN TERBARU</div>
          <h2>Barang Preloved Pekanbaru</h2>
        </div>
        <a style="font-size:13px;font-weight:700;color:var(--plum);cursor:pointer;display:inline-flex;align-items:center;gap:4px" onclick="navigate('catalog')">Lihat Semua ${icon('arrowRight', 'ic-sm')}</a>
      </div>
      <div class="grid">${db.products.slice(0, 8).map(p => productCard(p)).join('')}</div>
    `;
  }

  if (currentView === 'catalog') {
    let q = (typeof viewParam === 'object' && viewParam && viewParam.q) ? viewParam.q.toLowerCase() : '';
    let catFilter = typeof viewParam === 'number' ? viewParam : ((viewParam && viewParam.cat) ? Number(viewParam.cat) : 0);
    let distFilter = (viewParam && viewParam.dist) ? viewParam.dist : '';

    const list = db.products.filter(p => {
      const cat = getCat(p.category_id);
      return (
        (!q || p.name.toLowerCase().includes(q) || (cat && cat.name.toLowerCase().includes(q))) &&
        (!catFilter || p.category_id === catFilter) &&
        (!distFilter || p.district === distFilter)
      );
    });

    return flashHtml + `
      <div class="eyebrow">JELAJAHI PILIHANMU</div>
      <h1>Katalog Preloved Pekanbaru</h1>
      <form class="filters" onsubmit="event.preventDefault(); navigate('catalog', {q:this.q.value, cat:Number(this.cat.value), dist:this.dist.value});">
        <input name="q" placeholder="Cari nama barang atau kategori..." value="${q}">
        <select name="cat">
          <option value="0">Semua kategori</option>
          ${db.categories.filter(c => c.status === 'active').map(c => `<option value="${c.id}" ${catFilter === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
        </select>
        <select name="dist">
          <option value="">Semua kecamatan</option>
          ${db.districts.map(d => `<option value="${d}" ${distFilter === d ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
        <button type="submit">${icon('search', 'ic-sm')} Cari</button>
      </form>
      <div class="grid">
        ${list.length ? list.map(p => productCard(p)).join('') : `<div class="empty" style="grid-column:1/-1">Tidak ada barang yang sesuai filter.</div>`}
      </div>
    `;
  }

  if (currentView === 'collections') {
    return flashHtml + `
      <div class="eyebrow">PILIHAN FAVÉRA</div>
      <h1>Koleksi Berdasarkan Kategori</h1>
      ${db.categories.filter(c => c.status === 'active').map(c => {
        const items = db.products.filter(p => p.category_id === c.id);
        return `
          <div class="card" style="margin-bottom:22px">
            <div class="row between" style="margin-bottom:14px">
              <div>
                <h2 style="margin:0">${c.name}</h2>
                <p class="muted" style="margin:2px 0 0;font-size:13px">${c.description}</p>
              </div>
              <button class="btn secondary sm" onclick="navigate('catalog', ${c.id})">Lihat (${items.length})</button>
            </div>
            <div class="grid">${items.slice(0, 4).map(p => productCard(p)).join('')}</div>
          </div>
        `;
      }).join('')}
    `;
  }

  if (currentView === 'product') {
    const p = db.products.find(x => x.id === viewParam);
    if (!p) return `<div class="empty">Barang tidak ditemukan.</div>`;
    const seller = getUser(p.seller_id);
    const cat = getCat(p.category_id);
    const sold = p.stock <= 0;
    const isFav = u ? db.favorites.some(f => f.user_id === u.id && f.product_id === p.id) : false;
    const waLink = seller
      ? waUrl(seller.phone, `Halo ${seller.name}, saya tertarik dengan "${p.name}" (${money(p.price)}) di FAVÉRA.`)
      : '';

    return flashHtml + `
      <button class="btn secondary sm" style="margin-bottom:16px" onclick="navigate('catalog')">${icon('arrowLeft', 'ic-sm')} Kembali</button>
      <div class="card" style="display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:start">
        <div style="position:relative">
          <img src="${p.image}" style="width:100%;border-radius:16px;aspect-ratio:4/3;object-fit:cover;background:var(--pink-tint)">
          ${sold ? `<span class="sold-ribbon" style="border-radius:16px">TERJUAL</span>` : ''}
        </div>
        <div>
          <div class="eyebrow">${cat ? cat.name : ''}</div>
          <h1>${p.name}</h1>
          <div class="price" style="font-size:26px;margin-bottom:14px">${money(p.price)}</div>
          <p style="margin-bottom:18px">${p.description}</p>
          <div style="background:var(--bg);padding:14px;border-radius:12px;border:1px solid var(--border);font-size:13.5px;display:grid;gap:6px;margin-bottom:20px">
            <div><strong>Kondisi:</strong> ${condLabel(p.condition)}</div>
            <div><strong>Penjual:</strong> ${seller ? seller.name : '-'}</div>
            <div><strong>Lokasi:</strong> ${p.district}, Pekanbaru</div>
            <div><strong>Stok:</strong> ${sold ? 'Terjual' : p.stock + ' unit'}</div>
          </div>
          <div class="row wrap">
            ${sold
              ? `<button class="btn" disabled style="opacity:0.55">Terjual</button>`
              : (u && u.role !== 'admin'
                  ? `<button class="btn" onclick="addToCart(${p.id})">${icon('bag', 'ic-sm')} Tambah ke Keranjang</button>`
                  : `<button class="btn" onclick="navigate('login')">Masuk untuk Membeli</button>`)}
            ${u && u.role !== 'admin'
              ? `<button class="btn secondary" onclick="toggleFav(${p.id})">${icon('heart', 'ic-sm')} ${isFav ? 'Tersimpan' : 'Favorit'}</button>`
              : ''}
            ${waLink ? `<a class="btn whatsapp" target="_blank" href="${waLink}">${icon('chat', 'ic-sm')} WhatsApp</a>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  /* ORDERS (BUYER) */
  if (currentView === 'orders') {
    if (!u) return navigate('login'), '';
    const myOrd = db.orders.filter(o => o.buyer_id === u.id).reverse();

    return flashHtml + `
      <div class="eyebrow">RUANG PELANGGAN</div>
      <h1>Pesanan Saya</h1>
      <p class="muted" style="margin-bottom:20px">Bukti pembayaran Anda bersifat privat dan hanya dapat dilihat oleh Anda serta Penjual terkait (kecuali jika Anda melaporkan masalah/sengketa).</p>
      ${!myOrd.length ? `<div class="empty">Belum ada pesanan.</div>` : myOrd.map(o => {
        const s = getUser(o.seller_id);
        const item = o.items[0] || {};
        const pImg = item.image || (db.products.find(x => x.id === item.product_id)?.image || 'assets/img/karaoke_k12.jpg');
        const stCls = o.status === 'completed' ? 'success' : (o.status === 'cancelled' ? 'danger' : 'warning');
        const payCls = o.payment_status === 'paid' ? 'success' : (o.payment_status === 'rejected' ? 'danger' : 'warning');
        const needsUpload = (o.payment_method !== 'COD') && ['pending', 'rejected'].includes(o.payment_status) && o.status !== 'completed';
        const waLink = s ? waUrl(s.phone, `Halo ${s.name}, saya ingin konfirmasi pesanan ${o.order_number} di FAVÉRA.`) : '';

        return `
          <article class="order-card ${o.is_disputed ? 'disputed' : ''}">
            <div class="order-card-head">
              <div>
                <span class="order-meta-label">NOMOR PESANAN · ${o.created_at}</span>
                <strong>${o.order_number}</strong>
              </div>
              <div class="row wrap">
                ${o.is_disputed ? `<span class="pill danger">${icon('shield', 'ic-sm')} Dalam Tinjauan Sengketa</span>` : ''}
                <span class="pill ${payCls}">${payStatusLabel(o.payment_status)}</span>
                <span class="pill ${stCls}">${statusLabel(o.status)}</span>
              </div>
            </div>
            <div class="order-card-body">
              <img class="order-thumb" src="${pImg}" alt="">
              <div>
                <span class="order-meta-label">PRODUK & PENJUAL</span>
                <strong>${item.name || 'Barang Preloved'}</strong>
                <div class="muted" style="font-size:12.5px">Penjual: ${s ? s.name : '-'} · Lokasi: ${o.delivery_address}</div>
              </div>
              <div>
                <span class="order-meta-label">METODE BAYAR (PRIVAT)</span>
                <strong>${o.payment_method}</strong>
                <div style="margin-top:4px">
                  ${o.payment_proof
                    ? `<a class="proof-preview-inline" onclick="viewProofModal(${o.id})">${icon('eye', 'ic-sm')} Lihat Bukti Bayar</a>`
                    : (o.payment_method !== 'COD'
                        ? `<span class="muted" style="font-size:12px">Belum ada bukti</span>`
                        : `<span class="muted" style="font-size:12px">Bayar di tempat</span>`)}
                </div>
              </div>
              <div style="text-align:right">
                <span class="order-meta-label">TOTAL PEMBAYARAN</span>
                <strong class="price" style="font-size:18px">${money(o.total)}</strong>
                <div class="muted" style="font-size:11.5px">Termasuk biaya layanan ${o.commission_rate || db.commissionRate}%</div>
              </div>
            </div>
            <div class="order-card-foot">
              <div class="row wrap">
                ${waLink ? `<a class="btn whatsapp sm" target="_blank" href="${waLink}">${icon('chat', 'ic-sm')} Chat Penjual</a>` : ''}
                ${needsUpload ? `<button class="btn gold sm" onclick="openUploadProofModal(${o.id})">${icon('upload', 'ic-sm')} Upload Bukti Bayar</button>` : ''}
                ${!o.is_disputed && o.status !== 'completed' ? `<button class="btn danger sm" onclick="reportDispute(${o.id})">${icon('shield', 'ic-sm')} Laporkan Masalah</button>` : ''}
              </div>
              <div>
                ${o.status === 'awaiting_receipt' ? `<button class="btn sm" onclick="confirmReceipt(${o.id})">${icon('check', 'ic-sm')} Konfirmasi Barang Diterima</button>` : ''}
              </div>
            </div>
          </article>
        `;
      }).join('')}
    `;
  }

  /* SELLER ORDERS */
  if (currentView === 'seller-orders') {
    if (!u) return navigate('login'), '';
    const inc = db.orders.filter(o => o.seller_id === u.id).reverse();

    return flashHtml + `
      <div class="eyebrow">RUANG PENJUAL</div>
      <h1>Pesanan Masuk & Verifikasi Bukti</h1>
      <p class="muted" style="margin-bottom:20px">Anda berwenang penuh untuk memeriksa dan menyetujui atau menolak bukti pembayaran pembeli.</p>
      ${!inc.length ? `<div class="empty">Belum ada pesanan masuk.</div>` : inc.map(o => {
        const b = getUser(o.buyer_id);
        const item = o.items[0] || {};
        const comm = o.commission_amount ?? Math.round(o.total * (db.commissionRate / 100));
        const net = o.seller_net ?? (o.total - comm);

        return `
          <article class="order-card ${o.is_disputed ? 'disputed' : ''}">
            <div class="order-card-head">
              <div>
                <span class="order-meta-label">NOMOR PESANAN · ${o.created_at}</span>
                <strong>${o.order_number}</strong>
              </div>
              <div class="row wrap">
                ${o.is_disputed ? `<span class="pill danger">${icon('shield', 'ic-sm')} Sengketa</span>` : ''}
                <span class="pill gold">Komisi ${o.commission_rate || db.commissionRate}%: ${money(comm)}</span>
                <span class="pill ${o.status === 'completed' ? 'success' : 'warning'}">${statusLabel(o.status)}</span>
              </div>
            </div>
            <div class="order-card-body">
              <img class="order-thumb" src="${item.image || 'assets/img/karaoke_k12.jpg'}">
              <div>
                <span class="order-meta-label">PEMBELI</span>
                <strong>${b ? b.name : '-'}</strong>
                <div class="muted" style="font-size:12.5px">${item.name || '-'} · ${o.delivery_address}</div>
              </div>
              <div>
                <span class="order-meta-label">BUKTI PEMBAYARAN (${o.payment_method})</span>
                ${o.payment_proof
                  ? `<a class="proof-preview-inline" onclick="viewProofModal(${o.id})">${icon('eye', 'ic-sm')} Periksa Bukti</a>`
                  : `<span class="muted" style="font-size:12px">${o.payment_method === 'COD' ? 'Bayar saat meetup' : 'Menunggu pembeli upload'}</span>`}
              </div>
              <div style="text-align:right">
                <span class="order-meta-label">PENDAPATAN BERSIH</span>
                <strong class="price" style="font-size:18px;color:var(--success)">${money(net)}</strong>
                <div class="muted" style="font-size:11.5px">Dari total ${money(o.total)}</div>
              </div>
            </div>
            <div class="order-card-foot">
              <span class="pill ${o.payment_status === 'paid' ? 'success' : (o.payment_status === 'rejected' ? 'danger' : 'warning')}">${payStatusLabel(o.payment_status)}</span>
              <div class="row wrap">
                ${o.payment_status === 'waiting_verification' ? `
                  <button class="btn success sm" onclick="verifyPayment(${o.id}, true)">${icon('check', 'ic-sm')} Setujui Bukti</button>
                  <button class="btn danger sm" onclick="verifyPayment(${o.id}, false)">${icon('x', 'ic-sm')} Tolak</button>
                ` : ''}
                ${o.status === 'pending' && o.payment_method === 'COD' ? `<button class="btn sm" onclick="sellerOrderAction(${o.id}, 'awaiting_receipt')">Siap Diserahkan</button>` : ''}
                ${!o.is_disputed && o.status !== 'completed' ? `<button class="btn danger sm" onclick="reportDispute(${o.id})">${icon('shield', 'ic-sm')} Laporkan Masalah</button>` : ''}
              </div>
            </div>
          </article>
        `;
      }).join('')}
    `;
  }

  /* ADMIN DASHBOARD */
  if (currentView === 'admin-dash') {
    if (!u || u.role !== 'admin') return navigate('login'), '';
    const completed = db.orders.filter(o => o.status === 'completed');
    const gmv = completed.reduce((a, b) => a + b.total, 0);
    const totalCommission = completed.reduce((a, b) => a + (b.commission_amount ?? Math.round(b.total * (db.commissionRate / 100))), 0);
    const disputedCount = db.orders.filter(o => o.is_disputed).length;
    const maxCat = Math.max(1, ...db.categories.map(c => db.products.filter(p => p.category_id === c.id).length));

    return flashHtml + `
      <div class="row between wrap" style="margin-bottom:8px">
        <div>
          <div class="eyebrow">PUSAT KENDALI ADMINISTRATOR</div>
          <h1>Dasbor & Komisi Platform</h1>
        </div>
        <button class="btn gold sm" onclick="openCommissionModal()">${icon('settings', 'ic-sm')} Atur Komisi (${db.commissionRate}%)</button>
      </div>
      <div class="stats-grid">
        <div class="stat-card gold-highlight">
          <div class="stat-icon">${icon('wallet', 'ic-lg')}</div>
          <div>
            <strong>${money(totalCommission)}</strong>
            <span>Pendapatan Komisi Admin (${db.commissionRate}%)</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">${icon('chart', 'ic-lg')}</div>
          <div>
            <strong>${money(gmv)}</strong>
            <span>Total Transaksi Selesai (GMV)</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">${icon('shield', 'ic-lg')}</div>
          <div>
            <strong>${disputedCount}</strong>
            <span>Laporan Sengketa Aktif</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">${icon('users', 'ic-lg')}</div>
          <div>
            <strong>${db.users.length}</strong>
            <span>Total Pengguna Terdaftar</span>
          </div>
        </div>
      </div>

      <div class="admin-grid-2">
        <div class="card">
          <h2>Distribusi Produk per Kategori</h2>
          <div class="bar-chart">
            ${db.categories.map(c => {
              const cnt = db.products.filter(p => p.category_id === c.id).length;
              const pct = Math.round((cnt / maxCat) * 100);
              return `
                <div class="bar-row">
                  <span>${c.name}</span>
                  <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
                  <strong>${cnt} produk</strong>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <div class="card">
          <h2>Ringkasan Keuangan Platform</h2>
          <div class="bar-chart">
            <div class="bar-row">
              <span>Total GMV</span>
              <div class="bar-track"><div class="bar-fill" style="width:100%"></div></div>
              <strong>${money(gmv)}</strong>
            </div>
            <div class="bar-row">
              <span>Komisi (${db.commissionRate}%)</span>
              <div class="bar-track"><div class="bar-fill gold" style="width:${Math.max(12, db.commissionRate * 3)}%"></div></div>
              <strong>${money(totalCommission)}</strong>
            </div>
            <div class="bar-row">
              <span>Hak Penjual</span>
              <div class="bar-track"><div class="bar-fill" style="width:${100 - db.commissionRate}%"></div></div>
              <strong>${money(gmv - totalCommission)}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="row between" style="margin-bottom:14px">
          <h2 style="margin:0">Rincian Komisi per Transaksi</h2>
          <button class="btn secondary sm" onclick="navigate('admin-orders')">Pantau Semua Transaksi ${icon('arrowRight', 'ic-sm')}</button>
        </div>
        <div class="table-wrap" style="box-shadow:none">
          <table>
            <tr>
              <th>Nomor</th>
              <th>Total Transaksi</th>
              <th>Komisi Admin</th>
              <th>Hak Penjual</th>
              <th>Status Bayar</th>
              <th>Status</th>
            </tr>
            ${db.orders.slice().reverse().map(o => {
              const comm = o.commission_amount ?? Math.round(o.total * (db.commissionRate / 100));
              const net = o.seller_net ?? (o.total - comm);
              return `
                <tr>
                  <td><strong>${o.order_number}</strong></td>
                  <td>${money(o.total)}</td>
                  <td><span class="pill gold">${money(comm)} (${o.commission_rate || db.commissionRate}%)</span></td>
                  <td>${money(net)}</td>
                  <td>
                    <span class="pill ${o.payment_status === 'paid' ? 'success' : (o.payment_status === 'rejected' ? 'danger' : 'warning')}">${payStatusLabel(o.payment_status)}</span>
                    ${o.is_disputed ? `<br><a style="color:var(--danger);font-size:12px;font-weight:700;cursor:pointer" onclick="viewProofModal(${o.id})">Tinjau Sengketa</a>` : ''}
                  </td>
                  <td><span class="pill ${o.status === 'completed' ? 'success' : 'warning'}">${statusLabel(o.status)}</span></td>
                </tr>
              `;
            }).join('')}
          </table>
        </div>
      </div>
    `;
  }

  /* ADMIN ORDERS */
  if (currentView === 'admin-orders') {
    if (!u || u.role !== 'admin') return navigate('login'), '';
    return flashHtml + `
      <div class="eyebrow">ADMINISTRATOR</div>
      <h1>Data Transaksi Platform</h1>
      <p class="muted" style="margin-bottom:18px">Bukti pembayaran bersifat privat antara Pembeli & Penjual. Admin hanya dapat meninjau bukti jika terdapat laporan sengketa.</p>
      <div class="table-wrap">
        <table>
          <tr>
            <th>Nomor</th>
            <th>Pembeli</th>
            <th>Penjual</th>
            <th>Total</th>
            <th>Komisi Admin</th>
            <th>Status Pembayaran</th>
            <th>Status Pesanan</th>
          </tr>
          ${db.orders.slice().reverse().map(o => {
            const comm = o.commission_amount ?? Math.round(o.total * (db.commissionRate / 100));
            return `
              <tr>
                <td><strong>${o.order_number}</strong><br><small class="muted">${o.created_at}</small></td>
                <td>${getUser(o.buyer_id)?.name || '-'}</td>
                <td>${getUser(o.seller_id)?.name || '-'}</td>
                <td>${money(o.total)}</td>
                <td><strong style="color:#8c6a12">${money(comm)}</strong></td>
                <td>
                  <span class="pill ${o.payment_status === 'paid' ? 'success' : (o.payment_status === 'rejected' ? 'danger' : 'warning')}">${payStatusLabel(o.payment_status)}</span>
                  ${o.is_disputed
                    ? `<br><a style="color:var(--danger);font-size:12px;font-weight:700;cursor:pointer" onclick="viewProofModal(${o.id})">Tinjau Bukti Sengketa</a>`
                    : `<br><small class="muted">Privat (${o.payment_method})</small>`}
                </td>
                <td><span class="pill ${o.status === 'completed' ? 'success' : 'warning'}">${statusLabel(o.status)}</span></td>
              </tr>
            `;
          }).join('')}
        </table>
      </div>
    `;
  }

  /* ADMIN USERS (ANTI-FRAUD) */
  if (currentView === 'admin-users') {
    if (!u || u.role !== 'admin') return navigate('login'), '';
    return flashHtml + `
      <div class="eyebrow">ADMINISTRATOR</div>
      <h1>Kelola & Awasi Pengguna</h1>
      <p class="muted" style="margin-bottom:18px">Pantau identitas pelanggan, nomor WhatsApp, riwayat transaksi, dan blokir akun yang terindikasi penipuan.</p>
      <div class="table-wrap">
        <table>
          <tr>
            <th>Nama & Kontak</th>
            <th>Email</th>
            <th>Peran</th>
            <th>Total Pesanan</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
          ${db.users.map(x => {
            const totalOrders = db.orders.filter(o => o.buyer_id === x.id || o.seller_id === x.id).length;
            return `
              <tr>
                <td><strong>${x.name}</strong><br><small class="muted">${x.phone || '-'}</small></td>
                <td>${x.email}</td>
                <td><span class="pill">${x.role}</span></td>
                <td>${totalOrders} transaksi</td>
                <td><span class="pill ${x.status === 'active' ? 'success' : 'danger'}">${x.status === 'active' ? 'Aktif' : 'Diblokir'}</span></td>
                <td>
                  ${x.role !== 'admin' ? `
                    <button class="btn ${x.status === 'active' ? 'danger' : 'success'} sm" onclick="toggleUserStatus(${x.id})">
                      ${x.status === 'active' ? 'Blokir Akun' : 'Aktifkan'}
                    </button>
                  ` : '<span class="muted">-</span>'}
                </td>
              </tr>
            `;
          }).join('')}
        </table>
      </div>
    `;
  }

  if (currentView === 'login') {
    return flashHtml + `
      <div class="auth-split">
        <div class="auth-aside">
          <div>
            <div class="eyebrow" style="color:var(--gold-light)">SELAMAT DATANG</div>
            <h1>Masuk ke<br><em>FAVÉRA.</em></h1>
            <p style="font-size:14px;opacity:0.86">Kelola bukti pembayaran privat, CRUD barang, dan pantau keamanan akun serta komisi admin.</p>
          </div>
          <div style="font-size:12.5px;background:rgba(255,255,255,0.1);padding:14px;border-radius:12px;border:1px solid rgba(255,255,255,0.16)">
            <strong>Akun Demo Siap Pakai:</strong><br>
- Pembeli (Ikram): <code>ikram@favera.id</code> / <code>password123</code><br>
- Penjual (Tifaa): <code>tifaa@favera.id</code> / <code>password123</code><br>
- Admin (Komisi & Awasi): <code>admin@favera.id</code> / <code>password123</code>
          </div>
        </div>
        <div class="auth-panel">
          <h2>Masuk Akun</h2>
          <form onsubmit="handleLogin(event)">
            <div class="form-group">
              <label>Email</label>
              <input type="email" name="email" required value="ikram@favera.id">
            </div>
            <div class="form-group">
              <label>Kata Sandi</label>
              <input type="password" name="password" required value="password123">
            </div>
            <button type="submit" style="width:100%">Masuk ${icon('arrowRight', 'ic-sm')}</button>
          </form>
        </div>
      </div>
    `;
  }

  if (currentView === 'register') {
    return flashHtml + `
      <div class="auth-split">
        <div class="auth-aside">
          <h1>Daftar<br><em>FAVÉRA.</em></h1>
        </div>
        <div class="auth-panel">
          <h2>Buat Akun</h2>
          <form onsubmit="handleRegister(event)">
            <div class="form-group"><label>Nama</label><input name="name" required></div>
            <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
            <div class="form-group"><label>WhatsApp</label><input name="phone" required></div>
            <div class="form-group"><label>Sandi</label><input type="password" name="password" minlength="8" required></div>
            <button type="submit" style="width:100%">Daftar</button>
          </form>
        </div>
      </div>
    `;
  }

  if (currentView === 'seller-add') {
    if (!u) return navigate('login'), '';
    return flashHtml + `
      <h1>Tambah Barang Preloved</h1>
      <div class="card" style="max-width:680px">
        <form onsubmit="handleAddProduct(event)">
          <div class="form-group">
            <label>Nama Barang</label>
            <input name="name" required>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>Kategori</label>
              <select name="cat">${db.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select>
            </div>
            <div class="form-group">
              <label>Kondisi</label>
              <select name="condition">
                <option value="like_new">Seperti Baru</option>
                <option value="good">Baik</option>
              </select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group"><label>Harga (Rp)</label><input type="number" name="price" required></div>
            <div class="form-group"><label>Stok</label><input type="number" name="stock" value="1" required></div>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>Kecamatan</label>
              <select name="district">${db.districts.map(d => `<option>${d}</option>`).join('')}</select>
            </div>
            <div class="form-group"><label>Lokasi</label><input name="loc"></div>
          </div>
          <div class="form-group"><label>Foto Produk</label><input type="file" name="imageFile" accept="image/*"></div>
          <div class="form-group"><label>Deskripsi</label><textarea name="desc" required></textarea></div>
          <button type="submit">Simpan Barang</button>
        </form>
      </div>
    `;
  }

  if (currentView === 'seller-products') {
    if (!u) return navigate('login'), '';
    const mine = db.products.filter(p => p.seller_id === u.id);
    return flashHtml + `
      <div class="row between" style="margin-bottom:18px">
        <h1>Kelola Barang Saya</h1>
        <button class="btn" onclick="navigate('seller-add')">${icon('plus', 'ic-sm')} Tambah</button>
      </div>
      <div class="grid">${mine.map(p => productCard(p, true)).join('')}</div>
    `;
  }

  if (currentView === 'admin-products') {
    return flashHtml + `
      <div class="row between" style="margin-bottom:18px">
        <h1>CRUD Data Barang</h1>
        <button class="btn" onclick="openProductModal(null)">${icon('plus', 'ic-sm')} Tambah Barang</button>
      </div>
      <div class="table-wrap">
        <table>
          <tr>
            <th>Foto</th>
            <th>Nama</th>
            <th>Kategori</th>
            <th>Harga</th>
            <th>Stok</th>
            <th>Aksi</th>
          </tr>
          ${db.products.map(p => `
            <tr>
              <td><img class="table-thumb" src="${p.image}"></td>
              <td><strong>${p.name}</strong></td>
              <td>${getCat(p.category_id)?.name || '-'}</td>
              <td>${money(p.price)}</td>
              <td>${p.stock}</td>
              <td>
                <div class="row" style="gap:6px">
                  <button class="btn secondary sm" onclick="openEditProduct(${p.id})">${icon('edit', 'ic-sm')}</button>
                  <button class="btn danger sm" onclick="deleteProduct(${p.id})">${icon('trash', 'ic-sm')}</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </table>
      </div>
    `;
  }

  if (currentView === 'admin-cats') {
    return flashHtml + `
      <h1>CRUD Kategori</h1>
      <div class="card" style="margin-bottom:18px">
        <form onsubmit="handleAddCategory(event)" class="row wrap">
          <input name="name" placeholder="Nama kategori" required style="flex:1;padding:10px;border:1px solid var(--border);border-radius:10px">
          <input name="desc" placeholder="Deskripsi" required style="flex:1.5;padding:10px;border:1px solid var(--border);border-radius:10px">
          <button type="submit">Tambah</button>
        </form>
      </div>
      <div class="table-wrap">
        <table>
          <tr><th>Nama</th><th>Deskripsi</th><th>Aksi</th></tr>
          ${db.categories.map(c => `
            <tr>
              <td><strong>${c.name}</strong></td>
              <td>${c.description}</td>
              <td><button class="btn danger sm" onclick="deleteCategory(${c.id})">Hapus</button></td>
            </tr>
          `).join('')}
        </table>
      </div>
    `;
  }

  if (currentView === 'cart') {
    if (!u) return navigate('login'), '';
    if (!db.cart.length) {
      return flashHtml + `
        <h1>Keranjang Belanja</h1>
        <div class="empty">
          <h2>Keranjang kosong</h2>
          <button class="btn" onclick="navigate('catalog')">Jelajahi Barang</button>
        </div>
      `;
    }

    let total = 0;
    const rows = db.cart.map(c => {
      const p = db.products.find(x => x.id === c.product_id);
      if (!p) return '';
      const sub = p.price * c.qty;
      total += sub;
      return `
        <div class="cart-item">
          <img src="${p.image}">
          <div>
            <h3>${p.name}</h3>
            <strong class="price">${money(p.price)}</strong>
          </div>
          <div style="text-align:right">
            <div>Qty: ${c.qty}</div>
            <button class="btn danger sm" onclick="removeFromCart(${p.id})">Hapus</button>
          </div>
        </div>
      `;
    }).join('');

    return flashHtml + `
      <h1>Keranjang Belanja</h1>
      <div class="cart-layout">
        <div>${rows}</div>
        <div class="card">
          <h2>Ringkasan</h2>
          <div class="row between" style="margin:12px 0">
            <span>Total</span>
            <strong class="price">${money(total)}</strong>
          </div>
          <p class="muted" style="font-size:12px">Platform mengenakan komisi ${db.commissionRate}% dari penjual per transaksi selesai.</p>
          <form onsubmit="handleCheckout(event)">
            <div class="form-group">
              <label>Lokasi Meetup</label>
              <input name="address" required placeholder="Area Mal SKA">
            </div>
            <div class="form-group">
              <label>Metode Pembayaran</label>
              <select name="method">
                <option>QRIS</option>
                <option>Transfer Bank</option>
                <option>COD</option>
              </select>
            </div>
            <button type="submit" style="width:100%">Checkout Sekarang</button>
          </form>
        </div>
      </div>
    `;
  }

  if (currentView === 'favorites') {
    const ids = u ? db.favorites.filter(f => f.user_id === u.id).map(f => f.product_id) : [];
    const items = db.products.filter(p => ids.includes(p.id));
    return flashHtml + `
      <h1>Favorit Saya</h1>
      <div class="grid">
        ${items.length ? items.map(p => productCard(p)).join('') : `<div class="empty" style="grid-column:1/-1">Belum ada favorit.</div>`}
      </div>
    `;
  }

  if (currentView === 'notifications') {
    const list = u ? db.notifications.filter(n => n.user_id === u.id).reverse() : [];
    return flashHtml + `
      <div class="row between" style="margin-bottom:16px">
        <h1>Notifikasi</h1>
        <button class="btn secondary sm" onclick="markAllRead()">Tandai Dibaca</button>
      </div>
      ${list.length ? list.map(n => `
        <div class="card" style="margin-bottom:12px;opacity:${n.is_read ? 0.65 : 1}">
          <strong>${n.title}</strong>
          <p style="margin:4px 0">${n.message}</p>
          <small class="muted">${n.created_at}</small>
        </div>
      `).join('') : `<div class="empty">Belum ada notifikasi.</div>`}
    `;
  }

  if (currentView === 'profile') {
    return flashHtml + `
      <h1>Profil Saya</h1>
      <div class="card" style="max-width:540px">
        <form onsubmit="handleProfile(event)">
          <div class="form-group"><label>Nama</label><input name="name" value="${u.name}" required></div>
          <div class="form-group"><label>Email</label><input value="${u.email}" disabled></div>
          <div class="form-group"><label>WhatsApp</label><input name="phone" value="${u.phone || ''}"></div>
          <button type="submit">Simpan</button>
        </form>
      </div>
    `;
  }

  return `<div class="empty">Halaman tidak ditemukan.</div>`;
}

/* MODALS & ACTIONS */
function closeModal() {
  document.getElementById('modal-root').innerHTML = '';
}

function openUploadProofModal(oid) {
  const o = db.orders.find(x => x.id === oid);
  if (!o) return;
  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal-box">
        <div class="row between" style="margin-bottom:14px">
          <h2 style="margin:0">Upload Bukti Pembayaran</h2>
          <button class="btn secondary sm" onclick="closeModal()">Tutup</button>
        </div>
        <p class="muted" style="font-size:13px">Pesanan <strong>${o.order_number}</strong> · Metode <strong>${o.payment_method}</strong> · Total <strong>${money(o.total)}</strong></p>
        <form onsubmit="handleUploadProof(event, ${oid})">
          <div class="form-group">
            <label>Pilih Foto / Screenshot Bukti Transfer atau QRIS</label>
            <input type="file" name="proofFile" accept="image/*" required>
          </div>
          <div class="row" style="justify-content:flex-end">
            <button type="button" class="btn secondary" onclick="closeModal()">Batal</button>
            <button type="submit" class="btn gold">${icon('upload', 'ic-sm')} Kirim Bukti</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

async function handleUploadProof(e, oid) {
  e.preventDefault();
  const data = await readFileBase64(e.target.proofFile.files[0]);
  const o = db.orders.find(x => x.id === oid);
  if (o && data) {
    o.payment_proof = data;
    o.payment_status = 'waiting_verification';
    o.status = 'payment_review';
    db.notifications.push({
      id: Date.now(),
      user_id: o.seller_id,
      title: 'Bukti Pembayaran Diunggah',
      message: `Pembeli mengunggah bukti bayar untuk ${o.order_number}. Silakan verifikasi.`,
      is_read: 0,
      created_at: new Date().toISOString().slice(0, 16).replace('T', ' ')
    });
    saveDB(db);
    closeModal();
    showFlash('success', 'Bukti pembayaran berhasil diunggah! Hanya Anda & Penjual yang dapat melihatnya.');
  }
}

function viewProofModal(oid) {
  const o = db.orders.find(x => x.id === oid);
  const u = db.currentUser ? getUser(db.currentUser) : null;
  if (!o || !u) return;

  const isBuyerOrSeller = (u.id === o.buyer_id || u.id === o.seller_id);
  const isAdminOnDispute = (u.role === 'admin' && o.is_disputed);

  if (!isBuyerOrSeller && !isAdminOnDispute) {
    return showFlash('error', 'Akses ditolak: Bukti pembayaran bersifat privat untuk Pembeli dan Penjual terkait.');
  }
  if (!o.payment_proof) {
    return showFlash('error', 'Bukti pembayaran belum tersedia / belum diunggah.');
  }

  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal-box" style="text-align:center">
        <div class="row between" style="margin-bottom:14px">
          <h2 style="margin:0">Bukti Bayar · ${o.order_number}</h2>
          <button class="btn secondary sm" onclick="closeModal()">Tutup</button>
        </div>
        <img src="${o.payment_proof}" style="max-height:420px;margin:0 auto 16px;border-radius:12px;border:1px solid var(--border)">
        <p class="muted" style="font-size:13px">${o.payment_method} · Total ${money(o.total)} · Status: <strong>${payStatusLabel(o.payment_status)}</strong></p>
      </div>
    </div>
  `;
}

function reportDispute(oid) {
  if (!confirm('Laporkan masalah / sengketa pada pesanan ini? Admin akan diberi akses sementara untuk meninjau bukti transaksi.')) return;
  const o = db.orders.find(x => x.id === oid);
  if (!o) return;
  o.is_disputed = true;
  db.notifications.push({
    id: Date.now(),
    user_id: 1,
    title: 'Laporan Sengketa Baru',
    message: `Pesanan ${o.order_number} dilaporkan bermasalah. Silakan tinjau bukti transaksi di menu Transaksi.`,
    is_read: 0,
    created_at: new Date().toISOString().slice(0, 16).replace('T', ' ')
  });
  saveDB(db);
  showFlash('error', 'Masalah berhasil dilaporkan ke Admin.');
}

function verifyPayment(oid, approve) {
  const o = db.orders.find(x => x.id === oid);
  if (!o) return;
  if (approve) {
    o.payment_status = 'paid';
    o.status = 'awaiting_receipt';
    db.notifications.push({
      id: Date.now(),
      user_id: o.buyer_id,
      title: 'Pembayaran Disetujui',
      message: `Bukti bayar ${o.order_number} telah diverifikasi! Barang siap diserahkan.`,
      is_read: 0,
      created_at: new Date().toISOString().slice(0, 16).replace('T', ' ')
    });
    showFlash('success', 'Pembayaran disetujui! Status pesanan diperbarui.');
  } else {
    o.payment_status = 'rejected';
    o.status = 'pending';
    db.notifications.push({
      id: Date.now(),
      user_id: o.buyer_id,
      title: 'Bukti Pembayaran Ditolak',
      message: `Bukti bayar ${o.order_number} ditolak. Mohon unggah ulang bukti yang jelas.`,
      is_read: 0,
      created_at: new Date().toISOString().slice(0, 16).replace('T', ' ')
    });
    showFlash('error', 'Bukti pembayaran ditolak.');
  }
  saveDB(db);
  render();
}

function toggleUserStatus(uid) {
  const target = db.users.find(x => x.id === uid);
  if (!target || target.role === 'admin') return;
  target.status = target.status === 'active' ? 'suspended' : 'active';
  saveDB(db);
  showFlash(
    target.status === 'active' ? 'success' : 'error',
    `Akun ${target.name} berhasil ${target.status === 'active' ? 'diaktifkan kembali' : 'diblokir'}.`
  );
}

function openCommissionModal() {
  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal-box" style="max-width:420px">
        <h2>Pengaturan Komisi Platform</h2>
        <p class="muted" style="font-size:13px">Persentase komisi yang dipotong otomatis dari setiap transaksi selesai.</p>
        <form onsubmit="handleSaveCommission(event)">
          <div class="form-group">
            <label>Persentase Komisi (%)</label>
            <input type="number" name="rate" min="0" max="50" value="${db.commissionRate}" required>
          </div>
          <div class="row" style="justify-content:flex-end">
            <button type="button" class="btn secondary" onclick="closeModal()">Batal</button>
            <button type="submit" class="btn gold">Simpan Komisi</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

function handleSaveCommission(e) {
  e.preventDefault();
  db.commissionRate = Number(e.target.rate.value);
  saveDB(db);
  closeModal();
  showFlash('success', `Komisi platform diperbarui menjadi ${db.commissionRate}%.`);
}

function openEditProduct(id) {
  const p = db.products.find(x => x.id === id);
  if (p) openProductModal(p);
}

function openProductModal(p) {
  const isEdit = !!p;
  document.getElementById('modal-root').innerHTML = `
    <div class="modal-backdrop" onclick="if(event.target===this) closeModal()">
      <div class="modal-box">
        <div class="row between" style="margin-bottom:16px">
          <h2 style="margin:0">${isEdit ? 'Edit Barang' : 'Tambah Barang'}</h2>
          <button class="btn secondary sm" onclick="closeModal()">Tutup</button>
        </div>
        <form onsubmit="handleModalProductSave(event, ${isEdit ? p.id : 'null'})">
          <div class="form-group">
            <label>Nama Barang</label>
            <input name="name" value="${isEdit ? p.name : ''}" required>
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label>Kategori</label>
              <select name="cat">${db.categories.map(c => `<option value="${c.id}" ${isEdit && p.category_id === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select>
            </div>
            <div class="form-group">
              <label>Kondisi</label>
              <select name="condition">
                <option value="like_new">Seperti Baru</option>
                <option value="good">Baik</option>
              </select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="form-group"><label>Harga</label><input type="number" name="price" value="${isEdit ? p.price : ''}" required></div>
            <div class="form-group"><label>Stok</label><input type="number" name="stock" value="${isEdit ? p.stock : 1}" required></div>
          </div>
          <div class="form-group">
            <label>Kecamatan</label>
            <select name="district">${db.districts.map(d => `<option ${isEdit && p.district === d ? 'selected' : ''}>${d}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <label>Foto Baru (Opsional)</label>
            <input type="file" name="imageFile" accept="image/*">
          </div>
          <div class="form-group">
            <label>Deskripsi</label>
            <textarea name="desc" required>${isEdit ? p.description : ''}</textarea>
          </div>
          <button type="submit">Simpan</button>
        </form>
      </div>
    </div>
  `;
}

function readFileBase64(file) {
  return new Promise(resolve => {
    if (!file) return resolve(null);
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.readAsDataURL(file);
  });
}

async function handleModalProductSave(e, id) {
  e.preventDefault();
  const f = e.target;
  const img = await readFileBase64(f.imageFile.files[0]);
  if (id) {
    const p = db.products.find(x => x.id === id);
    if (p) {
      p.name = f.name.value;
      p.category_id = Number(f.cat.value);
      p.condition = f.condition.value;
      p.price = Number(f.price.value);
      p.stock = Number(f.stock.value);
      p.district = f.district.value;
      p.description = f.desc.value;
      if (img) p.image = img;
    }
  } else {
    db.products.unshift({
      id: Date.now(),
      seller_id: db.currentUser || 2,
      category_id: Number(f.cat.value),
      name: f.name.value,
      condition: f.condition.value,
      price: Number(f.price.value),
      stock: Number(f.stock.value),
      district: f.district.value,
      description: f.desc.value,
      status: 'active',
      created_at: new Date().toISOString().slice(0, 10),
      image: img || 'assets/img/karaoke_k12.jpg'
    });
  }
  saveDB(db);
  closeModal();
  showFlash('success', 'Data barang tersimpan.');
}

async function handleAddProduct(e) {
  e.preventDefault();
  const f = e.target;
  const img = await readFileBase64(f.imageFile.files[0]);
  db.products.unshift({
    id: Date.now(),
    seller_id: db.currentUser,
    category_id: Number(f.cat.value),
    name: f.name.value,
    condition: f.condition.value,
    price: Number(f.price.value),
    stock: Number(f.stock.value),
    district: f.district.value,
    location_detail: f.loc.value,
    description: f.desc.value,
    status: 'active',
    created_at: new Date().toISOString().slice(0, 10),
    image: img || 'assets/img/karaoke_k12.jpg'
  });
  saveDB(db);
  showFlash('success', 'Barang ditambahkan.');
  navigate('seller-products');
}

function deleteProduct(id) {
  if (!confirm('Hapus barang ini?')) return;
  db.products = db.products.filter(x => x.id !== id);
  saveDB(db);
  showFlash('success', 'Barang dihapus.');
}

function handleAddCategory(e) {
  e.preventDefault();
  db.categories.push({
    id: Date.now(),
    name: e.target.name.value,
    description: e.target.desc.value,
    status: 'active'
  });
  saveDB(db);
  showFlash('success', 'Kategori ditambahkan.');
}

function deleteCategory(id) {
  db.categories = db.categories.filter(c => c.id !== id);
  saveDB(db);
  showFlash('success', 'Kategori dihapus.');
}

function handleLogin(e) {
  e.preventDefault();
  const u = db.users.find(x => x.email.toLowerCase() === e.target.email.value.trim().toLowerCase() && x.password === e.target.password.value);
  if (!u) return showFlash('error', 'Email atau kata sandi salah.');
  if (u.status === 'suspended') return showFlash('error', 'Akun ini telah diblokir oleh Administrator karena indikasi pelanggaran.');
  db.currentUser = u.id;
  saveDB(db);
  showFlash('success', 'Selamat datang, ' + u.name);
  navigate(u.role === 'admin' ? 'admin-dash' : 'home');
}

function handleRegister(e) {
  e.preventDefault();
  db.users.push({
    id: Date.now(),
    name: e.target.name.value,
    email: e.target.email.value,
    phone: e.target.phone.value,
    password: e.target.password.value,
    role: 'customer',
    status: 'active'
  });
  saveDB(db);
  showFlash('success', 'Akun dibuat!');
  navigate('login');
}

function addToCart(pid) {
  const ex = db.cart.find(c => c.product_id === pid);
  if (ex) ex.qty++;
  else db.cart.push({ product_id: pid, qty: 1 });
  saveDB(db);
  showFlash('success', 'Masuk keranjang.');
}

function removeFromCart(pid) {
  db.cart = db.cart.filter(c => c.product_id !== pid);
  saveDB(db);
  render();
}

function toggleFav(pid) {
  const i = db.favorites.findIndex(f => f.user_id === db.currentUser && f.product_id === pid);
  if (i >= 0) db.favorites.splice(i, 1);
  else db.favorites.push({ user_id: db.currentUser, product_id: pid });
  saveDB(db);
  render();
}

function handleCheckout(e) {
  e.preventDefault();
  const method = e.target.method.value;
  db.cart.forEach(c => {
    const p = db.products.find(x => x.id === c.product_id);
    if (p) {
      const total = p.price * c.qty;
      const comm = Math.round(total * (db.commissionRate / 100));
      db.orders.push({
        id: Date.now() + Math.floor(Math.random() * 100),
        order_number: 'FVR-' + new Date().toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000),
        buyer_id: db.currentUser,
        seller_id: p.seller_id,
        items: [{ product_id: p.id, name: p.name, price: p.price, qty: c.qty, image: p.image }],
        total,
        commission_rate: db.commissionRate,
        commission_amount: comm,
        seller_net: total - comm,
        payment_method: method,
        payment_status: method === 'COD' ? 'pending_collection' : 'pending',
        payment_proof: null,
        is_disputed: false,
        status: 'pending',
        delivery_address: e.target.address.value.trim(),
        created_at: new Date().toISOString().slice(0, 10)
      });
      p.stock = Math.max(0, p.stock - c.qty);
    }
  });
  db.cart = [];
  saveDB(db);
  showFlash('success', 'Pesanan dibuat! Silakan unggah bukti bayar di menu Pesanan Saya.');
  navigate('orders');
}

function sellerOrderAction(oid, status) {
  const o = db.orders.find(x => x.id === oid);
  if (o) {
    o.status = status;
    saveDB(db);
    showFlash('success', 'Status diperbarui.');
  }
}

function confirmReceipt(oid) {
  const o = db.orders.find(x => x.id === oid);
  if (o) {
    o.status = 'completed';
    o.payment_status = 'paid';
    const comm = o.commission_amount ?? Math.round(o.total * (db.commissionRate / 100));
    db.notifications.push({
      id: Date.now(),
      user_id: 1,
      title: 'Komisi Platform Masuk',
      message: `Komisi ${money(comm)} tercatat dari pesanan ${o.order_number}.`,
      is_read: 0,
      created_at: new Date().toISOString().slice(0, 16).replace('T', ' ')
    });
    saveDB(db);
    showFlash('success', 'Pesanan selesai! Komisi admin tercatat otomatis.');
  }
}

function markAllRead() {
  db.notifications.filter(n => n.user_id === db.currentUser).forEach(n => n.is_read = 1);
  saveDB(db);
  render();
}

function handleProfile(e) {
  e.preventDefault();
  const u = getUser(db.currentUser);
  if (u) {
    u.name = e.target.name.value;
    u.phone = e.target.phone.value;
    saveDB(db);
    showFlash('success', 'Profil diperbarui.');
  }
}

function render() {
  renderSidebar();
  renderTopbar();
  document.getElementById('app').innerHTML = renderContent();
}

document.addEventListener('DOMContentLoaded', render);