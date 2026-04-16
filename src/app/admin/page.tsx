import { Toaster } from 'sonner'
import AdminTable from '@/components/admin-table'

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-picnic-cream">
      <Toaster position="top-center" richColors />

      <div className="max-w-2xl mx-auto px-5 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl text-picnic-red">
            Piquenique da Marina
          </h1>
          <p className="text-picnic-brown font-semibold mt-1">
            🌼 Painel de Convidados 🌼
          </p>
        </div>

        {/* Admin content */}
        <AdminTable />

        {/* Back link */}
        <div className="text-center mt-8">
          <a
            href="/"
            className="text-picnic-pink-dark hover:text-picnic-red transition-colors text-sm font-medium"
          >
            ← Voltar ao convite
          </a>
        </div>
      </div>
    </main>
  )
}
