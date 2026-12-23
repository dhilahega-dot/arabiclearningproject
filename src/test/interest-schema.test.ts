import { describe, expect, it } from "vitest";

import { interestSchema } from "@/lib/interest.schema";

describe("interest form rules", () => {
  it("accepts a name and a valid email, with the rest optional", () => {
    const result = interestSchema.safeParse({ name: "  Siti Aisyah ", email: "siti@example.com" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Siti Aisyah");
      expect(result.data.institution).toBe("");
    }
  });

  it("rejects an empty name", () => {
    expect(interestSchema.safeParse({ name: "   ", email: "siti@example.com" }).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(interestSchema.safeParse({ name: "Siti", email: "bukan-email" }).success).toBe(false);
  });

  it("rejects text over the length limits", () => {
    const base = { name: "Siti", email: "siti@example.com" };
    expect(interestSchema.safeParse({ ...base, name: "a".repeat(101) }).success).toBe(false);
    expect(interestSchema.safeParse({ ...base, message: "a".repeat(1001) }).success).toBe(false);
  });
});
