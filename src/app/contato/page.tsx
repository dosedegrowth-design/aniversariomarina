"use client";

import { useState } from "react";
import { toast } from "sonner";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function ContatoPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    order: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!form.name || !form.email || !form.message) {
      toast.error("Preencha nome, e-mail e mensagem");
      return;
    }
    setSent(true);
  };

  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
          A gente responde rápido
        </p>
        <h1 className="mt-1 font-display text-4xl tracking-wide text-cream">
          Fala com a gente
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-cream/80">
          Dúvida sobre tamanho, pedido ou autenticidade? Manda aqui que a gente
          responde em até 24h úteis.
        </p>

        {sent ? (
          <div className="mt-6 rounded-2xl border border-gold/40 bg-gradient-to-br from-green-mid to-green-deep p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl text-green-deep">
              ✓
            </div>
            <p className="mt-3 font-display text-2xl tracking-wide text-cream">
              Mensagem enviada!
            </p>
            <p className="mt-1 text-sm text-cream/75">
              A gente te responde em até 24h úteis no e-mail informado.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            <Field
              label="Nome"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              placeholder="Como te chamamos"
            />
            <Field
              label="E-mail"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="voce@email.com"
            />
            <Field
              label="Nº do pedido (se já comprou)"
              value={form.order}
              onChange={(v) => setForm({ ...form, order: v })}
              placeholder="VC-000000"
            />
            <label className="block">
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
                Sua mensagem
              </span>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                placeholder="Conta pra gente"
                className="mt-1 w-full rounded-lg border border-green-line bg-green-deep px-3 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
              />
            </label>
            <button
              onClick={submit}
              className="w-full rounded-xl bg-gold py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
            >
              Enviar mensagem
            </button>
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-2">
          <Info t="Horário" s="seg–sex · 9h–18h" />
          <Info t="Resposta" s="até 24h úteis" />
        </div>
      </div>
      <Footer />
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-green-line bg-green-deep px-3 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
      />
    </label>
  );
}

function Info({ t, s }: { t: string; s: string }) {
  return (
    <div className="rounded-xl border border-green-line bg-green-mid/40 p-3 text-center">
      <p className="font-display text-base text-gold">{t}</p>
      <p className="text-[11px] text-cream/65">{s}</p>
    </div>
  );
}
