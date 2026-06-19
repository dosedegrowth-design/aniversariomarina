"use client";

import { useState } from "react";
import { toast } from "sonner";
import AlbumHeader from "@/components/album-header";
import AlbumFooter from "@/components/album-footer";

export default function AlbumRastreioPage() {
  const [code, setCode] = useState("");
  const [found, setFound] = useState(false);

  const track = () => {
    if (code.trim().length < 6) {
      toast.error("Código inválido. Procure no e-mail de confirmação.");
      return;
    }
    setFound(true);
  };

  return (
    <main className="min-h-screen">
      <AlbumHeader />
      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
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
            placeholder="AB-000000"
            className="w-full rounded-lg border border-green-line bg-green-deep px-3 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-br-yellow focus:outline-none"
          />
          <button
            onClick={track}
            className="rounded-lg bg-br-yellow px-4 text-sm font-bold uppercase text-green-deep active:scale-95"
          >
            Rastrear
          </button>
        </div>

        {found && (
          <div className="mt-6 rounded-2xl border border-green-line bg-green-mid/40 p-5">
            <p className="text-[11px] uppercase tracking-widest text-br-yellow">
              Pedido {code.toUpperCase()}
            </p>
            <p className="font-display text-2xl tracking-wide text-cream">
              A caminho
            </p>
            <p className="mt-1 text-xs text-cream/65">
              Entrega em 5 a 10 dias úteis
            </p>
            <ul className="mt-5 space-y-3">
              {[
                { l: "Pedido recebido", done: true },
                { l: "Pagamento aprovado", done: true },
                { l: "Saiu do CD", done: false },
                { l: "Em trânsito", done: false },
                { l: "Entregue", done: false },
              ].map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                      s.done
                        ? "border-br-yellow bg-br-yellow text-green-deep"
                        : "border-green-line bg-green-deep text-cream/40"
                    }`}
                  >
                    {s.done ? "✓" : i + 1}
                  </span>
                  <span
                    className={`flex-1 border-b border-green-line/40 pb-3 text-sm ${
                      s.done ? "text-cream" : "text-cream/55"
                    }`}
                  >
                    {s.l}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <AlbumFooter />
    </main>
  );
}
