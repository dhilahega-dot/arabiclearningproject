export const NAV_ITEMS = [
  { label: "Beranda", hash: "beranda" },
  { label: "Fitur", hash: "fitur" },
  { label: "Cara Kerja", hash: "cara-kerja" },
  { label: "Tentang", hash: "tentang" },
  { label: "FAQ", hash: "faq" },
] as const;

export const FEATURE_LINKS = [
  { label: "Academic Management", hash: "fitur-akademik" },
  { label: "Curriculum & Lesson Planning", hash: "fitur-kurikulum" },
  { label: "Arabic Learning Materials", hash: "fitur-materi" },
  { label: "Assessment & Evaluation", hash: "fitur-asesmen" },
  { label: "Teacher Administration", hash: "fitur-administrasi" },
  { label: "Analytics & Reporting", hash: "fitur-analitik" },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Apa itu Arabic Learning App?",
    a: "Arabic Learning App adalah Personal Learning Management System yang dirancang untuk membantu guru Bahasa Arab mengelola pembelajaran dan administrasi mengajar dalam satu platform.",
  },
  {
    q: "Siapa yang dapat menggunakan platform ini?",
    a: "Platform ini ditujukan bagi guru Bahasa Arab dan pendidik yang membutuhkan sistem terintegrasi untuk mengelola aktivitas pembelajaran.",
  },
  {
    q: "Apakah platform ini hanya untuk pembelajaran Bahasa Arab?",
    a: "Fokus utamanya adalah pembelajaran Bahasa Arab, termasuk pengelolaan materi, kosakata, tata bahasa, membaca, dan menulis, serta administrasi pengajaran yang terkait.",
  },
  {
    q: "Apakah data siswa tersimpan dalam satu sistem?",
    a: "Platform dirancang menggunakan sistem data terpusat agar informasi akademik dapat terhubung dengan modul pembelajaran lainnya.",
  },
  {
    q: "Apakah tersedia fitur penilaian dan evaluasi?",
    a: "Platform menyediakan pengelolaan asesmen, penilaian, dan pemantauan perkembangan hasil belajar sesuai modul yang telah diimplementasikan.",
  },
  {
    q: "Apakah guru dapat menghasilkan laporan administrasi?",
    a: "Dokumen dan laporan dapat dihasilkan berdasarkan data yang tersedia dan fitur administrasi yang telah diimplementasikan.",
  },
  {
    q: "Apakah aplikasi dapat digunakan melalui smartphone?",
    a: "Landing page dan aplikasi dirancang dengan pendekatan responsif agar dapat diakses melalui berbagai ukuran perangkat.",
  },
] as const;

export const ARABIC_CATEGORIES = [
  {
    id: "mufradat",
    ar: "المفردات",
    latin: "Vocabulary",
    id_label: "Kosakata",
    desc: "Daftar kosakata bertema lengkap dengan harakat dan artinya.",
    title: "أَدَوَاتُ الْمَدْرَسَةِ",
    titleId: "Peralatan sekolah",
    lines: [
      { ar: "كِتَابٌ", id: "buku" },
      { ar: "قَلَمٌ", id: "pena" },
      { ar: "دَفْتَرٌ", id: "buku tulis" },
      { ar: "مَدْرَسَةٌ", id: "sekolah" },
    ],
  },
  {
    id: "nahwu",
    ar: "النحو",
    latin: "Grammar",
    id_label: "Tata bahasa",
    desc: "Kaidah susunan kalimat disertai contoh yang mudah diikuti.",
    title: "الْمُبْتَدَأُ وَالْخَبَرُ",
    titleId: "Subjek dan predikat",
    lines: [
      { ar: "الطَّالِبُ مُجْتَهِدٌ", id: "Siswa itu rajin." },
      { ar: "الْبَيْتُ كَبِيرٌ", id: "Rumah itu besar." },
      { ar: "الْمُعَلِّمُ حَاضِرٌ", id: "Guru itu hadir." },
    ],
  },
  {
    id: "sharaf",
    ar: "الصرف",
    latin: "Morphology",
    id_label: "Perubahan kata",
    desc: "Pola perubahan bentuk kata dari satu akar yang sama.",
    title: "تَصْرِيفُ الْفِعْلِ",
    titleId: "Perubahan kata kerja",
    lines: [
      { ar: "كَتَبَ", id: "telah menulis (lampau)" },
      { ar: "يَكْتُبُ", id: "sedang menulis (kini)" },
      { ar: "اُكْتُبْ", id: "tulislah! (perintah)" },
    ],
  },
  {
    id: "qiraah",
    ar: "القراءة",
    latin: "Reading",
    id_label: "Membaca",
    desc: "Teks bacaan bertingkat untuk melatih pemahaman.",
    title: "بَيْتِي",
    titleId: "Rumahku",
    lines: [
      { ar: "هٰذَا بَيْتِي.", id: "Ini rumahku." },
      { ar: "بَيْتِي كَبِيرٌ وَجَمِيلٌ.", id: "Rumahku besar dan indah." },
      { ar: "أَمَامَ الْبَيْتِ حَدِيقَةٌ.", id: "Di depan rumah ada taman." },
    ],
  },
  {
    id: "kitabah",
    ar: "الكتابة",
    latin: "Writing",
    id_label: "Menulis",
    desc: "Latihan menyusun kata dan kalimat secara tertulis.",
    title: "تَرْتِيبُ الْكَلِمَاتِ",
    titleId: "Menyusun kata",
    lines: [
      { ar: "أَكْتُبُ الدَّرْسَ فِي الدَّفْتَرِ.", id: "Saya menulis pelajaran di buku tulis." },
      { ar: "أَقْرَأُ الْكِتَابَ فِي الْفَصْلِ.", id: "Saya membaca buku di kelas." },
    ],
  },
  {
    id: "muhadatsah",
    ar: "المحادثة",
    latin: "Conversation",
    id_label: "Percakapan",
    desc: "Dialog sehari-hari untuk latihan berbicara.",
    title: "التَّعَارُفُ",
    titleId: "Perkenalan",
    lines: [
      { ar: "مَا اسْمُكَ؟", id: "Siapa namamu?" },
      { ar: "اِسْمِي أَحْمَدُ.", id: "Namaku Ahmad." },
      { ar: "مِنْ أَيْنَ أَنْتَ؟", id: "Dari mana asalmu?" },
    ],
  },
] as const;
