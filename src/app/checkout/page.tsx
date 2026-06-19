"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Header from "@/components/header";
import { useCart } from "@/lib/cart";
import { priceFmt, pixPrice, COUPON_CODE, COUPON_RATE } from "@/lib/products";

type Step = "identificacao" | "entrega" | "pagamento";
type PaymentMethod = "pix" | "cartao" | "boleto";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const [step, setStep] = useState<Step>("identificacao");
  const [payment, setPayment] = useState<PaymentMethod>("pix");
  const [paymentError, setPaymentError] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    cep: "",
    address: "",
    number: "",
    complement: "",
    city: "",
    state: "",
  });

  const couponDiscount = couponApplied ? subtotal * COUPON_RATE : 0;
  const afterCoupon = subtotal - couponDiscount;
  const total = payment === "pix" ? pixPrice(afterCoupon) : afterCoupon;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === COUPON_CODE) {
      setCouponApplied(true);
      toast.success("Cupom aplicado!", {
        description: `-10% off · cupom ${COUPON_CODE}`,
      });
    } else {
      toast.error("Cupom inválido");
    }
  };

  if (items.length === 0 && !processing) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-md px-5 py-10 text-center">
          <h1 className="font-display text-3xl tracking-wide text-cream">
            Sua sacola está vazia
          </h1>
          <Link
            href="/"
            className="mt-5 inline-block rounded-xl bg-gold px-6 py-3 font-bold uppercase tracking-wider text-green-deep"
          >
            Ver camisas
          </Link>
        </div>
      </main>
    );
  }

  const advance = () => {
    if (step === "identificacao") {
      if (!form.name || !form.email || !form.phone) {
        toast.error("Preencha nome, e-mail e telefone");
        return;
      }
      setStep("entrega");
    } else if (step === "entrega") {
      if (!form.cep || !form.address || !form.number || !form.city || !form.state) {
        toast.error("Preencha o endereço completo");
        return;
      }
      setStep("pagamento");
    }
  };

  const pay = async () => {
    setProcessing(true);
    setPaymentError(false);
    // PLACEHOLDER: Mercado Pago integration plugs in here.
    await new Promise((r) => setTimeout(r, 1400));
    const ok = Math.random() > 0.15;
    setProcessing(false);
    if (!ok) {
      setPaymentError(true);
      return;
    }
    clear();
    router.push("/checkout/sucesso");
  };

  return (
    <main className="min-h-screen pb-10">
      <Header />

      <div className="mx-auto max-w-md px-5 py-6">
        <Stepper step={step} />

        {step === "identificacao" && (
          <section className="mt-6 space-y-3">
            <Field
              label="Nome completo"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              placeholder="Como aparece no documento"
            />
            <Field
              label="E-mail"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="voce@email.com"
              type="email"
            />
            <Field
              label="WhatsApp"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
              placeholder="(00) 00000-0000"
              inputMode="numeric"
            />
            <NextButton onClick={advance}>Continuar</NextButton>
          </section>
        )}

        {step === "entrega" && (
          <section className="mt-6 space-y-3">
            <Field
              label="CEP"
              value={form.cep}
              onChange={(v) => setForm({ ...form, cep: v })}
              placeholder="00000-000"
              inputMode="numeric"
            />
            <Field
              label="Endereço"
              value={form.address}
              onChange={(v) => setForm({ ...form, address: v })}
              placeholder="Rua, avenida..."
            />
            <div className="grid grid-cols-2 gap-3">
              <Field
                label="Número"
                value={form.number}
                onChange={(v) => setForm({ ...form, number: v })}
                placeholder="123"
                inputMode="numeric"
              />
              <Field
                label="Complemento"
                value={form.complement}
                onChange={(v) => setForm({ ...form, complement: v })}
                placeholder="Apto, casa..."
              />
            </div>
            <div className="grid grid-cols-[1fr_80px] gap-3">
              <Field
                label="Cidade"
                value={form.city}
                onChange={(v) => setForm({ ...form, city: v })}
                placeholder="Sua cidade"
              />
              <Field
                label="UF"
                value={form.state}
                onChange={(v) => setForm({ ...form, state: v.toUpperCase().slice(0, 2) })}
                placeholder="SP"
              />
            </div>
            <NextButton onClick={advance}>Ir para pagamento</NextButton>
            <button
              onClick={() => setStep("identificacao")}
              className="w-full py-2 text-center text-xs uppercase tracking-widest text-cream/60 underline"
            >
              voltar
            </button>
          </section>
        )}

        {step === "pagamento" && (
          <section className="mt-6 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
              Forma de pagamento
            </p>
            <div className="grid grid-cols-3 gap-2">
              <PayOption
                active={payment === "pix"}
                onClick={() => setPayment("pix")}
                title="PIX"
                sub="-10%"
              />
              <PayOption
                active={payment === "cartao"}
                onClick={() => setPayment("cartao")}
                title="Cartão"
                sub="até 12x"
              />
              <PayOption
                active={payment === "boleto"}
                onClick={() => setPayment("boleto")}
                title="Boleto"
                sub="3 dias"
              />
            </div>

            {/* Coupon */}
            <div className="rounded-2xl border border-green-line bg-green-mid/40 p-3">
              {couponApplied ? (
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-gold-soft">
                      Cupom aplicado
                    </p>
                    <p className="font-display text-lg tracking-[0.2em] text-gold">
                      {COUPON_CODE}
                    </p>
                  </div>
                  <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase text-green-deep">
                    -10% off
                  </span>
                </div>
              ) : (
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-gold-soft">
                    Tem cupom?
                  </p>
                  <div className="mt-2 flex gap-2">
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Digite seu cupom"
                      className="w-full rounded-lg border border-green-line bg-green-deep px-3 py-2.5 text-sm uppercase tracking-widest text-cream placeholder:normal-case placeholder:text-cream/40 placeholder:tracking-normal focus:border-gold focus:outline-none"
                    />
                    <button
                      onClick={applyCoupon}
                      className="rounded-lg bg-cream px-4 text-sm font-bold uppercase text-green-deep active:scale-95"
                    >
                      Aplicar
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-2 rounded-2xl border border-green-line bg-green-mid/40 p-4">
              <div className="flex items-center justify-between">
                <span className="text-cream/70">Subtotal</span>
                <span className="text-cream">{priceFmt(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-cream/70">Frete</span>
                <span className="font-bold text-gold">Grátis</span>
              </div>
              {couponApplied && (
                <div className="flex items-center justify-between">
                  <span className="text-cream/70">Cupom {COUPON_CODE}</span>
                  <span className="text-gold">-{priceFmt(couponDiscount)}</span>
                </div>
              )}
              {payment === "pix" && (
                <div className="flex items-center justify-between">
                  <span className="text-cream/70">Desconto PIX</span>
                  <span className="text-gold">
                    -{priceFmt(afterCoupon - pixPrice(afterCoupon))}
                  </span>
                </div>
              )}
              <div className="my-3 border-t border-green-line/70" />
              <div className="flex items-end justify-between">
                <span className="text-cream/70">Total</span>
                <span className="font-display text-3xl text-cream text-shadow-gold">
                  {priceFmt(total)}
                </span>
              </div>
            </div>

            {paymentError && <PaymentErrorBox onRetry={pay} />}

            <button
              onClick={pay}
              disabled={processing}
              className="mt-2 flex w-full items-center justify-center rounded-xl bg-gold py-4 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99] disabled:opacity-60"
            >
              {processing ? "Processando..." : `Pagar ${priceFmt(total)}`}
            </button>
            <button
              onClick={() => setStep("entrega")}
              className="w-full py-2 text-center text-xs uppercase tracking-widest text-cream/60 underline"
            >
              voltar
            </button>

            <p className="mt-2 text-center text-[11px] text-cream/55">
              🔒 Pagamento processado por Mercado Pago · ambiente criptografado
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

function Stepper({ step }: { step: Step }) {
  const steps: { id: Step; label: string }[] = [
    { id: "identificacao", label: "Você" },
    { id: "entrega", label: "Entrega" },
    { id: "pagamento", label: "Pagamento" },
  ];
  const idx = steps.findIndex((s) => s.id === step);
  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => (
        <div key={s.id} className="flex flex-1 items-center gap-2">
          <div
            className={`flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-bold ${
              i <= idx
                ? "border-gold bg-gold text-green-deep"
                : "border-green-line bg-green-mid text-cream/60"
            }`}
          >
            {i + 1}
          </div>
          <span
            className={`text-[11px] uppercase tracking-widest ${
              i <= idx ? "text-cream" : "text-cream/50"
            }`}
          >
            {s.label}
          </span>
          {i < steps.length - 1 && (
            <div
              className={`h-px flex-1 ${
                i < idx ? "bg-gold" : "bg-green-line"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  inputMode?: "text" | "numeric" | "email" | "tel";
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
        {label}
      </span>
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-green-line bg-green-deep px-3 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
      />
    </label>
  );
}

function NextButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="mt-2 w-full rounded-xl bg-gold py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
    >
      {children}
    </button>
  );
}

function PayOption({
  active,
  onClick,
  title,
  sub,
}: {
  active: boolean;
  onClick: () => void;
  title: string;
  sub: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border p-3 text-left transition ${
        active
          ? "border-gold bg-gold/10"
          : "border-green-line bg-green-mid/50"
      }`}
    >
      <p
        className={`font-display text-lg tracking-wide ${
          active ? "text-gold" : "text-cream"
        }`}
      >
        {title}
      </p>
      <p className="text-[10px] uppercase tracking-widest text-cream/65">
        {sub}
      </p>
    </button>
  );
}

function PaymentErrorBox({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-2xl border border-red-accent/60 bg-red-accent/15 p-4">
      <p className="font-display text-lg text-cream">
        Não conseguimos processar
      </p>
      <p className="mt-1 text-sm text-cream/85">
        Pode ser uma instabilidade momentânea. Tente novamente ou use outra
        forma de pagamento.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          onClick={onRetry}
          className="rounded-lg bg-cream py-2.5 text-sm font-bold text-green-deep active:scale-95"
        >
          Tentar novamente
        </button>
        <a
          href="https://wa.me/5500000000000?text=Oi%21+Tive+problema+no+pagamento+da+Veste+Copa"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-cream/40 py-2.5 text-center text-sm font-bold text-cream"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  );
}
