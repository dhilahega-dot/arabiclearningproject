import { z } from "zod";

/** Rules for the "Mulai Sekarang" interest form, shared by the browser and the server. */
export const interestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Nama wajib diisi." })
    .max(100, { message: "Nama maksimal 100 karakter." }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Email wajib diisi." })
    .max(255, { message: "Email maksimal 255 karakter." })
    .email({ message: "Format email tidak valid." }),
  institution: z
    .string()
    .trim()
    .max(150, { message: "Nama sekolah maksimal 150 karakter." })
    .default(""),
  message: z.string().trim().max(1000, { message: "Pesan maksimal 1000 karakter." }).default(""),
  // Hidden field a person leaves empty.
  website: z.string().max(200).default(""),
});

export type InterestInput = z.input<typeof interestSchema>;
