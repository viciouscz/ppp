import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ArrowRight, Check, Leaf, Truck, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary mb-6">
            Profesionální tisk v Brně
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Fotografie, obchodní materiály a velkoformátový tisk s rychlým dodáním
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="btn-hover">
              <Link href="/products">Objednat tisk</Link>
            </Button>
            <Button size="lg" variant="outline" className="btn-hover">
              <Link href="/products/fotografie">Tisk fotografií</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-primary">Naše produkty</h2>
          <Button variant="outline" asChild>
            <Link href="/products">Všechny produkty</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50 rounded-lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Proč zvolit PMTISK?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nabízíme kvalitní tiskové služby s osobním přístupem a ekologickým zaměřením
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Shield className="h-8 w-8 text-primary" />}
            title="Kvalita"
            description="Používáme prémiové materiály a moderní tiskové technologie"
          />
          <FeatureCard
            icon={<Truck className="h-8 w-8 text-primary" />}
            title="Rychlost"
            description="Dodání do 24-48 hodin, osobní odběr v Brně"
          />
          <FeatureCard
            icon={<Leaf className="h-8 w-8 text-secondary" />}
            title="Ekologie"
            description="Tiskneme na recyklovaný papír, ekologické balení"
          />
          <FeatureCard
            icon={<Check className="h-8 w-8 text-primary" />}
            title="Záruka"
            description="100% spokojenost nebo vrátíme peníze"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12">
        <h2 className="text-2xl font-bold text-primary mb-8 text-center">Co říkají naši zákazníci</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-primary text-white rounded-lg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Přihlaste se k odběru novinek</h2>
          <p className="mb-6 max-w-md mx-auto">
            Získejte slevu 10% na první objednávku a informace o novinkách a akcích
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Váš email"
              className="flex-1 px-4 py-2 rounded-md text-gray-900"
            />
            <Button variant="secondary" className="btn-hover">
              Odběrat
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

// Mock data for featured products
const featuredProducts = [
  {
    id: '1',
    name: 'Fotografie A4',
    price: 48,
    description: 'Vysokokvalitní tisk fotografií na prémiový papír',
    image: '/placeholder.svg?height=200&width=200',
    category: 'Fotografie'
  },
  {
    id: '2',
    name: 'Vizitky oboustranné',
    price: 4.84,
    description: 'Profesionální vizitky s oboustranným tiskem',
    image: '/placeholder.svg?height=200&width=200',
    category: 'Obchodní materiály'
  },
  {
    id: '3',
    name: 'Leták A4',
    price: 5.50,
    description: 'Barevný tisk letáků formátu A4',
    image: '/placeholder.svg?height=200&width=200',
    category: 'Běžný tisk'
  },
  {
    id: '4',
    name: 'Plakát A2',
    price: 199,
    description: 'Velkoformátový tisk plakátů',
    image: '/placeholder.svg?height=200&width=200',
    category: 'Velkoformátový tisk'
  }
]

function ProductCard({ product }: { product: any }) {
  return (
    <Card className="card-hover transition-all duration-300">
      <CardHeader>
        <div className="aspect-square bg-gray-100 rounded-md mb-4 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            width={200}
            height={200}
          />
        </div>
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <CardDescription className="text-primary font-semibold">
          {new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK' }).format(product.price)} / ks
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>
        <Button size="sm" className="w-full btn-hover" asChild>
          <Link href={`/products/${product.id}`}>Více informací</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="text-center">
      <CardContent className="pt-6">
        <div className="flex justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

function TestimonialCard({ testimonial }: { testimonial: any }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center mb-4">
          <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold mr-3">
            {testimonial.name.charAt(0)}
          </div>
          <div>
            <h4 className="font-semibold">{testimonial.name}</h4>
            <p className="text-sm text-muted-foreground">{testimonial.company}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground italic">
          "{testimonial.quote}"
        </p>
      </CardContent>
    </Card>
  )
}

// Mock testimonials
const testimonials = [
  {
    name: 'Jan Novák',
    company: 'Foto Studio Brno',
    quote: 'Skvělé kvalita tisku a rychlé dodání. Doporučuji všem fotografům!'
  },
  {
    name: 'Petra Svobodová',
    company: 'Marketingová agentura',
    quote: 'Profesionální přístup a vynikající ceny za vizitky a letáky.'
  },
  {
    name: 'Tomáš Černý',
    company: 'E-shop owner',
    quote: 'Rychlé a spolehlivé. Používáme je pro všechny naše tiskové potřeby.'
  }
]