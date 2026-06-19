import Link from "next/link";
import AlbumHeader from "@/components/album-header";

export default function AlbumCheckoutSuccess() {
  return (
    <main className="min-h-screen">
      <AlbumHeader />
      <div className="mx-auto max-w-md px-5 py-12 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-br-yellow bg-br-yellow/10">
          <span className="font-display text-4xl text-br-yellow">✓</span>
        </div>
        <h1 className="mt-6 font-display text-4xl leading-tight tracking-wide text-cream">
          Pedido confirmado.
          <br />
          <span className="text-br-yellow">Bora colar a Copa.</span>
        </h1>
        <p className="mt-3 text-sm text-cream/75">
          Mandamos os detalhes pro seu e-mail. Em até 72h o pedido sai do nosso
          centro de distribuição.
        </p>

        <div className="mt-8 rounded-2xl border border-green-line bg-green-mid/40 p-5 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
            Próximos passos
          </p>
          <ul className="mt-3 space-y-3 text-sm text-cream/85">
            <li>
              <span className="text-br-yellow">1.</span> Você vai receber um
              e-mail com o resumo do pedido.
            </li>
            <li>
              <span className="text-br-yellow">2.</span> O código de rastreio
              chega assim que despachar.
            </li>
            <li>
              <span className="text-br-yellow">3.</span> Quando chegar, abre com
              a família e começa a colar.
            </li>
          </ul>
        </div>

        <Link
          href="/album"
          className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-br-yellow py-3.5 font-bold uppercase tracking-wider text-green-deep active:scale-[0.99]"
        >
          Voltar à loja
        </Link>
      </div>
    </main>
  );
}
