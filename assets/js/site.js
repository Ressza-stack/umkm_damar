/* =====================================================
   site.js - data toko dan produk, dipakai semua halaman.
   KALAU MAU GANTI NOMOR WA / NAMA TOKO / ALAMAT: cukup ubah bagian TOKO di bawah ini.
   Semua tombol WhatsApp dan tulisan nomor telepon di seluruh halaman ikut berubah.
   ===================================================== */

const TOKO = {
    "nama": "Nasi Kuning Damar",
    "wa": "6281200000000",
    "telp": "0812-0000-0000",
    "alamat": "Jl. Contoh No. 12, Cibinong, Kabupaten Bogor"
};
/* Nomor WA: awali dengan 62 (bukan 0 atau +62), tanpa spasi dan tanda strip. */

const PRODUK = [
    {
        "id": "nasi-kuning-original",
        "nama": "Nasi Kuning Original",
        "kategori": "Nasi Kuning",
        "harga": 12000,
        "satuan": "porsi",
        "badge": null,
        "deskripsi": "Nasi kuning gurih yang dimasak dengan santan, kunyit, dan daun salam. Disajikan dengan orek tempe, telur dadar iris, bawang goreng, timun, dan sambal.",
        "info": [
            [
                "bi-box-seam",
                "Nasi &plusmn; 250 gram per porsi"
            ],
            [
                "bi-fire",
                "Dimasak segar setiap pagi"
            ],
            [
                "bi-check-circle",
                "Sambal pedas atau tidak pedas, bisa pilih"
            ]
        ]
    },
    {
        "id": "nasi-kuning-ayam",
        "nama": "Nasi Kuning Ayam Goreng",
        "kategori": "Nasi Kuning",
        "harga": 18000,
        "satuan": "porsi",
        "badge": [
            "Terlaris",
            "danger"
        ],
        "deskripsi": "Nasi kuning pulen dengan ayam goreng berbumbu kuning yang renyah di luar dan empuk di dalam. Pelengkapnya orek tempe, timun, dan sambal.",
        "info": [
            [
                "bi-box-seam",
                "1 potong ayam goreng + nasi &plusmn; 250 gram"
            ],
            [
                "bi-fire",
                "Ayam digoreng saat dipesan"
            ],
            [
                "bi-check-circle",
                "Tanpa pengawet dan tanpa MSG berlebih"
            ]
        ]
    },
    {
        "id": "nasi-kuning-komplit",
        "nama": "Nasi Kuning Komplit",
        "kategori": "Nasi Kuning",
        "harga": 22000,
        "satuan": "porsi",
        "badge": [
            "Favorit",
            "success"
        ],
        "deskripsi": "Pilihan paling lengkap: nasi kuning dengan ayam goreng, telur balado, orek tempe, abon sapi, timun, dan sambal. Cocok untuk sarapan yang benar-benar mengenyangkan.",
        "info": [
            [
                "bi-box-seam",
                "Ayam + telur balado + tempe + abon"
            ],
            [
                "bi-fire",
                "Dimasak segar setiap pagi"
            ],
            [
                "bi-check-circle",
                "Porsi besar, cocok untuk makan siang"
            ]
        ]
    },
    {
        "id": "nasi-box",
        "nama": "Nasi Box Nasi Kuning",
        "kategori": "Paket & Tumpeng",
        "harga": 25000,
        "satuan": "box",
        "badge": null,
        "deskripsi": "Nasi kuning dalam kotak praktis untuk rapat, pengajian, arisan, atau acara kantor. Isi box: nasi kuning, ayam goreng, telur dadar iris, orek tempe, dan sambal.",
        "info": [
            [
                "bi-box-seam",
                "Minimal pesan 10 box"
            ],
            [
                "bi-calendar-check",
                "Pesan paling lambat H-1"
            ],
            [
                "bi-truck",
                "Bisa diantar di area Cibinong dan sekitarnya"
            ]
        ]
    },
    {
        "id": "paket-keluarga",
        "nama": "Paket Keluarga (4 Porsi)",
        "kategori": "Paket & Tumpeng",
        "harga": 85000,
        "satuan": "paket",
        "badge": [
            "Hemat",
            "warning"
        ],
        "deskripsi": "Satu baki nasi kuning untuk 4 orang lengkap dengan 4 potong ayam goreng, telur balado, orek tempe, abon, timun, dan sambal. Pas untuk makan bersama di rumah.",
        "info": [
            [
                "bi-people",
                "Cukup untuk 4 orang"
            ],
            [
                "bi-calendar-check",
                "Pesan 3 jam sebelumnya"
            ],
            [
                "bi-check-circle",
                "Lebih hemat dibanding beli satuan"
            ]
        ]
    },
    {
        "id": "tumpeng-mini",
        "nama": "Tumpeng Mini Nasi Kuning",
        "kategori": "Paket & Tumpeng",
        "harga": 250000,
        "satuan": "tumpeng",
        "badge": [
            "Acara",
            "info"
        ],
        "deskripsi": "Tumpeng nasi kuning berukuran mini lengkap dengan lauk pendamping: ayam goreng, telur balado, orek tempe, perkedel, dan lalapan. Cocok untuk syukuran, ulang tahun, dan tasyakuran.",
        "info": [
            [
                "bi-people",
                "Untuk 8 sampai 10 orang"
            ],
            [
                "bi-calendar-check",
                "Pesan paling lambat H-2"
            ],
            [
                "bi-truck",
                "Bisa diantar, ongkir menyesuaikan jarak"
            ]
        ]
    },
    {
        "id": "ayam-goreng",
        "nama": "Ayam Goreng Kuning",
        "kategori": "Lauk Tambahan",
        "harga": 8000,
        "satuan": "potong",
        "badge": null,
        "deskripsi": "Ayam goreng dengan bumbu kuning khas yang meresap sampai ke dalam. Bisa dipesan terpisah sebagai tambahan lauk untuk nasi kuning kamu.",
        "info": [
            [
                "bi-box-seam",
                "1 potong paha atau dada"
            ],
            [
                "bi-fire",
                "Digoreng saat dipesan"
            ],
            [
                "bi-check-circle",
                "Bisa dipesan satuan"
            ]
        ]
    },
    {
        "id": "telur-balado",
        "nama": "Telur Balado",
        "kategori": "Lauk Tambahan",
        "harga": 6000,
        "satuan": "butir",
        "badge": null,
        "deskripsi": "Telur rebus digoreng sebentar lalu dibalut sambal balado merah yang pedas manis. Teman terbaik untuk nasi kuning hangat.",
        "info": [
            [
                "bi-box-seam",
                "1 butir telur + sambal balado"
            ],
            [
                "bi-fire",
                "Level pedas bisa diatur"
            ],
            [
                "bi-check-circle",
                "Bisa dipesan satuan"
            ]
        ]
    },
    {
        "id": "es-teh",
        "nama": "Es Teh Manis",
        "kategori": "Minuman",
        "harga": 5000,
        "satuan": "gelas",
        "badge": null,
        "deskripsi": "Teh manis dingin yang segar, diseduh dari teh pilihan. Pelepas dahaga paling pas setelah makan nasi kuning.",
        "info": [
            [
                "bi-cup-straw",
                "Ukuran 350 ml"
            ],
            [
                "bi-snow",
                "Bisa less sugar atau tanpa es"
            ],
            [
                "bi-check-circle",
                "Diseduh segar setiap hari"
            ]
        ]
    },
    {
        "id": "es-jeruk",
        "nama": "Es Jeruk Peras",
        "kategori": "Minuman",
        "harga": 7000,
        "satuan": "gelas",
        "badge": null,
        "deskripsi": "Jeruk peras asli dengan rasa asam manis yang segar, disajikan dingin. Cocok untuk menyeimbangkan gurihnya nasi kuning.",
        "info": [
            [
                "bi-cup-straw",
                "Ukuran 350 ml"
            ],
            [
                "bi-snow",
                "Bisa less sugar atau tanpa es"
            ],
            [
                "bi-check-circle",
                "Dari jeruk peras asli"
            ]
        ]
    }
];

/* 12000 -> "Rp12.000" */
function rupiah(angka) {
    return "Rp" + String(angka).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/* Membuat link WhatsApp lengkap dengan pesan yang sudah dikodekan (spasi jadi %20, dst.) */
function linkWA(pesan) {
    return "https://wa.me/" + TOKO.wa + "?text=" + encodeURIComponent(pesan);
}

/* Mengisi semua tombol/link yang punya atribut data-wa="pesan"
   dan semua teks yang punya atribut data-telp. */
function isiLinkWA() {
    document.querySelectorAll("[data-wa]").forEach(function (a) {
        a.href = linkWA(a.dataset.wa);
        a.target = "_blank";
        a.rel = "noopener";
    });
    document.querySelectorAll("[data-telp]").forEach(function (el) {
        el.textContent = TOKO.telp;
    });
}

document.addEventListener("DOMContentLoaded", isiLinkWA);
