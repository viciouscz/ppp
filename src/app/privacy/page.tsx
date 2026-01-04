import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function PrivacyPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary text-center mb-4">Ochrana osobních údajů</h1>

      <Card>
        <CardHeader>
          <CardTitle>1. Úvod</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Společnost PMTISK, se sídlem Banskobystrická 37b, 621 00 Brno-Řečkovice, IČ: 12345678 (dále jen "Správce") si velmi váží vašeho soukromí a chrání vaše osobní údaje v souladu s platnými právními předpisy, zejména Nařízením Evropského parlamentu a Rady (EU) 2016/679 o ochraně fyzických osob v souvislosti se zpracováním osobních údajů (dále jen "GDPR").
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Jaké osobní údaje zpracováváme</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Správce zpracovává následující osobní údaje:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Jméno a příjmení</li>
            <li>Kontaktní údaje (email, telefon)</li>
            <li>Doručovací adresa</li>
            <li>IP adresa a informace o prohlížeči</li>
            <li>Historie objednávek</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Účel zpracování osobních údajů</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Osobní údaje jsou zpracovávány za následujícími účely:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Zpracování a vyřízení objednávek</li>
            <li>Komunikace se zákazníky</li>
            <li>Marketingové účely (s vaším souhlasem)</li>
            <li>Zlepšování našich služeb</li>
            <li>Plnění právních povinností</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>4. Právní základ zpracování</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Zpracování osobních údajů probíhá na základě:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Plnění smlouvy (objednávky)</li>
            <li>Plnění právních povinností</li>
            <li>Oprávněný zájem Správce</li>
            <li>Vašeho souhlasu (pro marketingové účely)</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>5. Doba uchování osobních údajů</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Osobní údaje jsou uchovávány po dobu nezbytnou pro splnění účelu zpracování, maximálně však po dobu 10 let od poslední objednávky nebo komunikace.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>6. Vaše práva</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Máte následující práva v souvislosti se zpracováním vašich osobních údajů:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Právo na přístup k osobním údajům</li>
            <li>Právo na opravu nepřesných údajů</li>
            <li>Právo na výmaz osobních údajů</li>
            <li>Právo na omezení zpracování</li>
            <li>Právo vznést námitku proti zpracování</li>
            <li>Právo na přenositelnost údajů</li>
            <li>Právo odvolat souhlas se zpracováním</li>
          </ul>
          <p className="text-muted-foreground mt-4">
            Tato práva můžete uplatnit kontaktováním Správce na emailu info@pmtisk.cz nebo písemně na adrese Správce.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7. Zabezpečení osobních údajů</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Správce přijímá vhodná technická a organizační opatření k ochraně osobních údajů před neoprávněným přístupem, ztrátou nebo zničením.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>8. Předávání osobních údajů</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Osobní údaje mohou být předávány následujícím subjektům:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Dopravcům (Zásilkovna, PPL) pro doručení objednávek</li>
            <li>Platebním branám (Stripe) pro zpracování plateb</li>
            <li>Účetním a daňovým poradcům</li>
            <li>Státním orgánům v případě právní povinnosti</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>9. Závěrečná ustanovení</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Tyto zásady ochrany osobních údajů nabývají účinnosti dnem 1. 1. 2023. Správce si vyhrazuje právo tyto zásady měnit nebo doplňovat. Aktuální verze je vždy zveřejněna na webových stránkách Správce.
          </p>
        </CardContent>
      </Card>

      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Společnost PMTISK, Banskobystrická 37b, 621 00 Brno-Řečkovice, IČ: 12345678
        </p>
        <p className="text-muted-foreground mt-2">
          Kontakt pro ochranu osobních údajů: info@pmtisk.cz
        </p>
      </div>
    </div>
  )
}