'use client'

interface SuccessScreenProps {
  name: string
  numPeople: number
  status: 'confirmed' | 'declined'
}

export default function SuccessScreen({ name, numPeople, status }: SuccessScreenProps) {
  if (status === 'confirmed') {
    return (
      <div className="text-center space-y-4 py-8">
        {/* Celebration emojis */}
        <div className="text-4xl animate-pulse-soft">🎉🍉🌸</div>

        <h2 className="font-display text-3xl text-picnic-green-dark">
          Oba! Que alegria!
        </h2>

        <p className="text-picnic-brown text-lg font-medium">
          Obrigado, <span className="font-bold">{name}</span>!
        </p>

        <p className="text-picnic-brown text-base">
          Estamos ansiosos para te ver<br />
          no piquenique da Marina!
        </p>

        <div className="bg-picnic-green-light/60 rounded-2xl p-4 inline-block">
          <p className="text-picnic-green-dark font-bold text-lg">
            {numPeople} {numPeople === 1 ? 'pessoa confirmada' : 'pessoas confirmadas'} ✓
          </p>
        </div>

        <div className="pt-4 space-y-2 text-sm text-picnic-brown">
          <p className="font-semibold">📅 19 de Abril de 2026 as 10h</p>
          <p>📍 Av. Aparecida do Rio Negro, 435</p>
          <p>Spazio Bosque Maia</p>
        </div>

        {/* Decorative bottom */}
        <div className="text-2xl pt-4 space-x-2">
          <span className="animate-float inline-block">🍓</span>
          <span className="animate-float-slow inline-block">🌼</span>
          <span className="animate-float inline-block">🍉</span>
          <span className="animate-float-slow inline-block">🌼</span>
          <span className="animate-float inline-block">🍓</span>
        </div>
      </div>
    )
  }

  return (
    <div className="text-center space-y-4 py-8">
      <div className="text-4xl">😢💗</div>

      <h2 className="font-display text-3xl text-picnic-pink-dark">
        Que pena!
      </h2>

      <p className="text-picnic-brown text-lg font-medium">
        Sentiremos sua falta, <span className="font-bold">{name}</span>!
      </p>

      <p className="text-picnic-brown text-base">
        Esperamos te ver na proxima! 🌸
      </p>

      {/* Decorative bottom */}
      <div className="text-2xl pt-4 space-x-2">
        <span className="animate-float-slow inline-block">🌼</span>
        <span className="animate-float inline-block">🌿</span>
        <span className="animate-float-slow inline-block">🌼</span>
      </div>
    </div>
  )
}
