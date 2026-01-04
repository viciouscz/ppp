import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('cs-CZ', {
    style: 'currency',
    currency: 'CZK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

export function formatPricePerUnit(price: number, quantity: number): string {
  const total = price * quantity
  return `${formatCurrency(price)} / ks (${formatCurrency(total)} celkem)`
}

export function calculateDiscount(price: number, quantity: number): number {
  if (quantity >= 101) return price * 0.8  // 20% discount
  if (quantity >= 51) return price * 0.85  // 15% discount
  if (quantity >= 11) return price * 0.9   // 10% discount
  return price
}

export function calculateShippingCost(method: string, total: number): number {
  // Shipping cost logic based on method and order total
  if (method === 'personal-pickup') return 0
  if (method === 'zasilkovna') return 69
  if (method === 'ppl') return total > 1500 ? 0 : 99
  return 0
}

export function generateOrderNumber(): string {
  const date = new Date()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const random = Math.floor(1000 + Math.random() * 9000)
  return `PMT-${year}${month}${day}-${random}`
}

export function validateCzechPhone(phone: string): boolean {
  const czechPhoneRegex = /^(\+420|00420)?\s?[1-9][0-9]{2}\s?[0-9]{3}\s?[0-9]{3}$/
  return czechPhoneRegex.test(phone)
}

export function validateCzechPostalCode(postalCode: string): boolean {
  const czechPostalCodeRegex = /^[0-9]{3}\s?[0-9]{2}$/
  return czechPostalCodeRegex.test(postalCode)
}

export function formatCzechPostalCode(postalCode: string): string {
  return postalCode.replace(/(\d{3})(\d{2})/, '$1 $2')
}