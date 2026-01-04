export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image_url?: string
  created_at: string
}

export interface Product {
  id: string
  category_id: string
  name: string
  slug: string
  description?: string
  short_description?: string
  price_base: number
  specifications: {
    paper_types?: string[]
    formats?: string[]
    grammage?: string[]
    lamination?: boolean
    double_sided?: boolean
  }
  images: string[]
  meta_title?: string
  meta_description?: string
  meta_keywords?: string
  sku?: string
  stock: number
  seo_h1?: string
  created_at: string
  updated_at: string
  categories?: Category
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedOptions: {
    paperType?: string
    format?: string
    grammage?: string
    lamination?: boolean
    doubleSided?: boolean
  }
}

export interface ShippingMethod {
  id: string
  name: string
  price: number
  description: string
  estimatedDelivery: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price_per_unit: number
  options: any
  created_at: string
}

export interface Order {
  id: string
  order_number: string
  user_id?: string
  customer_email: string
  customer_name: string
  customer_phone?: string
  items: any[]
  subtotal: number
  tax: number
  shipping_cost: number
  total: number
  status: 'pending' | 'paid' | 'preparing' | 'printed' | 'packed' | 'shipped' | 'delivered' | 'cancelled'
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
  shipping_method?: string
  shipping_address: {
    street: string
    postal_code: string
    city: string
    country: string
  }
  tracking_number?: string
  notes?: string
  created_at: string
  updated_at: string
}

export interface User {
  id: string
  email: string
  name?: string
  phone?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface UserAddress {
  id: string
  user_id: string
  street_address: string
  postal_code: string
  city: string
  country: string
  is_default: boolean
  created_at: string
}

export interface PriceCalculation {
  basePrice: number
  quantity: number
  discount: number
  discountPercentage: number
  subtotal: number
  laminationCost: number
  doubleSidedCost: number
  total: number
  pricePerUnit: number
}

export interface CheckoutFormData {
  email: string
  name: string
  phone: string
  street: string
  postalCode: string
  city: string
  shippingMethod: string
  notes?: string
  saveAddress?: boolean
}