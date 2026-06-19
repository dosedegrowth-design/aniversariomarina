import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function TrocasPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-md px-5 py-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
          Política
        </p>
        <h1 className="mt-1 font-display text-4xl tracking-wide text-cream">
          Trocas e devoluções
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-cream/80">
          A gente quer você feliz com a camisa. Se algo não bateu, troca é
          tranquila.
        </p>

        <section className="mt-6 space-y-3">
          <Card
            title="7 dias pra desistir"
            text="Recebeu, não gostou? Você tem 7 dias corridos a partir do recebimento pra solicitar troca ou devolução, sem precisar justificar."
          />
          <Card
            title="Frete da troca por nossa conta"
            text="Geramos a etiqueta de postagem reversa e mandamos pro seu e-mail. Você só leva no correio."
          />
          <Card
            title="Tamanho diferente?"
            text="Manda pra gente que enviamos o tamanho certo sem custo. Sujeito a estoque."
          />
          <Card
            title="Devolução do valor"
            text="Após receber a peça e confirmar que tá novinha (etiqueta, sem uso, sem cheiro), devolvemos 100% pela mesma forma de pagamento em até 5 dias úteis."
          />
        </section>

        <section className="mt-8">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-soft">
            Como solicitar
          </p>
          <ol className="mt-3 space-y-2 text-sm text-cream/85">
            <li>
              <span className="text-gold">1.</span> Fala com a gente em{" "}
              <Link className="underline text-gold" href="/contato">
                /contato
              </Link>
              .
            </li>
            <li>
              <span className="text-gold">2.</span> A gente envia a etiqueta de
              postagem pelo seu e-mail.
            </li>
            <li>
              <span className="text-gold">3.</span> Você posta no correio (sem
              custo).
            </li>
            <li>
              <span className="text-gold">4.</span> Recebemos, conferimos e
              processamos sua troca ou devolução em até 5 dias úteis.
            </li>
          </ol>
        </section>

        <div className="mt-8 rounded-2xl border border-gold/40 bg-gradient-to-br from-green-mid to-green-deep p-5">
          <p className="text-[11px] uppercase tracking-widest text-gold-soft">
            Importante
          </p>
          <p className="mt-2 text-sm text-cream/85">
            A camisa precisa voltar como saiu: com etiqueta, sem uso e sem
            cheiro de perfume / cigarro / etc. Personalizações com nome ou
            número não têm direito a troca (a peça é só sua).
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-green-line bg-green-mid/40 p-4">
      <p className="font-display text-lg tracking-wide text-gold">{title}</p>
      <p className="mt-1 text-sm text-cream/85">{text}</p>
    </div>
  );
}
