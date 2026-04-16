import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, num_people, status } = body

    if (!name || !num_people || !status) {
      return NextResponse.json({ error: 'Campos obrigatorios faltando' }, { status: 400 })
    }

    if (!['confirmed', 'declined'].includes(status)) {
      return NextResponse.json({ error: 'Status invalido' }, { status: 400 })
    }

    if (num_people < 1 || num_people > 50) {
      return NextResponse.json({ error: 'Numero de pessoas invalido' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('rsvps')
      .insert({ name: name.trim(), num_people, status })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
