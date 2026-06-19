import Link from "next/link";
import Header from "@/components/header";

export default function CheckoutSuccess() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-md px-5 py-12 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold bg-gold/10">
          <span className="font-display text-4xl text-gold">✓</span>
        </div>
        <h1 className="mt-6 font-display text-4xl leading-tight tracking-wide text-cream">
          Pedido confirmado.
          <br />
          <span className="text-gold">Bem-vindo ao time.</span>
        </h1>
        <p className="mt-3 text-sm text-cream/75">
          Mandamos os detalhes pro seu e-mail. Em até 72h sua camisa sai do
          nosso centro de distribuição.
        </p>

        <div className="mt-8 rounded-2xl border border-green-line bg-green-mid/40 p-5 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Próximos passos
          </p>
          <ul className="mt-3 space-y-3 text-sm text-cream/85">
            <li>
              <span className="text-gold">1.</span> Você vai receber um e-mail
              com o resumo do pedido.
            </li>
            <li>
              <span className="text-gold">2.</span> O código de rastreio chega
              assim que despachar.
            </li>
            <li>
              <span className="text-gold">3.</span> Tire foto vestindo e marca a
              gente — repostamos as melhores.
            </li>
          </ul>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-gold py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
        >
          Voltar à loja
        </Link>
      </div>
    </main>
  );
}
