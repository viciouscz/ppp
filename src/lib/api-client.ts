import { supabase } from './supabase'

// Product API calls
export const getProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('stock', true)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export const getProductBySlug = async (slug: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('slug', slug)
    .single()

  if (error) throw error
  return data
}

export const getProductsByCategory = async (categorySlug: string) => {
  const { data, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('categories.slug', categorySlug)
    .eq('stock', true)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Category API calls
export const getCategories = async () => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true })

  if (error) throw error
  return data
}

// Order API calls
export const createOrder = async (orderData: any) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
    .single()

  if (error) throw error
  return data
}

export const getOrderById = async (orderId: string) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single()

  if (error) throw error
  return data
}

export const updateOrderStatus = async (orderId: string, status: string) => {
  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select()
    .single()

  if (error) throw error
  return data
}