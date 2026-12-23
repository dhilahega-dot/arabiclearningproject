import { createServerFn } from "@tanstack/react-start";

import { interestSchema } from "./interest.schema";

export const submitInterest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => interestSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const };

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
    return { ok: true as const };
  });
