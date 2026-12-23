import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/landing/LegalPage";

const TITLE = "Terms of Service | Arabic Learning App";
const DESCRIPTION =
  "Ketentuan penggunaan situs Arabic Learning App, Personal LMS untuk guru Bahasa Arab.";

const SECTIONS = [
  {
    heading: "Tentang situs ini",
    body: "Situs ini memperkenalkan Arabic Learning App, Personal Learning Management System untuk guru Bahasa Arab. Situs ini bukan aplikasi LMS itu sendiri.",
  },
  {
    heading: "Informasi produk",
    body: "Tampilan antarmuka pada situs ini adalah ilustrasi dengan data contoh. Ketersediaan fitur mengikuti modul yang telah diimplementasikan pada aplikasi.",
  },
  {
    heading: "Penggunaan formulir",
    body: "Dengan mengirim formulir Mulai Sekarang, Anda menyatakan bahwa data yang Anda isi benar dan bersedia dihubungi melalui email yang Anda berikan.",
  },
  {
    heading: "Hak cipta",
    body: "Nama, logo, teks, dan tampilan pada situs ini adalah milik Arabic Learning App dan tidak boleh digunakan ulang tanpa izin.",
  },
  {
    heading: "Perubahan ketentuan",
    body: "Ketentuan ini dapat diperbarui dari waktu ke waktu. Versi terbaru selalu tersedia di halaman ini.",
  },
] as const;

export const Route = createFileRoute("/ketentuan")({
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
  component: KetentuanPage,
});

function KetentuanPage() {
  return <LegalPage label="Ketentuan" title="Terms of Service" sections={SECTIONS} />;
}
