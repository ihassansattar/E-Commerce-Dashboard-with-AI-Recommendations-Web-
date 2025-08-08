import { createClient } from '@/lib/supabaseClient'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(_request: NextRequest, context: { params: { id: string } }) {
  const { id } = context.params

  try {
    const supabase = createClient()
    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(product)
  } catch (error) {
    console.log(error)
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 })
  }
}