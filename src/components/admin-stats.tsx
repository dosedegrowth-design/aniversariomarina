import { RSVP } from '@/lib/types'

interface AdminStatsProps {
  rsvps: RSVP[]
}

export default function AdminStats({ rsvps }: AdminStatsProps) {
  const confirmed = rsvps.filter((r) => r.status === 'confirmed')
  const declined = rsvps.filter((r) => r.status === 'declined')
  const totalPeopleConfirmed = confirmed.reduce((acc, r) => acc + r.num_people, 0)
  const totalPeopleDeclined = declined.reduce((acc, r) => acc + r.num_people, 0)

  return (
    <div className="grid grid-cols-3 gap-3">
      {/* Confirmed */}
      <div className="bg-picnic-green-light rounded-2xl p-4 text-center">
        <p className="text-3xl font-bold text-picnic-green-dark">{totalPeopleConfirmed}</p>
        <p className="text-xs font-semibold text-picnic-green-dark mt-1">Confirmados</p>
        <p className="text-xs text-picnic-green-dark/70">{confirmed.length} respostas</p>
      </div>

      {/* Declined */}
      <div className="bg-red-50 rounded-2xl p-4 text-center">
        <p className="text-3xl font-bold text-picnic-red">{totalPeopleDeclined}</p>
        <p className="text-xs font-semibold text-picnic-red mt-1">Recusados</p>
        <p className="text-xs text-picnic-red/70">{declined.length} respostas</p>
      </div>

      {/* Total */}
      <div className="bg-picnic-yellow-light rounded-2xl p-4 text-center">
        <p className="text-3xl font-bold text-picnic-brown">{rsvps.length}</p>
        <p className="text-xs font-semibold text-picnic-brown mt-1">Total</p>
        <p className="text-xs text-picnic-brown/70">respostas</p>
      </div>
    </div>
  )
}
