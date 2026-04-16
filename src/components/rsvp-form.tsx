'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import SuccessScreen from './success-screen'

export default function RSVPForm() {
  const [name, setName] = useState('')
  const [numPeople, setNumPeople] = useState(1)
  const [status, setStatus] = useState<'confirmed' | 'declined' | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      toast.error('Por favor, digite seu nome')
      return
    }
    if (!status) {
      toast.error('Por favor, selecione se vai ou nao')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          num_people: numPeople,
          status,
        }),
      })

      if (!res.ok) {
        throw new Error('Erro ao enviar')
      }

      setIsSubmitted(true)
    } catch {
      toast.error('Ops! Algo deu errado. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return <SuccessScreen name={name} numPeople={numPeople} status={status!} />
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 mt-6">
      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-picnic-pink" />
        <span className="text-picnic-pink-dark font-semibold text-sm">
          Confirme sua presenca
        </span>
        <div className="h-px flex-1 bg-picnic-pink" />
      </div>

      {/* Name input */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-picnic-brown mb-2">
          Seu nome
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome completo"
          className="w-full h-12 px-4 rounded-xl border-2 border-picnic-pink/50 bg-white text-picnic-brown placeholder:text-picnic-brown-light/50 focus:outline-none focus:border-picnic-pink focus:ring-2 focus:ring-picnic-pink/20 transition-all text-base"
        />
      </div>

      {/* Number of people stepper */}
      <div>
        <label className="block text-sm font-semibold text-picnic-brown mb-2">
          Numero de pessoas
        </label>
        <div className="flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setNumPeople(Math.max(1, numPeople - 1))}
            className="w-12 h-12 rounded-full bg-picnic-pink-light text-picnic-pink-dark text-2xl font-bold flex items-center justify-center hover:bg-picnic-pink transition-colors active:scale-95"
          >
            -
          </button>
          <span className="text-3xl font-bold text-picnic-brown w-12 text-center">
            {numPeople}
          </span>
          <button
            type="button"
            onClick={() => setNumPeople(Math.min(20, numPeople + 1))}
            className="w-12 h-12 rounded-full bg-picnic-pink-light text-picnic-pink-dark text-2xl font-bold flex items-center justify-center hover:bg-picnic-pink transition-colors active:scale-95"
          >
            +
          </button>
        </div>
      </div>

      {/* Status selection - two big cards */}
      <div>
        <label className="block text-sm font-semibold text-picnic-brown mb-3">
          Voce vai?
        </label>
        <div className="grid grid-cols-2 gap-3">
          {/* Confirmed button */}
          <button
            type="button"
            onClick={() => setStatus('confirmed')}
            className={`p-4 rounded-2xl border-2 transition-all text-center active:scale-95 ${
              status === 'confirmed'
                ? 'border-picnic-green bg-picnic-green-light shadow-md scale-[1.02]'
                : 'border-picnic-green/30 bg-white hover:border-picnic-green/60'
            }`}
          >
            <span className="text-3xl block mb-1">🎉</span>
            <span className={`font-bold text-sm block ${
              status === 'confirmed' ? 'text-picnic-green-dark' : 'text-picnic-brown'
            }`}>
              Vou com certeza!
            </span>
          </button>

          {/* Declined button */}
          <button
            type="button"
            onClick={() => setStatus('declined')}
            className={`p-4 rounded-2xl border-2 transition-all text-center active:scale-95 ${
              status === 'declined'
                ? 'border-picnic-red-light bg-red-50 shadow-md scale-[1.02]'
                : 'border-picnic-red-light/30 bg-white hover:border-picnic-red-light/60'
            }`}
          >
            <span className="text-3xl block mb-1">😢</span>
            <span className={`font-bold text-sm block ${
              status === 'declined' ? 'text-picnic-red' : 'text-picnic-brown'
            }`}>
              Nao vou conseguir
            </span>
          </button>
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-14 bg-picnic-green text-white font-bold text-lg rounded-2xl hover:bg-picnic-green-dark transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-picnic-green/30"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Enviando...
          </span>
        ) : (
          '🌸 Confirmar Presenca'
        )}
      </button>
    </form>
  )
}
