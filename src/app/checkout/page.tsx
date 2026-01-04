"use client"

import { useState } from 'react'
import { useCartStore } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { formatCurrency, validateCzechPhone, validateCzechPostalCode } from '@/lib/utils'
import { useToast } from '@/components/ui/use-toast'

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    phone: '',
    street: '',
    postalCode: '',
    city: '',
    shippingMethod: 'personal-pickup',
    notes: '',
    saveAddress: false,
  })
  const [errors, setErrors] = useState<any>({})

  const { items, getTotalPrice } = useCartStore()
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleShippingMethodChange = (value: string) => {
    setFormData(prev => ({ ...prev, shippingMethod: value }))
  }

  const validateStep = () => {
    const newErrors: any = {}

    if (step === 1) {
      if (!formData.email) newErrors.email = 'Email je povinný'
      if (!formData.name) newErrors.name = 'Jméno je povinné'
      if (!formData.phone || !validateCzechPhone(formData.phone)) {
        newErrors.phone = 'Zadejte platné české telefonní číslo'
      }
    }

    if (step === 2) {
      if (!formData.street) newErrors.street = 'Ulice je povinná'
      if (!formData.postalCode || !validateCzechPostalCode(formData.postalCode)) {
        newErrors.postalCode = 'Zadejte platné PSČ (např. 621 00)'
      }
      if (!formData.city) newErrors.city = 'Město je povinné'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    setStep(step - 1)
  }

  const handleSubmit = async () => {
    if (validateStep()) {
      // Here you would typically send the order to your backend
      // For now, we'll just show a success message and redirect
      toast({
        title: "Objednávka přijata",
        description: "Vaše objednávka byla úspěšně odeslána. Brzy vás budeme kontaktovat.",
        variant: "default"
      })

      // In a real app, you would redirect to order confirmation with order ID
      // For now, we'll just clear the cart and redirect to home
      useCartStore.getState().clearCart()
      window.location.href = '/order-confirmation/success'
    }
  }

  const totalPrice = getTotalPrice()
  const shippingCost = formData.shippingMethod === 'personal-pickup' ? 0 : (totalPrice > 1500 ? 0 : 69)
  const finalPrice = totalPrice + shippingCost

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-primary">Pokladna</h1>

      {/* Progress indicator */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
            1
          </div>
          <span className={`text-sm ${step >= 1 ? 'text-primary' : 'text-gray-500'}`}>Kontaktní údaje</span>
        </div>

        <div className="flex-1 h-0.5 mx-4 bg-gray-200">
          <div className={`h-full ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} style={{ width: step >= 2 ? '100%' : '0%' }}></div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
            2
          </div>
          <span className={`text-sm ${step >= 2 ? 'text-primary' : 'text-gray-500'}`}>Doručení</span>
        </div>

        <div className="flex-1 h-0.5 mx-4 bg-gray-200">
          <div className={`h-full ${step >= 3 ? 'bg-primary' : 'bg-gray-200'}`} style={{ width: step >= 3 ? '100%' : '0%' }}></div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
            3
          </div>
          <span className={`text-sm ${step >= 3 ? 'text-primary' : 'text-gray-500'}`}>Platba</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          {step === 1 && (
            <Step1
              formData={formData}
              errors={errors}
              onChange={handleInputChange}
            />
          )}

          {step === 2 && (
            <Step2
              formData={formData}
              errors={errors}
              onChange={handleInputChange}
              onShippingMethodChange={handleShippingMethodChange}
            />
          )}

          {step === 3 && (
            <Step3
              formData={formData}
              items={items}
              totalPrice={totalPrice}
              shippingCost={shippingCost}
              finalPrice={finalPrice}
            />
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <Button variant="outline" onClick={handlePrevious}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Zpět
              </Button>
            )}
            {step < 3 ? (
              <Button onClick={handleNext} className="btn-hover">
                Pokračovat
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="btn-hover">
                Dokončit objednávku
              </Button>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            items={items}
            totalPrice={totalPrice}
            shippingCost={shippingCost}
            finalPrice={finalPrice}
            shippingMethod={formData.shippingMethod}
          />
        </div>
      </div>
    </div>
  )
}

function Step1({ formData, errors, onChange }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Kontaktní údaje</CardTitle>
        <CardDescription>Zadejte své kontaktní informace</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={onChange}
            placeholder="vase@email.cz"
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Jméno a příjmení *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Jan Novák"
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Telefon *</Label>
          <Input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={onChange}
            placeholder="+420 728 150 015"
          />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>

        <div className="text-sm text-muted-foreground">
          <p>Máte už účet? <Link href="/auth/login" className="text-primary hover:underline">Přihlaste se</Link></p>
        </div>
      </CardContent>
    </Card>
  )
}

function Step2({ formData, errors, onChange, onShippingMethodChange }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Doručení</CardTitle>
        <CardDescription>Zadejte doručovací adresu</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="street">Ulice a číslo popisné *</Label>
          <Input
            id="street"
            name="street"
            value={formData.street}
            onChange={onChange}
            placeholder="Banskobystrická 37b"
          />
          {errors.street && <p className="text-sm text-destructive">{errors.street}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="postalCode">PSČ *</Label>
            <Input
              id="postalCode"
              name="postalCode"
              value={formData.postalCode}
              onChange={onChange}
              placeholder="621 00"
            />
            {errors.postalCode && <p className="text-sm text-destructive">{errors.postalCode}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">Město *</Label>
            <Input
              id="city"
              name="city"
              value={formData.city}
              onChange={onChange}
              placeholder="Brno"
            />
            {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Způsob doručení *</Label>
          <Select value={formData.shippingMethod} onValueChange={onShippingMethodChange}>
            <SelectTrigger>
              <SelectValue placeholder="Vyberte způsob doručení" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="personal-pickup">Osobní odběr (Brno, ZDARMA)</SelectItem>
              <SelectItem value="zasilkovna">Zásilkovna (69 Kč)</SelectItem>
              <SelectItem value="ppl">PPL (99 Kč, nad 1500 Kč ZDARMA)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="saveAddress"
            checked={formData.saveAddress}
            onCheckedChange={(checked) => onChange({ target: { name: 'saveAddress', value: checked } } as any)}
          />
          <Label htmlFor="saveAddress">Uložit adresu pro příští objednávky</Label>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Poznámka k objednávce (volitelné)</Label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={onChange}
            placeholder="Zde můžete uvést jakékoliv specifické požadavky"
            className="w-full p-2 border rounded-md min-h-[100px]"
          />
        </div>
      </CardContent>
    </Card>
  )
}

function Step3({ formData, items, totalPrice, shippingCost, finalPrice }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Platba</CardTitle>
        <CardDescription>Zvolte způsob platby</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          <div className="border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold">
                  S
                </div>
                <div>
                  <h3 className="font-semibold">Platební kartou (Stripe)</h3>
                  <p className="text-sm text-muted-foreground">Okamžitá platba kartou</p>
                </div>
              </div>
              <Checkbox id="stripe" defaultChecked />
            </div>
          </div>

          <div className="border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-500 rounded flex items-center justify-center text-white font-bold">
                  B
                </div>
                <div>
                  <h3 className="font-semibold">Bankovním převodem</h3>
                  <p className="text-sm text-muted-foreground">Platba na základě faktury</p>
                </div>
              </div>
              <Checkbox id="bank" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Doručovací údaje</h3>
          <p className="text-sm">{formData.name}</p>
          <p className="text-sm">{formData.email}</p>
          <p className="text-sm">{formData.phone}</p>
          <p className="text-sm">{formData.street}, {formData.postalCode} {formData.city}</p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Způsob doručení</h3>
          <p className="text-sm">
            {formData.shippingMethod === 'personal-pickup' && 'Osobní odběr (Brno)'}
            {formData.shippingMethod === 'zasilkovna' && 'Zásilkovna'}
            {formData.shippingMethod === 'ppl' && 'PPL'}
          </p>
        </div>

        {formData.notes && (
          <div className="space-y-2">
            <h3 className="font-semibold">Poznámka</h3>
            <p className="text-sm">{formData.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function OrderSummary({ items, totalPrice, shippingCost, finalPrice, shippingMethod }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shrnutí objednávky</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4 max-h-64 overflow-y-auto">
          {items.map((item: any) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                <img
                  src={item.product.images?.[0] || '/placeholder.svg?height=48&width=48'}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                  width={48}
                  height={48}
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.quantity} ks × {formatCurrency(item.product.price_base)}
                </p>
              </div>
              <p className="text-sm font-semibold">
                {formatCurrency(item.product.price_base * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2 text-sm pt-4 border-t">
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
          <div className="flex justify-between font-bold text-lg text-primary pt-2 border-t">
            <span>Celkem k úhradě:</span>
            <span>{formatCurrency(finalPrice)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}