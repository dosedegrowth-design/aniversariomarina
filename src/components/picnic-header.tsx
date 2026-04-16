export default function PicnicHeader() {
  return (
    <div className="text-center space-y-4">
      {/* Decorative emojis top */}
      <div className="text-2xl space-x-2">
        <span className="animate-float inline-block">🍓</span>
        <span className="animate-float-slow inline-block">🌼</span>
        <span className="animate-float inline-block">🍉</span>
        <span className="animate-float-slow inline-block">🌼</span>
        <span className="animate-float inline-block">🍓</span>
      </div>

      {/* Invitation text */}
      <p className="text-picnic-brown text-base font-medium leading-relaxed">
        Voce esta convidado para<br />um momento muito especial!
      </p>

      {/* Name */}
      <div>
        <h1 className="font-display text-5xl text-picnic-red tracking-wide">
          Marina
        </h1>
        <p className="text-picnic-brown font-bold text-xl tracking-[0.3em] mt-1">
          4 ANOS
        </p>
      </div>

      {/* Description */}
      <p className="text-picnic-brown text-sm leading-relaxed max-w-[280px] mx-auto">
        A Marina vai completar 4 aninhos e queremos celebrar com um lindo
        piquenique cheio de alegria, brincadeiras e carinho.
      </p>

      {/* Divider */}
      <div className="flex items-center justify-center gap-2 py-1">
        <span className="text-lg">🍓</span>
        <div className="h-px w-16 bg-picnic-pink" />
        <span className="text-lg">🌼</span>
        <div className="h-px w-16 bg-picnic-pink" />
        <span className="text-lg">🍓</span>
      </div>

      {/* Event details card */}
      <div className="bg-picnic-pink-light/60 rounded-2xl p-4 space-y-2 inline-block">
        <p className="font-bold text-picnic-red text-lg tracking-wide">
          19 DE ABRIL DE 2026 AS 10H
        </p>
        <p className="text-picnic-brown text-sm font-medium">
          Venha aproveitar essa manha<br />encantadora com a gente!
        </p>
      </div>

      {/* Esperamos por voce */}
      <p className="font-display text-2xl text-picnic-green-dark">
        Esperamos por voce!!
      </p>

      {/* Location */}
      <div className="text-picnic-brown text-sm space-y-0.5">
        <p className="font-semibold">Av. Aparecida do Rio Negro, 435</p>
        <p className="font-semibold">Spazio Bosque Maia</p>
      </div>

      {/* Bottom decorative emojis */}
      <div className="text-2xl space-x-2">
        <span className="animate-float-slow inline-block">🍉</span>
        <span className="animate-float inline-block">🌼</span>
        <span className="animate-float-slow inline-block">🍓</span>
        <span className="animate-float inline-block">🌼</span>
        <span className="animate-float-slow inline-block">🍉</span>
      </div>
    </div>
  );
}
