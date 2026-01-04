import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { FileText, Package, Users, ShoppingCart, BarChart2, Settings } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
        <Button variant="outline" asChild>
          <Link href="/">Zpět na e-shop</Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<ShoppingCart className="h-6 w-6 text-primary" />}
          title="Nové objednávky"
          value="12"
          change="+3 od včera"
          href="/admin/orders"
        />
        <StatCard
          icon={<Package className="h-6 w-6 text-primary" />}
          title="Produkty"
          value="48"
          change="+2 tento týden"
          href="/admin/products"
        />
        <StatCard
          icon={<Users className="h-6 w-6 text-primary" />}
          title="Zákazníci"
          value="128"
          change="+5 tento měsíc"
          href="/admin/customers"
        />
        <StatCard
          icon={<BarChart2 className="h-6 w-6 text-primary" />}
          title="Tržby"
          value="48 250 Kč"
          change="+12% tento měsíc"
          href="/admin/reports"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <QuickActionCard
          icon={<Package className="h-8 w-8 text-primary" />}
          title="Přidat produkt"
          description="Vytvořte nový produkt do katalogu"
          href="/admin/products/new"
        />
        <QuickActionCard
          icon={<FileText className="h-8 w-8 text-primary" />}
          title="Zpracovat objednávky"
          description="Zobrazit a zpracovat nové objednávky"
          href="/admin/orders"
        />
        <QuickActionCard
          icon={<Settings className="h-8 w-8 text-primary" />}
          title="Nastavení"
          description="Upravit nastavení e-shopu"
          href="/admin/settings"
        />
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Nedávné objednávky</CardTitle>
            <CardDescription>Posledních 5 objednávek</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/orders">Všechny objednávky</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 font-semibold">Číslo objednávky</th>
                  <th className="text-left p-2 font-semibold">Zákazník</th>
                  <th className="text-left p-2 font-semibold">Datum</th>
                  <th className="text-left p-2 font-semibold">Celkem</th>
                  <th className="text-left p-2 font-semibold">Stav</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="p-2">
                      <Link href={`/admin/orders/${order.id}`} className="text-primary hover:underline">
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="p-2">{order.customer}</td>
                    <td className="p-2">{order.date}</td>
                    <td className="p-2 font-semibold">{order.total}</td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Low Stock Products */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Produkty s nízkým skladovým stavem</CardTitle>
            <CardDescription>Produkty, které brzy dojdou</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/products">Všechny produkty</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {lowStockProducts.map((product) => (
              <div key={product.id} className="border rounded-lg p-3">
                <h4 className="font-semibold mb-1">{product.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">Skladem: {product.stock}</p>
                <Button size="sm" className="w-full" asChild>
                  <Link href={`/admin/products/${product.id}/edit`}>Upravit sklad</Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({ icon, title, value, change, href }: {
  icon: React.ReactNode
  title: string
  value: string
  change: string
  href: string
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            <p className={`text-xs mt-1 ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {change}
            </p>
          </div>
          <div className="bg-primary/10 p-3 rounded-lg">
            {icon}
          </div>
        </div>
        <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
          <Link href={href}>Zobrazit</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function QuickActionCard({ icon, title, description, href }: {
  icon: React.ReactNode
  title: string
  description: string
  href: string
}) {
  return (
    <Card>
      <CardContent className="p-6 text-center">
        <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <Button className="w-full" asChild>
          <Link href={href}>Přejít</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'pending': return 'bg-yellow-100 text-yellow-800'
    case 'paid': return 'bg-blue-100 text-blue-800'
    case 'preparing': return 'bg-orange-100 text-orange-800'
    case 'shipped': return 'bg-purple-100 text-purple-800'
    case 'delivered': return 'bg-green-100 text-green-800'
    case 'cancelled': return 'bg-red-100 text-red-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

// Mock data
const recentOrders = [
  {
    id: '1',
    orderNumber: 'PMT-2310-15-1234',
    customer: 'Jan Novák',
    date: '15. 10. 2023',
    total: '1 250 Kč',
    status: 'pending'
  },
  {
    id: '2',
    orderNumber: 'PMT-2310-14-5678',
    customer: 'Petra Svobodová',
    date: '14. 10. 2023',
    total: '890 Kč',
    status: 'paid'
  },
  {
    id: '3',
    orderNumber: 'PMT-2310-13-9012',
    customer: 'Tomáš Černý',
    date: '13. 10. 2023',
    total: '2 450 Kč',
    status: 'preparing'
  },
  {
    id: '4',
    orderNumber: 'PMT-2310-12-3456',
    customer: 'Lucie Novotná',
    date: '12. 10. 2023',
    total: '675 Kč',
    status: 'shipped'
  },
  {
    id: '5',
    orderNumber: 'PMT-2310-11-7890',
    customer: 'Martin Procházka',
    date: '11. 10. 2023',
    total: '1 820 Kč',
    status: 'delivered'
  }
]

const lowStockProducts = [
  { id: '1', name: 'Fotografie A4', stock: 3 },
  { id: '2', name: 'Vizitky oboustranné', stock: 5 },
  { id: '3', name: 'Leták A3', stock: 2 },
  { id: '4', name: 'Plakát A2', stock: 1 }
]