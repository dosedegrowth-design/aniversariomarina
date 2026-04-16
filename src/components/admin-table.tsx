'use client'

import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import { RSVP } from '@/lib/types'
import AdminStats from './admin-stats'

export default function AdminTable() {
  const [rsvps, setRsvps] = useState<RSVP[]>([])
  const [loading, setLoading] = useState(true)

  const fetchRsvps = useCallback(async () => {
    try {
      const res = await fetch('/api/rsvp')
      if (!res.ok) throw new Error('Erro ao carregar')
      const data = await res.json()
      setRsvps(data)
    } catch {
      toast.error('Erro ao carregar lista de convidados')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRsvps()
  }, [fetchRsvps])

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Remover "${name}" da lista?`)) return

    try {
      const res = await fetch(`/api/rsvp/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erro ao deletar')
      setRsvps((prev) => prev.filter((r) => r.id !== id))
      toast.success(`"${name}" removido da lista`)
    } catch {
      toast.error('Erro ao remover convidado')
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin h-8 w-8 border-4 border-picnic-pink border-t-transparent rounded-full mx-auto" />
        <p className="text-picnic-brown mt-4">Carregando...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <AdminStats rsvps={rsvps} />

      {/* Export button */}
      <a
        href="/api/export"
        download
        className="flex items-center justify-center gap-2 w-full h-12 bg-picnic-green text-white font-bold rounded-xl hover:bg-picnic-green-dark transition-colors active:scale-[0.98]"
      >
        📥 Baixar Lista CSV
      </a>

      {/* RSVP List */}
      {rsvps.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">🌼</p>
          <p className="text-picnic-brown font-medium">Nenhuma confirmacao ainda</p>
          <p className="text-picnic-brown-light text-sm">As confirmacoes aparecerao aqui</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rsvps.map((rsvp) => (
            <div
              key={rsvp.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-picnic-pink/20 flex items-center justify-between gap-3"
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-picnic-brown truncate">{rsvp.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      rsvp.status === 'confirmed'
                        ? 'bg-picnic-green-light text-picnic-green-dark'
                        : 'bg-red-50 text-picnic-red'
                    }`}
                  >
                    {rsvp.status === 'confirmed' ? '✓ Confirmado' : '✗ Recusado'}
                  </span>
                  <span className="text-xs text-picnic-brown-light">
                    {rsvp.num_people} {rsvp.num_people === 1 ? 'pessoa' : 'pessoas'}
                  </span>
                </div>
                <p className="text-xs text-picnic-brown-light/70 mt-1">
                  {new Date(rsvp.created_at).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <button
                onClick={() => handleDelete(rsvp.id, rsvp.name)}
                className="text-picnic-red/50 hover:text-picnic-red transition-colors p-2 rounded-lg hover:bg-red-50 flex-shrink-0"
                title="Remover"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
