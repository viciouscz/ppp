import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { CheckCircle2, Truck, CreditCard, Calendar, MapPin } from 'lucide-react'

export default function OrderConfirmationPage({ params }: { params: { orderId: string } }) {
  // In a real app, you would fetch the actual order data using the orderId
  // For this demo, we'll use mock data
  const order = {
    id: params.orderId,
    orderNumber: `PMT-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`,
    status: 'pending',
    paymentStatus: 'paid',
    items: [
      { name: 'Fotografie A4', quantity: 10, price: 48 },
      { name: 'Vizitky oboustranné', quantity: 50, price: 4.84 },
    ],
    subtotal: 48 * 10 + 4.84 * 50,
    shippingCost: 0,
    total: 48 * 10 + 4.84 * 50,
    shippingMethod: 'personal-pickup',
    shippingAddress: {
      street: 'Banskobystrická 37b',
      postalCode: '621 00',
      city: 'Brno-Řečkovice',
      country: 'CZ'
    },
    customer: {
      name: 'Jan Novák',
      email: 'jan.novak@example.com',
      phone: '+420 728 150 015'
    },
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center py-8">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-2">Děkujeme za Vaši objednávku!</h1>
        <p className="text-muted-foreground">Vaše objednávka byla úspěšně přijata</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Objednávka #{order.orderNumber}</CardTitle>
            <CardDescription>Stav: {getStatusLabel(order.status)}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Zákazník</h3>
              <p>{order.customer.name}</p>
              <p>{order.customer.email}</p>
              <p>{order.customer.phone}</p>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">Doručení</h3>
              {order.shippingMethod === 'personal-pickup' ? (
                <p>Osobní odběr: Banskobystrická 37b, 621 00 Brno-Řečkovice</p>
              ) : (
                <div>
                  <p>{order.shippingAddress.street}</p>
                  <p>{order.shippingAddress.postalCode} {order.shippingAddress.city}</p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">Platba</h3>
              <p>Stav: {getPaymentStatusLabel(order.paymentStatus)}</p>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">Předpokládané dodání</h3>
              <p>{new Date(order.estimatedDelivery).toLocaleDateString('cs-CZ', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</p>
            </div>
          </CardContent>
        </Card>

        {/* Order Details */}
        <Card>
          <CardHeader>
            <CardTitle>Shrnutí objednávky</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.quantity} ks × {item.price.toFixed(2)} Kč</p>
                  </div>
                  <p className="font-semibold">{(item.quantity * item.price).toFixed(2)} Kč</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm pt-4 border-t">
              <div className="flex justify-between">
                <span>Celkem za zboží:</span>
                <span className="font-semibold">{order.subtotal.toFixed(2)} Kč</span>
              </div>
              <div className="flex justify-between">
                <span>Doprava:</span>
                <span className="font-semibold">
                  {order.shippingCost === 0 ? 'ZDARMA' : `${order.shippingCost.toFixed(2)} Kč`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-lg text-primary pt-2 border-t">
                <span>Celkem k úhradě:</span>
                <span>{order.total.toFixed(2)} Kč</span>
              </div>
            </div>

            <Button size="lg" className="w-full btn-hover" asChild>
              <Link href="/account/orders">Zobrazit všechny objednávky</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Order Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Stav objednávky</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <OrderStatusStep
              icon={<CheckCircle2 className="h-5 w-5" />}
              title="Objednávka přijata"
              description="Vaše objednávka byla úspěšně přijata"
              date={order.createdAt}
              completed={true}
            />

            <OrderStatusStep
              icon={<CreditCard className="h-5 w-5" />}
              title="Platba zpracována"
              description="Platba byla úspěšně zpracována"
              date={order.createdAt}
              completed={order.paymentStatus === 'paid'}
            />

            <OrderStatusStep
              icon={<Truck className="h-5 w-5" />}
              title="Příprava k expedici"
              description="Vaše objednávka je připravována k expedici"
              date={order.estimatedDelivery}
              completed={order.status === 'preparing' || order.status === 'printed' || order.status === 'packed' || order.status === 'shipped' || order.status === 'delivered'}
            />

            <OrderStatusStep
              icon={<Calendar className="h-5 w-5" />}
              title="Předpokládané dodání"
              description="Vaše objednávka by měla být doručena do tohoto data"
              date={order.estimatedDelivery}
              completed={order.status === 'delivered'}
            />
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>Co dál?</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Potvrzení emailem</h3>
            <p className="text-sm text-muted-foreground">
              Potvrzení objednávky bylo odesláno na váš email {order.customer.email}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Osobní odběr</h3>
            <p className="text-sm text-muted-foreground">
              {order.shippingMethod === 'personal-pickup' ? 'Vaše objednávka bude připravena k osobnímu odběru na adrese Banskobystrická 37b, Brno' : 'Vaše objednávka bude doručena na uvedenou adresu'}
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-full flex items-center justify-center">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Sledování objednávky</h3>
            <p className="text-sm text-muted-foreground">
              Stav objednávky můžete sledovat ve svém účtu
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button variant="outline" asChild>
          <Link href="/">Pokračovat v nákupu</Link>
        </Button>
      </div>
    </div>
  )
}

function OrderStatusStep({ icon, title, description, date, completed }: {
  icon: React.ReactNode
  title: string
  description: string
  date: string
  completed: boolean
}) {
  return (
    <div className="flex items-start gap-4">
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${completed ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
        {icon}
      </div>
      <div>
        <h4 className={`font-medium ${completed ? 'text-primary' : 'text-muted-foreground'}`}>{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
        <p className="text-xs text-muted-foreground mt-1">
          {new Date(date).toLocaleDateString('cs-CZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>
    </div>
  )
}

function getStatusLabel(status: string): string {
  const statusMap: Record<string, string> = {
    'pending': 'Čeká na zpracování',
    'paid': 'Zaplaceno',
    'preparing': 'Připravujeme',
    'printed': 'Vytisknuto',
    'packed': 'Zabaleno',
    'shipped': 'Odesláno',
    'delivered': 'Doručeno',
    'cancelled': 'Zrušeno'
  }
  return statusMap[status] || status
}

function getPaymentStatusLabel(status: string): string {
  const statusMap: Record<string, string> = {
    'pending': 'Čeká na platbu',
    'paid': 'Zaplaceno',
    'failed': 'Platba selhala',
    'refunded': 'Vráceno'
  }
  return statusMap[status] || status
}