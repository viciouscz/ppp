import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { MapPin, Phone, Mail, Clock, Leaf, Shield } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">O společnosti PMTISK</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Profesionální tiskové služby v Brně s osobním přístupem a ekologickým zaměřením
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Kdo jsme</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              PMTISK je moderní tiskárna v Brně-Řečkovicích, která se specializuje na profesionální tisk fotografií, obchodních materiálů a velkoformátový tisk. Naším cílem je poskytovat kvalitní tiskové služby s osobním přístupem a rychlým dodáním.
            </p>
            <p className="text-muted-foreground">
              S více než 10 lety zkušeností v oboru nabízíme špičkové tiskové technologie, prémiové materiály a ekologicky šetrné postupy. Naše tiskárna je vybavena moderními stroji, které zajišťují precizní a kvalitní výstup.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Naše hodnoty</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-primary mt-1" />
              <div>
                <h3 className="font-semibold">Kvalita</h3>
                <p className="text-sm text-muted-foreground">Používáme pouze prémiové materiály a moderní technologie pro dokonalý výsledek.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary mt-1" />
              <div>
                <h3 className="font-semibold">Rychlost</h3>
                <p className="text-sm text-muted-foreground">Dodání do 24-48 hodin, osobní odběr v Brně.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Leaf className="h-5 w-5 text-secondary mt-1" />
              <div>
                <h3 className="font-semibold">Ekologie</h3>
                <p className="text-sm text-muted-foreground">Tiskneme na recyklovaný papír, používáme ekologické barvy a balení.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Naše služby</CardTitle>
            <CardDescription>Komplexní tiskové služby pro všechny vaše potřeby</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ServiceCard
                title="Tisk fotografií"
                description="Vysokokvalitní tisk fotografií různých formátů na prémiové papíry"
                features={["Formáty A4-A0", "Lesklý/matný papír", "Laminace", "Rychlé zpracování"]}
              />
              <ServiceCard
                title="Obchodní materiály"
                description="Profesionální tisk vizitek, letáků, brožur a dalších marketingových materiálů"
                features={["Vizitky oboustranné", "Letáky A5-A3", "Plakáty", "Samolepky"]}
              />
              <ServiceCard
                title="Velkoformátový tisk"
                description="Tisk plakátů, bannerů, roll-upů a dalších velkoformátových tiskovin"
                features={["Plakáty A2-A0", "Bannery", "Roll-upy", "Fólie na okna"]}
              />
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Kontakt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-semibold">Adresa</h3>
                <p className="text-sm text-muted-foreground">Banskobystrická 37b, 621 00 Brno-Řečkovice</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-semibold">Telefon</h3>
                <p className="text-sm text-muted-foreground">+420 728 15 00 15</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-muted-foreground">info@pmtisk.cz</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-semibold">Otevírací doba</h3>
                <p className="text-sm text-muted-foreground">Po-Pá: 8:00 - 17:00</p>
                <p className="text-sm text-muted-foreground">So: 9:00 - 12:00</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mapa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2694.5!2d16.61!3d49.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDnCsDEzJzA2LjAiTiAxNsKwMzYnNDUuMCJF!5e0!3m2!1scs!2scz!4v1234567890!5m2!1scs!2scz"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Proč zvolit PMTISK?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <FeatureCard
                icon={<Shield className="h-6 w-6 text-primary" />}
                title="Záruka kvality"
                description="100% spokojenost nebo vrátíme peníze"
              />
              <FeatureCard
                icon={<Clock className="h-6 w-6 text-primary" />}
                title="Rychlé dodání"
                description="Dodání do 24-48 hodin, osobní odběr v Brně"
              />
              <FeatureCard
                icon={<Leaf className="h-6 w-6 text-secondary" />}
                title="Ekologické"
                description="Recyklovaný papír a ekologické balení"
              />
              <FeatureCard
                icon={<Phone className="h-6 w-6 text-primary" />}
                title="Podpora"
                description="Osobní přístup a odborné poradenství"
              />
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function ServiceCard({ title, description, features }: { title: string, description: string, features: string[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-primary">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      <ul className="space-y-1 text-sm">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="text-center p-4">
      <div className="mx-auto mb-3 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}