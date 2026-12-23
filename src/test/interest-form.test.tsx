import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { InterestForm } from "@/components/landing/InterestForm";

const mockSend = vi.fn();

vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => mockSend,
  createServerFn: () => ({
    inputValidator: () => ({
      handler: () => mockSend,
    }),
  }),
}));

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, className }: { children: ReactNode; to: string; className?: string }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

function renderForm() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <InterestForm />
    </QueryClientProvider>,
  );
}

describe("InterestForm", () => {
  beforeEach(() => {
    mockSend.mockReset();
  });

  it("shows validation errors, links them with aria-describedby, focuses the first invalid field, and clears on edit", () => {
    renderForm();

    const nameInput = screen.getByLabelText("Nama");
    fireEvent.click(screen.getByRole("button", { name: /Kirim/i }));

    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(nameInput).toHaveAttribute("aria-describedby", "name-error");
    expect(nameInput).toHaveFocus();
    expect(screen.getByText("Nama wajib diisi.")).toBeInTheDocument();
    expect(mockSend).not.toHaveBeenCalled();

    fireEvent.change(nameInput, { target: { value: "Siti Aisyah" } });
    expect(screen.queryByText("Nama wajib diisi.")).not.toBeInTheDocument();
  });

  it("submits trimmed values and renders confirmation on success", async () => {
    mockSend.mockResolvedValue({ ok: true });
    renderForm();

    fireEvent.change(screen.getByLabelText("Nama"), { target: { value: "  Siti Aisyah " } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "siti@example.com" } });
    fireEvent.change(screen.getByLabelText(/Sekolah \/ Lembaga/i), {
      target: { value: " MTsN 1 " },
    });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(
        "Terima kasih. Pesan Anda sudah kami terima.",
      );
    });
    expect(mockSend).toHaveBeenCalledTimes(1);
    expect(mockSend.mock.calls[0]?.[0]).toEqual({
      data: {
        name: "Siti Aisyah",
        email: "siti@example.com",
        institution: "MTsN 1",
        message: "",
        website: "",
      },
    });
  });

  it("shows an error alert when the server reports failure", async () => {
    mockSend.mockResolvedValue({ ok: false });
    renderForm();

    fireEvent.change(screen.getByLabelText("Nama"), { target: { value: "Siti Aisyah" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "siti@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Pesan belum terkirim. Silakan coba lagi.",
      );
    });
  });
});
