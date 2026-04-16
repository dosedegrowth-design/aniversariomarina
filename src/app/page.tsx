import { Toaster } from 'sonner'
import PicnicHeader from '@/components/picnic-header'
import RSVPForm from '@/components/rsvp-form'

export default function Home() {
  return (
    <main className="min-h-screen bg-gingham">
      <Toaster position="top-center" richColors />

      <div className="max-w-md mx-auto px-5 py-8">
        {/* Main white card */}
        <div className="bg-white rounded-[30px] shadow-xl px-6 py-8 relative overflow-hidden">
          {/* Subtle decorative corner elements */}
          <div className="absolute top-3 left-3 text-xl opacity-60 animate-float-slow">🍉</div>
          <div className="absolute top-3 right-3 text-xl opacity-60 animate-float">🍓</div>
          <div className="absolute bottom-3 left-3 text-xl opacity-60 animate-float">🍓</div>
          <div className="absolute bottom-3 right-3 text-xl opacity-60 animate-float-slow">🍉</div>

          {/* Header with event info */}
          <PicnicHeader />

          {/* RSVP Form */}
          <RSVPForm />
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-picnic-brown-light/60 mt-6">
          Feito com 💗 para Marina
        </p>
      </div>
    </main>
  )
}
