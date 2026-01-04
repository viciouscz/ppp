import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Textarea } from '@/components/ui/Textarea'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function ContactPage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">Kontaktujte nás</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Máte otázky nebo potřebujete poradit? Neváhejte nás kontaktovat!
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle>Kontaktní formulář</CardTitle>
            <CardDescription>Napište nám a my se vám ozveme co nejdříve</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Jméno a příjmení *</Label>
                  <Input id="name" placeholder="Jan Novák" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="vase@email.cz" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefon</Label>
                <Input id="phone" type="tel" placeholder="+420 728 150 015" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Předmět *</Label>
                <Input id="subject" placeholder="Předmět zprávy" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Zpráva *</Label>
                <Textarea
                  id="message"
                  placeholder="Napište nám svou zprávu..."
                  rows={6}
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="privacy" className="h-4 w-4" required />
                <Label htmlFor="privacy" className="text-sm">
                  Souhlasím se zpracováním osobních údajů
                </Label>
              </div>

              <Button type="submit" size="lg" className="w-full btn-hover">
                Odeslat zprávu
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Kontaktní údaje</CardTitle>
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
              <CardTitle>Jak se k nám dostanete</CardTitle>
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
        </div>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Často kladené otázky</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FAQItem
              question="Jak dlouho trvá zpracování objednávky?"
              answer="Standardní objednávky zpracováváme do 24-48 hodin. Velkoformátové tiskoviny a speciální produkty mohou trvat déle (obvykle 3-5 pracovních dní)."
            />
            <FAQItem
              question="Můžu si objednávku vyzvednout osobně?"
              answer="Ano, osobní odběr je možný na naší adrese v Brně-Řečkovicích. Při objednávce vyberte možnost 'Osobní odběr' a my vás budeme informovat, až bude objednávka připravena."
            />
            <FAQItem
              question="Jaké platby přijímáte?"
              answer="Přijímáme platby kartou přes Stripe, bankovním převodem a v hotovosti při osobním odběru."
            />
            <FAQItem
              question="Poskytujete slevy pro větší objednávky?"
              answer="Ano, nabízíme množstevní slevy: 10% slevu od 11 ks, 15% od 51 ks a 20% od 101 ks. Slevy se automaticky počítají v košíku."
            />
            <FAQItem
              question="Můžu vidět vzorek před tiskem?"
              answer="Ano, u větších objednávek poskytujeme vzorky k schválení. Kontaktujte nás pro více informací."
            />
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  return (
    <div className="border rounded-lg p-4">
      <h3 className="font-semibold mb-2">{question}</h3>
      <p className="text-sm text-muted-foreground">{answer}</p>
    </div>
  )
}

function Textarea({ id, placeholder, rows, required }: { id: string, placeholder: string, rows: number, required: boolean }) {
  return (
    <textarea
      id={id}
      placeholder={placeholder}
      rows={rows}
      required={required}
      className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    />
  )
}