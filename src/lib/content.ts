export type BinId = "kitar" | "kompos" | "bahaya" | "am";

export const BINS: { id: BinId; label: string; hint: string }[] = [
  { id: "kitar", label: "Kitar semula", hint: "Bersih dan kering" },
  { id: "kompos", label: "Kompos", hint: "Sisa dapur" },
  { id: "bahaya", label: "Khas", hint: "E-waste dan kimia" },
  { id: "am", label: "Sisa am", hint: "Tidak diterima" },
];

export type WasteItem = {
  id: string;
  name: string;
  detail: string;
  bin: BinId;
  why: string;
};

export const WASTE: WasteItem[] = [
  {
    id: "botol",
    name: "Botol air mineral",
    detail: "PET, sudah dibilas",
    bin: "kitar",
    why: "Plastik PET yang bersih diterima di kebanyakan pusat kitar semula. Tanggalkan tudung jika diminta pusat itu.",
  },
  {
    id: "pisang",
    name: "Kulit pisang",
    detail: "Sisa dapur",
    bin: "kompos",
    why: "Sisa buah sesuai untuk kompos. Campuran plastik dalam tong dapur menyebabkan seluruh kumpulan ditolak.",
  },
  {
    id: "surat",
    name: "Surat khabar",
    detail: "Kering, tidak berlamina",
    bin: "kitar",
    why: "Kertas kering boleh dikitar semula. Kertas berminyak, berlamina atau bertisu tidak.",
  },
  {
    id: "bateri",
    name: "Bateri AA",
    detail: "Sudah habis",
    bin: "bahaya",
    why: "Bateri membawa logam berat. Jangan masukkan ke tong kitar semula biasa. Hantar ke kutipan e-waste atau kedai yang menerimanya.",
  },
  {
    id: "stiro",
    name: "Bekas polistirena",
    detail: "Bekas makanan berminyak",
    bin: "am",
    why: "Polistirena berminyak hampir tidak dikutip di Malaysia. Kurangkan guna. Bekas yang bersih pun jarang diterima majlis.",
  },
  {
    id: "tin",
    name: "Tin minuman",
    detail: "Aluminium, kosong",
    bin: "kitar",
    why: "Aluminium berbaloi dikitar semula. Leperkan tin supaya jimat ruang, dan jangan isi dengan sisa lain.",
  },
  {
    id: "telefon",
    name: "Telefon rosak",
    detail: "Tidak menyala",
    bin: "bahaya",
    why: "E-waste ada saluran DOE dan pengeluar. Jangan simpan dalam tong rumah: bateri lithium boleh terbakar di loji.",
  },
  {
    id: "nasi",
    name: "Nasi berlebihan",
    detail: "Tidak dimakan",
    bin: "kompos",
    why: "Sisa makanan ialah sebahagian besar bakul rumah. Kompos, atau kongsi lebihan sebelum ia menjadi metana di tapak pelupusan.",
  },
  {
    id: "topeng",
    name: "Pelitup muka",
    detail: "Pakai buang, sudah dipakai",
    bin: "am",
    why: "Pelitup tercemar tidak dikitar semula. Potong tali sebelum buang supaya ia tidak memerangkap hidupan.",
  },
  {
    id: "kaca",
    name: "Balang kaca sos",
    detail: "Sudah dibilas",
    bin: "kitar",
    why: "Kaca boleh dikitar berkali-kali jika tidak bercampur seramik. Bilas sisa sos dahulu.",
  },
  {
    id: "minyak",
    name: "Minyak masak terpakai",
    detail: "Sebekas kecil",
    bin: "bahaya",
    why: "Jangan tuang ke singki. Minyak mengeras dalam paip dan mencemar air. Kumpul dan hantar ke program minyak masak terpakai.",
  },
  {
    id: "beg",
    name: "Beg plastik nipis",
    detail: "Kotor, ada sisa makanan",
    bin: "am",
    why: "Beg nipis yang kotor menyumbat mesin kitar semula. Beg bersih kadang-kadang diterima di pusat tertentu, bukan dalam tong campuran.",
  },
];

