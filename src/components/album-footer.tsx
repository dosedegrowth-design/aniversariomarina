export default function AlbumFooter() {
  return (
    <footer className="mt-12 border-t border-green-line bg-green-deep/70">
      <div className="mx-auto max-w-md px-5 py-10 text-sm">
        <div className="flex items-center gap-1.5">
          <span className="font-display text-2xl leading-none tracking-wider text-br-yellow">
            ÁLBUM
          </span>
          <span className="rounded-sm bg-br-yellow px-1.5 py-0.5 font-display text-xl leading-none tracking-wider text-green-deep">
            2026
          </span>
        </div>
        <p className="mt-3 text-cream/70">
          Álbum oficial, figurinhas Panini e tudo pra família torcer junto. Sua
          Copa começa aqui.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-br-yellow">
              Produtos
            </p>
            <ul className="mt-3 space-y-2 text-cream/80">
              <li>Álbuns</li>
              <li>Figurinhas</li>
              <li>Decoração</li>
              <li>Acessórios</li>
            </ul>
          </div>
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-br-yellow">
              Ajuda
            </p>
            <ul className="mt-3 space-y-2 text-cream/80">
              <li>Trocas & devoluções</li>
              <li>Rastrear pedido</li>
              <li>Contato</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-green-line bg-green-mid/50 p-4">
          <p className="text-xs uppercase tracking-widest text-br-yellow">
            Pagamento seguro
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-cream/80">
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">
              PIX -10%
            </span>
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">
              12x sem juros
            </span>
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">
              Mercado Pago
            </span>
            <span className="rounded-md border border-green-line bg-green-deep px-2 py-1">
              Boleto
            </span>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} Álbum 2026 · Loja independente, não
          vinculada à Panini ou FIFA.
        </p>
      </div>
    </footer>
  );
}
