import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { interestSchema } from "./interest.schema";

export const submitInterest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => interestSchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("interest_submissions").insert({
        id,
        name: data.name,
        email: data.email,
        institution: data.institution || null,
        message: data.message || null,
      });
      if (error) {
        console.error("interest_submissions insert failed", error.message);
        return { ok: false as const };
      }
    } catch (dbError) {
      console.error("interest_submissions unexpected error", dbError);
      return { ok: false as const };
    }
    if (data.website) return { ok: true as const }; // a bot: stored, not emailed

    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return { ok: true as const };

    const lines = [
      `Nama: ${data.name}`,
      `Email: ${data.email}`,
      data.institution ? `Sekolah/Lembaga: ${data.institution}` : null,
      data.message ? `\n${data.message}` : null,
    ].filter((line): line is string => line !== null);

    try {
      await notifyOwner(
        {
          subject: "Pesan baru dari formulir Arabic Learning App",
          text: lines.join("\n"),
          replyTo: data.email,
        },
        { apiKey, idempotencyKey: `interest-${id}` },
      );
    } catch (notifyError) {
      // Data is already persisted; log notification failure without causing duplicate retries.
      console.error("interest_submissions notifyOwner failed", notifyError);
    }
    return { ok: true as const };
  });
