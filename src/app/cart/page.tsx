"use client"

import { useCartStore } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Trash2 } from 'lucide-react'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'

export default function ShoppingCartPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore()

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity > 0) {
      updateQuantity(itemId, newQuantity)
    }
  }

  const handleRemoveItem = (itemId: string) => {
    removeItem(itemId)
  }

  const handleClearCart = () => {
    clearCart()
  }

  const totalPrice = getTotalPrice()
  const shippingCost = totalPrice > 1500 ? 0 : 69
  const finalPrice = totalPrice + shippingCost

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-primary">Nákupní košík</h1>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-4">Váš košík je prázdný</h2>
          <Button asChild>
            <Link href="/products">Pokračovat v nákupu</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemoveItem}
              />
            ))}

            <div className="flex justify-end">
              <Button variant="outline" onClick={handleClearCart}>
                Vyprázdnit košík
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Shrnutí objednávky</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Celkem za zboží:</span>
                    <span className="font-semibold">{formatCurrency(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Doprava:</span>
                    <span className="font-semibold">
                      {shippingCost === 0 ? 'ZDARMA' : formatCurrency(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <span>Celkem k úhradě:</span>
                    <span>{formatCurrency(finalPrice)}</span>
                  </div>
                </div>

                <Button size="lg" className="w-full btn-hover" asChild>
                  <Link href="/checkout">Pokračovat k pokladně</Link>
                </Button>

                <Button variant="outline" className="w-full" asChild>
                  <Link href="/products">Pokračovat v nákupu</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

function CartItem({ item, onQuantityChange, onRemove }: {
  item: any
  onQuantityChange: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
            <img
              src={item.product.images?.[0] || '/placeholder.svg?height=80&width=80'}
              alt={item.product.name}
              className="w-full h-full object-cover"
              width={80}
              height={80}
            />
          </div>

          <div className="flex-1">
            <h3 className="font-semibold line-clamp-1">{item.product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {item.selectedOptions.paperType} • {item.selectedOptions.format}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => onQuantityChange(item.id, parseInt(e.target.value) || 1)}
                className="w-16 h-8"
              />
              <span className="text-sm text-muted-foreground">
                {formatCurrency(item.product.price_base * item.quantity)}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-destructive"
            onClick={() => onRemove(item.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}