export const CHALLENGES: { id: string; title: string; detail: string }[] = [
  {
    id: "botol",
    title: "Bawa botol sendiri",
    detail: "Lima hari minggu ini, tanpa botol air sekali guna.",
  },
  {
    id: "lauk",
    title: "Dua hidangan tanpa daging",
    detail: "Tukar dua lauk daging kepada telur, tauhu, atau sayur.",
  },
  {
    id: "transit",
    title: "Satu perjalanan tanpa motor atau kereta",
    detail: "Bas, rel, atau berjalan — catat ke mana.",
  },
  {
    id: "tong",
    title: "Asing sisa dapur",
    detail: "Bekas berasingan di bilik, walaupun hanya untuk seminggu.",
  },
  {
    id: "aircond",
    title: "Aircond sejam lebih singkat",
    detail: "Setiap hari. 25°C sudah selesa jika kipas turut hidup.",
  },
  {
    id: "ewaste",
    title: "Cari satu pusat e-waste",
    detail: "Catat lokasi terdekat kampus atau pasar raya. Belum perlu menghantar hari ini.",
  },
  {
    id: "cerita",
    title: "Cerita satu habitat",
    detail: "Kepada rakan sebilik: bakau, gambut, karang, atau hutan hujan.",
  },
];

export type Habitat = {
  id: string;
  plate: string;
  name: string;
  place: string;
  image: string;
  alt: string;
  credit: string;
  href: string;
  license: string;
  licenseHref: string;
  pressure: string;
  lede: string;
  matters: string;
  species: { name: string; latin: string; status: string }[];
  threat: string;
  action: string;
};

