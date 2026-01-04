import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] text-center space-y-6">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
        <Search className="h-12 w-12 text-primary" />
      </div>
      <h1 className="text-4xl font-bold text-primary">404</h1>
      <h2 className="text-2xl font-semibold text-muted-foreground">Stránka nenalezena</h2>
      <p className="text-muted-foreground max-w-md">
        Omlouváme se, ale stránka, kterou hledáte, neexistuje nebo byla přesunuta.
      </p>
      <div className="flex gap-4">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4 mr-2" />
            Domů
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/products">
            <Search className="h-4 w-4 mr-2" />
            Prozkoumat produkty
          </Link>
        </Button>
      </div>
    </div>
  )
}