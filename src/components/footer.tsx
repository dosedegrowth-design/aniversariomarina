export default function Footer() {
  return (
    <footer className="mt-16 border-t border-green-line bg-green-deep/70">
      <div className="mx-auto max-w-md px-5 py-10 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl tracking-wider text-gold">VESTE</span>
          <span className="rounded-sm bg-red-accent px-1.5 py-0.5 font-display text-xl tracking-wider text-cream">
            COPA
          </span>
        </div>
        <p className="mt-3 text-cream/70">
          A camisa que carrega a história. Curadoria, autenticidade e entrega rápida pra todo o Brasil.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-gold">Loja</p>
            <ul className="mt-3 space-y-2 text-cream/80">
              <li>Camisas Atuais</li>
              <li>Retrô</li>
              <li>Edições Especiais</li>
              <li>Infantil (em breve)</li>
            </ul>
          </div>
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-gold">Ajuda</p>
            <ul className="mt-3 space-y-2 text-cream/80">
              <li>Trocas & devoluções</li>
              <li>Rastrear pedido</li>
              <li>Autenticidade</li>
              <li>Fale com a gente</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-green-line bg-green-mid/50 p-4">
          <p className="text-xs uppercase tracking-widest text-gold-soft">Pagamento seguro</p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-cream/80">
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">PIX -10%</span>
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">12x sem juros</span>
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">Mercado Pago</span>
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">Boleto</span>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} Veste Copa · Esta é uma loja independente, não vinculada à CBF ou Nike.
        </p>
      </div>
    </footer>
  );
}
