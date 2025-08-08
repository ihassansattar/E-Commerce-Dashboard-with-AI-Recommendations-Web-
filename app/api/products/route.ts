import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabaseClient'

export const getProducts = async (type?: string) => {
  const supabase = await createClient()

  let query = supabase.from('products').select('*')

  if (type) {
    query = query.eq('type', type)
  }

  const { data: products, error } = await query.order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return products
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const products = await getProducts(type as string)
    return NextResponse.json(products)
  } catch (error) { 
    console.log(error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}