"use client";

import { useState } from "react";
import { toast } from "sonner";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function RastreioPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<null | {
    code: string;
    status: string;
    eta: string;
    steps: { label: string; date: string; done: boolean }[];
  }>(null);

  const track = () => {
    const clean = code.trim().toUpperCase();
    if (clean.length < 6) {
      toast.error("Código inválido. Procure no e-mail de confirmação.");
      return;
    }
    setResult({
      code: clean,
      status: "A caminho",
      eta: "Chega em 7 a 10 dias úteis",
      steps: [
        { label: "Pedido recebido", date: "Hoje", done: true },
        { label: "Pagamento aprovado", date: "Hoje", done: true },
        { label: "Saiu do nosso CD", date: "Em até 72h", done: false },
        { label: "Em trânsito", date: "Em breve", done: false },
        { label: "Entregue", date: "7 a 10 dias úteis", done: false },
      ],
    });
  };

  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
          Acompanhe seu pedido
        </p>
        <h1 className="mt-1 font-display text-4xl tracking-wide text-cream">
          Rastrear pedido
        </h1>
        <p className="mt-2 text-sm text-cream/75">
          Digite o código do pedido que mandamos no seu e-mail.
        </p>

        <div className="mt-5 flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="VC-000000"
            className="w-full rounded-lg border border-green-line bg-green-deep px-3 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
          />
          <button
            onClick={track}
            className="rounded-lg bg-gold px-4 text-sm font-bold uppercase text-green-deep active:scale-95"
          >
            Rastrear
          </button>
        </div>

        {result && (
          <div className="mt-6 rounded-2xl border border-green-line bg-green-mid/40 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-gold-soft">
                  Pedido {result.code}
                </p>
                <p className="font-display text-2xl tracking-wide text-cream">
                  {result.status}
                </p>
              </div>
              <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase text-green-deep">
                Frete grátis
              </span>
            </div>
            <p className="mt-1 text-xs text-cream/65">{result.eta}</p>

            <ul className="mt-5 space-y-3">
              {result.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                      s.done
                        ? "border-gold bg-gold text-green-deep"
                        : "border-green-line bg-green-deep text-cream/40"
                    }`}
                  >
                    {s.done ? "✓" : i + 1}
                  </span>
                  <div className="flex-1 border-b border-green-line/40 pb-3">
                    <p
                      className={`text-sm ${
                        s.done ? "text-cream" : "text-cream/55"
                      }`}
                    >
                      {s.label}
                    </p>
                    <p className="text-[11px] text-cream/55">{s.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-green-line bg-green-mid/40 p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Não achou seu código?
          </p>
          <p className="mt-1 text-sm text-cream/80">
            Procure no e-mail que mandamos logo depois da compra (assunto:
            &ldquo;Pedido confirmado · Veste Copa&rdquo;). Se mesmo assim não
            encontrar, fala com a gente em{" "}
            <a className="underline text-gold" href="/contato">
              /contato
            </a>
            .
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
