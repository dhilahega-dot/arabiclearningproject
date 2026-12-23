import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitInterest } from "@/lib/interest.functions";
import { interestSchema } from "@/lib/interest.schema";

import { ctaArrowClass, ctaClass } from "./cta";

type FieldName = "name" | "email" | "institution" | "message";
type Errors = Partial<Record<FieldName, string>>;

const fieldClass =
  "h-12 rounded-none border-charcoal/30 bg-background px-4 text-base shadow-none focus-visible:border-emerald focus-visible:ring-2 focus-visible:ring-emerald/30 md:text-base";

export function InterestForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    institution: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const send = useServerFn(submitInterest);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => setFailed(!result.ok),
    onError: () => setFailed(true),
  });

  const set = (key: keyof typeof values) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key !== "website") {
      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = interestSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      let firstKey: FieldName | undefined;
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "institution" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
          firstKey ??= key;
        }
      }
      setErrors(next);
      if (firstKey) document.getElementById(firstKey)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div role="status" className="border border-emerald bg-background p-8 md:p-10">
        <span className="inline-flex size-10 items-center justify-center bg-emerald text-ivory">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-bold tracking-tight text-emerald md:text-3xl">
          Terima kasih. Pesan Anda sudah kami terima.
        </h2>
        <p className="mt-3 max-w-md text-base leading-relaxed text-charcoal/80">
          Kami akan menghubungi Anda melalui email yang Anda berikan.
        </p>
        <Link to="/" className={ctaClass("outlineDark", "mt-8")}>
          Kembali ke beranda
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Formulir minat">
      <div>
        <Label htmlFor="name" className="eyebrow text-emerald">
          Nama
        </Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          maxLength={100}
          required
          value={values.name}
          onChange={(e) => set("name")(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`mt-2 ${fieldClass}`}
        />
        {errors.name ? (
          <p id="name-error" className="mt-2 text-sm text-destructive">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="email" className="eyebrow text-emerald">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={255}
          required
          value={values.email}
          onChange={(e) => set("email")(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`mt-2 ${fieldClass}`}
        />
        {errors.email ? (
          <p id="email-error" className="mt-2 text-sm text-destructive">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="institution" className="eyebrow text-emerald">
          Sekolah / Lembaga{" "}
          <span className="normal-case tracking-normal text-graygreen">(opsional)</span>
        </Label>
        <Input
          id="institution"
          name="institution"
          autoComplete="organization"
          maxLength={150}
          value={values.institution}
          onChange={(e) => set("institution")(e.target.value)}
          aria-invalid={errors.institution ? true : undefined}
          aria-describedby={errors.institution ? "institution-error" : undefined}
          className={`mt-2 ${fieldClass}`}
        />
        {errors.institution ? (
          <p id="institution-error" className="mt-2 text-sm text-destructive">
            {errors.institution}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="message" className="eyebrow text-emerald">
          Pesan <span className="normal-case tracking-normal text-graygreen">(opsional)</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1000}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`mt-2 ${fieldClass} h-auto py-3`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Hidden from people; bots tend to fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set("website")(e.target.value)}
        />
      </div>

      {failed ? (
        <p role="alert" className="border border-destructive px-4 py-3 text-sm text-destructive">
          Pesan belum terkirim. Silakan coba lagi.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className={ctaClass("emerald", "h-14 w-full px-8 text-base disabled:opacity-60 sm:w-auto")}
      >
        {mutation.isPending ? "Mengirim…" : "Kirim"}
        <ArrowRight className={ctaArrowClass} aria-hidden="true" />
      </button>
    </form>
  );
}
