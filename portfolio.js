// EDIT FILE INI untuk menambah atau mengubah portofolio. Setiap kartu punya teks Inggris dan Indonesia.
// category     : kata kunci filter dalam bahasa Inggris (dipakai untuk warna kartu, jangan diubah)
// category_id  : nama kategori dalam bahasa Indonesia
// link/link_id : URL atau file di folder assets (link_id opsional, untuk versi bahasa Indonesia)
// figma        : link share Figma ("Anyone with the link can view"), tampil langsung di halaman
// Jika link dan figma kosong, kartu bertanda "Coming soon".
const PORTFOLIO = [
  {
    title: "MVP report to stakeholders",
    title_id: "Laporan MVP untuk pemangku kepentingan",
    category: "Reports",
    category_id: "Laporan",
    description: "MVP progress on registration and legal verification, reported to government stakeholders. In English and Indonesian.",
    description_id: "Progres MVP pendaftaran dan verifikasi legalitas, dilaporkan kepada pemangku kepentingan pemerintah. Tersedia dalam bahasa Inggris dan Indonesia.",
    link: "mvp-report.html",
    figma: ""
  },
  {
    title: "Pilot project timeline",
    title_id: "Timeline proyek pilot",
    category: "Project management",
    category_id: "Manajemen proyek",
    description: "A 3-month government pilot timeline, showing the registration and verification work.",
    description_id: "Timeline pilot pemerintah selama 3 bulan, menampilkan pekerjaan pendaftaran dan verifikasi.",
    link: "timeline.html",
    figma: ""
  },
  {
    title: "Product design in Figma",
    title_id: "Desain produk di Figma",
    category: "Design",
    category_id: "Desain",
    description: "Registration and legal verification screens for prospective partners and customers.",
    description_id: "Layar pendaftaran dan verifikasi legalitas untuk calon mitra dan nasabah.",
    link: "",
    figma: ""
  },
  {
    title: "API documentation sample",
    title_id: "Contoh dokumentasi API",
    category: "Documentation",
    category_id: "Dokumentasi",
    description: "Dummy registration and legal verification API document. The original is confidential.",
    description_id: "Dokumen API dummy untuk pendaftaran dan verifikasi legalitas. Dokumen aslinya bersifat rahasia.",
    link: "assets/api-doc.pdf",
    link_id: "assets/api-doc-id.pdf",
    figma: ""
  },
  {
    title: "QA Engineer bootcamp portfolio",
    title_id: "Portofolio bootcamp QA Engineer",
    category: "Testing",
    category_id: "Pengujian",
    description: "Testing work from the QA Engineer mini bootcamp.",
    description_id: "Hasil pengujian dari mini bootcamp QA Engineer.",
    link: "https://gitlab.com/riskamaghfira02/mini-bootcamp-qa-engineer-portofolio",
    figma: ""
  },
  {
    title: "Articles on Medium",
    title_id: "Artikel di Medium",
    category: "Writing",
    category_id: "Tulisan",
    description: "My published writing.",
    description_id: "Tulisan saya yang sudah terbit.",
    link: "https://medium.com/@riska.maghfira",
    figma: ""
  }
];
