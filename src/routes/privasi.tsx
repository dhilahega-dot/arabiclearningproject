import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/landing/LegalPage";

const TITLE = "Privacy Policy | Arabic Learning App";
const DESCRIPTION =
  "Kebijakan privasi situs Arabic Learning App: data yang dikumpulkan melalui formulir minat dan cara penggunaannya.";

const SECTIONS = [
  {
    heading: "Data yang kami kumpulkan",
    body: "Situs ini hanya mengumpulkan data yang Anda isi sendiri pada formulir Mulai Sekarang: nama, alamat email, serta nama sekolah atau lembaga dan pesan jika Anda mengisinya.",
  },
  {
    heading: "Penggunaan data",
    body: "Data tersebut digunakan untuk menghubungi Anda terkait minat Anda terhadap Arabic Learning App. Kami tidak menjual data Anda kepada pihak lain.",
  },
  {
    heading: "Penyimpanan data",
    body: "Data formulir disimpan pada layanan penyimpanan yang digunakan situs ini dan tidak ditampilkan kepada pengunjung lain.",
  },
  {
    heading: "Hak Anda",
    body: "Anda dapat meminta agar data yang pernah Anda kirimkan diperbaiki atau dihapus dengan mengirim permintaan melalui formulir Mulai Sekarang.",
  },
  {
    heading: "Perubahan kebijakan",
    body: "Kebijakan ini dapat diperbarui dari waktu ke waktu. Versi terbaru selalu tersedia di halaman ini.",
  },
] as const;

export const Route = createFileRoute("/privasi")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivasiPage,
});

function PrivasiPage() {
  return <LegalPage label="Privasi" title="Privacy Policy" sections={SECTIONS} />;
}
