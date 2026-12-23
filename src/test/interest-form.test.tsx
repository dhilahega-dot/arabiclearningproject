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

  it("updates the message character counter and validates optional field limits", () => {
    renderForm();

    const messageInput = screen.getByLabelText(/Pesan/i);
    expect(screen.getByText("0/1000")).toBeInTheDocument();

    fireEvent.change(messageInput, { target: { value: "Halo" } });
    expect(screen.getByText("4/1000")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Nama"), { target: { value: "Siti" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "siti@example.com" } });
    fireEvent.change(screen.getByLabelText(/Sekolah \/ Lembaga/i), {
      target: { value: "a".repeat(151) },
    });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/i }));

    expect(screen.getByLabelText(/Sekolah \/ Lembaga/i)).toHaveAttribute(
      "aria-describedby",
      "institution-error",
    );
    expect(screen.getByText("Nama sekolah maksimal 150 karakter.")).toBeInTheDocument();
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("submits trimmed values, renders confirmation, and allows resetting to send another message", async () => {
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

    fireEvent.click(screen.getByRole("button", { name: /Kirim pesan lain/i }));
    expect(screen.getByLabelText("Nama")).toHaveValue("");
    expect(screen.getByLabelText("Email")).toHaveValue("");
  });

  it("shows an error alert when the server reports failure or rejects", async () => {
    mockSend.mockResolvedValueOnce({ ok: false });
    renderForm();

    fireEvent.change(screen.getByLabelText("Nama"), { target: { value: "Siti Aisyah" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "siti@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Kirim/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Pesan belum terkirim. Silakan periksa koneksi Anda dan coba lagi.",
      );
    });

    mockSend.mockRejectedValueOnce(new Error("Network error"));
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "siti2@example.com" } });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Kirim/i }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });
  });
});
