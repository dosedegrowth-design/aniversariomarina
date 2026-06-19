import Link from "next/link";
import AlbumHeader from "@/components/album-header";
import AlbumFooter from "@/components/album-footer";

export default function AlbumTrocasPage() {
  return (
    <main className="min-h-screen">
      <AlbumHeader />
      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-br-yellow">
          Política
        </p>
        <h1 className="mt-1 font-display text-4xl tracking-wide text-cream">
          Trocas e devoluções
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-cream/80">
          Comprou e algo não bateu? A gente resolve rápido.
        </p>

        <section className="mt-6 space-y-3">
          <Card
            title="7 dias pra trocar"
            text="A partir do recebimento, você tem 7 dias corridos pra solicitar troca ou devolução."
          />
          <Card
            title="Produto lacrado"
            text="Álbuns e envelopes de figurinhas precisam voltar lacrados, sem uso. Envelopes abertos não têm direito a troca."
          />
          <Card
            title="Reembolso"
            text="Após conferência, devolvemos 100% pela mesma forma de pagamento em até 5 dias úteis."
          />
        </section>

        <div className="mt-8 rounded-2xl border border-br-yellow/40 bg-gradient-to-br from-green-mid to-green-deep p-5">
          <p className="text-[11px] uppercase tracking-widest text-br-yellow">
            Como solicitar
          </p>
          <p className="mt-2 text-sm text-cream/85">
            Fala com a gente em{" "}
            <Link className="underline text-br-yellow" href="/album/contato">
              contato
            </Link>{" "}
            com o número do pedido que a gente te orienta.
          </p>
        </div>
      </div>
      <AlbumFooter />
    </main>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-green-line bg-green-mid/40 p-4">
      <p className="font-display text-lg tracking-wide text-br-yellow">{title}</p>
      <p className="mt-1 text-sm text-cream/85">{text}</p>
    </div>
  );
}
