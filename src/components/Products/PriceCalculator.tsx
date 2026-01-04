"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { Product } from '@/types'
import { formatCurrency, calculateDiscount } from '@/lib/utils'
import { useCartStore } from '@/hooks/useCart'
import { useToast } from '@/components/ui/use-toast'

export function PriceCalculator({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [paperType, setPaperType] = useState(product.specifications.paper_types?.[0] || '')
  const [format, setFormat] = useState(product.specifications.formats?.[0] || '')
  const [grammage, setGrammage] = useState(product.specifications.grammage?.[0] || '')
  const [lamination, setLamination] = useState(false)
  const [doubleSided, setDoubleSided] = useState(false)
  const [price, setPrice] = useState(product.price_base)
  const [discount, setDiscount] = useState(0)
  const [totalPrice, setTotalPrice] = useState(product.price_base)
  const [shippingCost, setShippingCost] = useState(0)
  const [finalPrice, setFinalPrice] = useState(product.price_base)

  const { addItem } = useCartStore()
  const { toast } = useToast()

  useEffect(() => {
    // Calculate base price with options
    let calculatedPrice = product.price_base

    // Apply quantity discount
    const calculatedDiscount = calculateDiscount(product.price_base, quantity)
    calculatedPrice = calculatedDiscount

    // Add lamination cost
    if (lamination) {
      calculatedPrice += 50
    }

    // Add double-sided cost
    if (doubleSided) {
      calculatedPrice *= 1.5
    }

    // Calculate totals
    const calculatedTotal = calculatedPrice * quantity
    const calculatedShipping = calculatedTotal > 1500 ? 0 : 69
    const calculatedFinal = calculatedTotal + calculatedShipping

    setPrice(calculatedPrice)
    setDiscount(product.price_base - calculatedDiscount)
    setTotalPrice(calculatedTotal)
    setShippingCost(calculatedShipping)
    setFinalPrice(calculatedFinal)
  }, [product.price_base, quantity, lamination, doubleSided])

  const handleAddToCart = () => {
    addItem(product, quantity, {
      paperType,
      format,
      grammage,
      lamination,
      doubleSided
    })

    toast({
      title: "Přidáno do košíku",
      description: `${product.name} (${quantity} ks) bylo přidáno do košíku`,
      variant: "default"
    })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Paper Type */}
        {product.specifications.paper_types && product.specifications.paper_types.length > 0 && (
          <div className="space-y-2">
            <Label htmlFor="paper-type">Typ papíru</Label>
            <Select value={paperType} onValueChange={setPaperType}>
              <SelectTrigger id="paper-type">
                <SelectValue placeholder="Vyberte typ papíru" />
              </SelectTrigger>
              <SelectContent>
                {product.specifications.paper_types.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Format */}
        {product.specifications.formats && product.specifications.formats.length > 0 && (
          <div className="space-y-2">
            <Label htmlFor="format">Formát</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger id="format">
                <SelectValue placeholder="Vyberte formát" />
              </SelectTrigger>
              <SelectContent>
                {product.specifications.formats.map((f) => (
                  <SelectItem key={f} value={f}>{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Grammage */}
        {product.specifications.grammage && product.specifications.grammage.length > 0 && (
          <div className="space-y-2">
            <Label htmlFor="grammage">Gramáž</Label>
            <Select value={grammage} onValueChange={setGrammage}>
              <SelectTrigger id="grammage">
                <SelectValue placeholder="Vyberte gramáž" />
              </SelectTrigger>
              <SelectContent>
                {product.specifications.grammage.map((g) => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Quantity */}
        <div className="space-y-2">
          <Label htmlFor="quantity">Množství</Label>
          <Input
            id="quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          />
        </div>

        {/* Lamination */}
        {product.specifications.lamination && (
          <div className="flex items-center space-x-2">
            <Checkbox
              id="lamination"
              checked={lamination}
              onCheckedChange={(checked) => setLamination(checked as boolean)}
            />
            <Label htmlFor="lamination">Laminace (+50 Kč)</Label>
          </div>
        )}

        {/* Double-sided */}
        {product.specifications.double_sided && (
          <div className="flex items-center space-x-2">
            <Checkbox
              id="double-sided"
              checked={doubleSided}
              onCheckedChange={(checked) => setDoubleSided(checked as boolean)}
            />
            <Label htmlFor="double-sided">Oboustranný tisk (+50%)</Label>
          </div>
        )}
      </div>

      {/* Price Summary */}
      <div className="bg-gray-100 rounded-lg p-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Cena za kus:</span>
            <span className="font-semibold">{formatCurrency(price)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between">
              <span>Sleva (množstevní):</span>
              <span className="font-semibold text-green-600">-{formatCurrency(discount)}</span>
            </div>
          )}
          {lamination && (
            <div className="flex justify-between">
              <span>Laminace:</span>
              <span className="font-semibold">+50 Kč</span>
            </div>
          )}
          {doubleSided && (
            <div className="flex justify-between">
              <span>Oboustranný tisk:</span>
              <span className="font-semibold">+50%</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg pt-2 border-t">
            <span>Celkem za {quantity} ks:</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Doprava:</span>
            <span>{shippingCost === 0 ? 'ZDARMA' : formatCurrency(shippingCost)}</span>
          </div>
          <div className="flex justify-between font-bold text-xl text-primary pt-2 border-t">
            <span>Celkem k úhradě:</span>
            <span>{formatCurrency(finalPrice)}</span>
          </div>
        </div>
      </div>

      <Button
        size="lg"
        className="w-full btn-hover"
        onClick={handleAddToCart}
      >
        Přidat do košíku
      </Button>
    </div>
  )
}