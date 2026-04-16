import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('status', { ascending: true })
      .order('name', { ascending: true })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Build CSV with semicolon separator (better for Brazilian Excel)
    const header = 'Nome;Numero de Pessoas;Status;Data de Confirmacao'
    const rows = (data || []).map((r) => {
      const statusLabel = r.status === 'confirmed' ? 'Confirmado' : 'Recusado'
      const date = new Date(r.created_at).toLocaleDateString('pt-BR')
      const safeName = r.name.includes(';') ? `"${r.name}"` : r.name
      return `${safeName};${r.num_people};${statusLabel};${date}`
    })
    const csv = [header, ...rows].join('\n')

    // BOM for Excel UTF-8 compatibility with accented characters
    const bom = '\uFEFF'

    return new Response(bom + csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition':
          'attachment; filename="convidados-marina-4anos.csv"',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
