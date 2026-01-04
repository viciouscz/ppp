import Link from 'next/link'
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-100 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">PMTISK</h3>
            <p className="text-sm text-muted-foreground">
              Profesionální tisk fotografií, obchodních materiálů a velkoformátový tisk v Brně
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Banskobystrická 37b, 621 00 Brno-Řečkovice</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Rychlé odkazy</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-primary">Domů</Link></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-primary">Produkty</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">O nás</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Kontakt</Link></li>
              <li><Link href="/account/orders" className="text-muted-foreground hover:text-primary">Moje objednávky</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Produkty</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products/fotografie" className="text-muted-foreground hover:text-primary">Fotografie</Link></li>
              <li><Link href="/products/bezný-tisk" className="text-muted-foreground hover:text-primary">Běžný tisk</Link></li>
              <li><Link href="/products/obchodní-materiály" className="text-muted-foreground hover:text-primary">Obchodní materiály</Link></li>
              <li><Link href="/products/velkoformátový-tisk" className="text-muted-foreground hover:text-primary">Velkoformátový tisk</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Kontakt</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+420728150015" className="text-muted-foreground hover:text-primary">
                  +420 728 15 00 15
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@pmtisk.cz" className="text-muted-foreground hover:text-primary">
                  info@pmtisk.cz
                </a>
              </div>
            </div>

            <h5 className="font-semibold text-primary mt-6 mb-3">Sledujte nás</h5>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} PMTISK. Všechna práva vyhrazena.</p>
          <div className="mt-2 flex justify-center gap-4">
            <Link href="/terms" className="hover:text-primary">Obchodní podmínky</Link>
            <Link href="/privacy" className="hover:text-primary">Ochrana osobních údajů</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}