export const HABITATS: Habitat[] = [
  {
    id: "hujan",
    plate: "Plat 01",
    name: "Hutan hujan dipterokarpa",
    place: "Danum Valley, Sabah",
    image: "/photos/hujan.jpg",
    alt: "Sungai berbatu dikelilingi hutan hujan tebal di Danum Valley, Sabah.",
    credit: "Mike Prince",
    href: "https://commons.wikimedia.org/wiki/File:Dipterocarp_Forest_at_Danum_Valley_(14184349265).jpg",
    license: "CC BY 2.0",
    licenseHref: "https://creativecommons.org/licenses/by/2.0/",
    pressure: "Tinggi",
    lede: "Hutan ini bukan latar. Ia simpanan air, iklim tempatan, dan rumah spesies yang tidak boleh dipindahkan ke taman.",
    matters:
      "Malaysia antara 17 negara megadiversiti. Hutan dipterokarpa Semenanjung dan Borneo tidak sama spesiesnya, tetapi keduanya runtuh bila dibahagi kepada petak kecil.",
    species: [
      {
        name: "Harimau Malaya",
        latin: "Panthera tigris jacksoni",
        status: "Kritikal di Semenanjung. Anggaran lapangan sering disebut di bawah 150 ekor.",
      },
      {
        name: "Orang utan Borneo",
        latin: "Pongo pygmaeus",
        status: "Kritikal di Sabah dan Sarawak. Memerlukan kanopi yang bersambung.",
      },
      {
        name: "Enggang badak",
        latin: "Buceros rhinoceros",
        status: "Bergantung pokok besar untuk bersarang. Hilang bila hutan primer dipotong.",
      },
    ],
    threat:
      "Pembalakan, ladang, dan jalan yang memotong hutan. Jerat pula menghabiskan apa yang tinggal di petak yang sudah kecil.",
    action:
      "Bila ada pilihan, tolak produk kayu dan minyak sawit tanpa pensijilan. Di kampus, soalan yang berguna ialah: adakah kedai ini boleh namakan sumbernya?",
  },
  {
    id: "bakau",
    plate: "Plat 02",
    name: "Paya bakau",
    place: "Tanah Lembap Kota Kinabalu",
    image: "/photos/bakau.jpg",
    alt: "Pokok bakau dengan akar jangkang di air tenang, Tanah Lembap Kota Kinabalu.",
    credit: "Bernard DUPONT",
    href: "https://commons.wikimedia.org/wiki/File:Mangrove_(Rhizophora_sp.)_(14606063886).jpg",
    license: "CC BY-SA 2.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/2.0/",
    pressure: "Tinggi",
    lede: "Akar jangkang memegang lumpur, meredam ombak, dan menjadi tapak semaian ikan. Tebus guna pantai membuang ketiga-tiganya sekali gus.",
    matters:
      "Dekat Bangi, Kuala Selangor masih ada bakau dan kelip-kelip yang bergantung pada pokok berembang. Matang di Perak pula contoh bakau yang diurus untuk kayu dan perikanan serentak.",
    species: [
      {
        name: "Bekantan",
        latin: "Nasalis larvatus",
        status: "Terancam. Hidup di bakau dan sungai Borneo, bukan di Semenanjung.",
      },
      {
        name: "Bakau minyak",
        latin: "Rhizophora apiculata",
        status: "Akarnya yang memegang tebing. Anak benih gagal jika pantai ditebus atau air terlalu tercemar.",
      },
      {
        name: "Kelip-kelip",
        latin: "Pteroptyx tener",
        status: "Di Kuala Selangor ia bergantung pokok berembang di sempadan sungai.",
      },
    ],
    threat:
      "Tebus guna untuk tambak, jeti, dan rumah. Sampah dari longkang hulu juga sampai ke akar.",
    action:
      "Jangan anggap longkang bilik sebagai hilang. Sisa minyak dan plastik dari kampus turun ke sungai, kemudian ke bakau. Satu penapis longkang asrama sudah mengajar lebih daripada poster.",
  },
  {
    id: "karang",
    plate: "Plat 03",
    name: "Terumbu karang",
    place: "Pulau Sipadan, Sabah",
    image: "/photos/karang.jpg",
    alt: "Gorgonian merah jambu di terumbu Pulau Sipadan, air biru jernih.",
    credit: "Bernard DUPONT",
    href: "https://commons.wikimedia.org/wiki/File:Soft_Coral_(Siphonogorgia_godeffroyi)_(6133261162).jpg",
    license: "CC BY-SA 2.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/2.0/",
    pressure: "Tinggi",
    lede: "Karang ialah haiwan yang membina batu. Apabila laut terlalu panas, ia menendang alga yang memberinya makan, lalu memutih.",
    matters:
      "Sipadan, Taman Laut Tun Sakaran, dan pulau seperti Redang berada dalam tekanan yang sama: suhu laut, pelancongan, dan lumpur dari pantai yang digondol.",
    species: [
      {
        name: "Penyu hijau",
        latin: "Chelonia mydas",
        status: "Terancam. Sipadan terkenal sebagai kawasan penyu, tetapi sarang pantai tetap rapuh.",
      },
      {
        name: "Gorgonian",
        latin: "Siphonogorgia godeffroyi",
        status: "Karang lembut dalam foto ini. Patah jika dipijak atau dipegang untuk gambar.",
      },
      {
        name: "Kerapu",
        latin: "Epinephelus spp.",
        status: "Ikan besar terumbu. Tekanan datang dari tangkapan dan permintaan restoran.",
      },
    ],
    threat:
      "Pemutihan akibat laut panas, pelindung matahari dan sauh yang tidak sesuai, serta sedimen dari pembangunan pantai.",
    action:
      "Jika menyelam atau snorkel: jangan pijak, jangan pegang, dan pilih pelindung matahari yang dilabel selamat untuk terumbu. Di darat, plastik yang anda tolak tidak menjadi jaring hantu.",
  },
  {
    id: "gambut",
    plate: "Plat 04",
    name: "Hutan paya gambut",
    place: "Kalimantan — ekosistem yang sama di Malaysia",
    image: "/photos/gambut.jpg",
    alt: "Sungai air gelap melingkar melalui hutan paya gambut yang rapat, dari udara.",
    credit: "Ruanda Agung Sugardiman / AusAID",
    href: "https://commons.wikimedia.org/wiki/File:Peat_Forest_Swamp_(10712654875).jpg",
    license: "CC BY 2.0",
    licenseHref: "https://creativecommons.org/licenses/by/2.0/",
    pressure: "Sangat tinggi",
    lede: "Airnya gelap kerana asid organik, bukan kerana kotor. Karbon sebenar duduk di dalam tanah gambut, bukan hanya pada daun.",
    matters:
      "Foto ini dari Kalimantan supaya air hitamnya jelas. Ekosistem yang sama masih ada di Selangor Utara, Pahang Tenggara, dan Sarawak. Bila gambut disalir, ia kering, terbakar, dan menjadi jerebu.",
    species: [
      {
        name: "Orang utan",
        latin: "Pongo pygmaeus",
        status: "Paya gambut Borneo ialah antara habitat terakhir yang penting.",
      },
      {
        name: "Periuk kera",
        latin: "Nepenthes spp.",
        status: "Beberapa spesies hanya hidup di gambut yang lembap dan miskin nutrien.",
      },
      {
        name: "Tanah gambut itu sendiri",
        latin: "lapisan organik berabad",
        status: "Bila kering dan terbakar, karbon yang tersimpan keluar sebagai jerebu yang sampai ke bandar.",
      },
    ],
    threat:
      "Parit saliran untuk tanaman, kebakaran pada musim kering, dan asap yang dirasai jauh dari punca.",
    action:
      "Jerebu bukan cuaca. Ia sering bermula di gambut kering. Elak membuka pembakaran, dan tanya sumber minyak sawit bila pilihan ada pensijilan.",
  },
];

