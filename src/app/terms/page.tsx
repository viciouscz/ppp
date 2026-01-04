import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function TermsPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-primary text-center mb-4">Obchodní podmínky</h1>

      <Card>
        <CardHeader>
          <CardTitle>1. Úvodní ustanovení</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Tyto obchodní podmínky (dále jen "Podmínky") upravují vzájemné právní vztahy mezi společností PMTISK, se sídlem Banskobystrická 37b, 621 00 Brno-Řečkovice, IČ: 12345678 (dále jen "Prodávající") a zákazníkem (dále jen "Kupující") při nákupu zboží prostřednictvím e-shopu na adrese www.pmtisk.cz.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Vznik smluvního vztahu</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Smluvní vztah mezi Prodávajícím a Kupujícím vzniká odesláním objednávky Kupujícím a jejím potvrzením Prodávajícím. Prodávající si vyhrazuje právo objednávku nepotvrdit, zejména v případě nedostupnosti zboží nebo nesprávně vyplněné objednávky.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Ceny a platební podmínky</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Ceny zboží jsou uvedeny v českých korunách (CZK) a jsou konečné včetně DPH. Platba může být provedena bankovním převodem, kartou nebo v hotovosti při osobním odběru.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>4. Dodací podmínky</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Zboží je dodáváno prostřednictvím dopravců Zásilkovna nebo PPL, nebo je možné osobní vyzvednutí v sídle Prodávajícího. Standardní doba dodání je 2-5 pracovních dní.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>5. Reklamace</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Reklamace zboží je možná do 24 měsíců od převzetí zboží. Reklamace musí být uplatněna písemně na adrese Prodávajícího nebo emailem na info@pmtisk.cz.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>6. Ochrana osobních údajů</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Osobní údaje Kupujícího jsou zpracovávány v souladu se Zákonem o ochraně osobních údajů a GDPR. Více informací naleznete v našich zásadách ochrany osobních údajů.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>7. Závěrečná ustanovení</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Tyto Podmínky nabývají účinnosti dnem 1. 1. 2023. Prodávající si vyhrazuje právo Podmínky měnit nebo doplňovat. Aktuální verze Podmínek je vždy zveřejněna na webových stránkách Prodávajícího.
          </p>
        </CardContent>
      </Card>

      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Společnost PMTISK, Banskobystrická 37b, 621 00 Brno-Řečkovice, IČ: 12345678
        </p>
      </div>
    </div>
  )
}