export const FACTS: { k: string; v: string }[] = [
  {
    k: "Megadiversiti",
    v: "Malaysia satu daripada 17 negara yang memegang sebahagian besar spesies dunia, di atas tanah yang kecil.",
  },
  {
    k: "Harimau Malaya",
    v: "Di Semenanjung, anggaran lapangan sering disebut di bawah 150 ekor. Hutan yang terputus tidak cukup untuk mereka.",
  },
  {
    k: "Gambut dan jerebu",
    v: "Karbon paya gambut tersimpan dalam tanah. Saliran dan kebakaran melepaskannya — itu asap yang sampai ke kampus.",
  },
  {
    k: "Tong, bukan poster",
    v: "Sisa makanan dan plastik sekali guna masih mengisi tapak pelupusan. Asing di bilik lebih berkesan daripada slogan yang tidak sampai ke tong.",
  },
];

export const SERAHAN = `Kepada: taha@ukm.edu.my
Subjek: LMCPI032 Seksyen 4 — Tugasan kumpulan (Rimba)

Assalamualaikum / Selamat sejahtera,

Berikut serahan tugasan kumpulan Seksyen 4: aplikasi web bertema kelestarian alam sekitar.

(i) Prompt aplikasi
Bina aplikasi web mudah alih bertema KELESTARIAN ALAM SEKITAR untuk pelajar di Malaysia. Nama: Rimba, sebuah makmal lapangan. Empat bahagian:
1. Kalkulator jejak karbon gaya hidup tempatan — motosikal, kereta, bas, rel, hidangan lembu, ayam, ikan dan tumbuhan, serta elektrik dengan faktor grid 0.62 kg CO2/kWh. Nyatakan angka ini hanya tiga bahagian hidup, bukan inventori negara.
2. Permainan mengasing sisa ke kitar semula, kompos, sisa khas dan sisa am, dengan penerangan selepas setiap jawapan, mengikut amalan di Malaysia.
3. Jurnal empat habitat — hutan hujan dipterokarpa, paya bakau, terumbu karang dan paya gambut — beserta spesies, ancaman dan satu tindakan pelajar. Gunakan foto berlesen dan kreditkan penulis.
4. Cabaran mingguan dan ikrar yang disimpan pada peranti.
Bahasa Melayu. Reka bentuk seperti buku lapangan.

(ii) Pautan Google Sites
[TAMPAL PAUTAN SELEPAS LAMAN DITERBITKAN]

Ahli kumpulan
1. Nama: ______   No. matriks: ______   Fakulti: ______
2. Nama: ______   No. matriks: ______   Fakulti: ______
3. Nama: ______   No. matriks: ______   Fakulti: ______
4. Nama: ______   No. matriks: ______   Fakulti: ______
5. Nama: ______   No. matriks: ______   Fakulti: ______

Tarikh akhir: Khamis, 24 Disember 2026, 5 petang.`;
