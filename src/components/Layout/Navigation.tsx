"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingCart, User, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { useCartStore } from '@/hooks/useCart'

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const { items } = useCartStore()

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0)

  const navLinks = [
    { href: '/', label: 'Domů' },
    { href: '/products', label: 'Produkty' },
    { href: '/about', label: 'O nás' },
    { href: '/contact', label: 'Kontakt' },
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="PMTISK Logo" className="h-8 w-auto" />
          <span className="text-sm text-muted-foreground hidden sm:inline">Profesionální tisk</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <Link href="/account" className="text-muted-foreground hover:text-primary">
            <User className="h-5 w-5" />
          </Link>
          <Link href="/cart" className="relative text-muted-foreground hover:text-primary">
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-muted-foreground hover:text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary py-2',
                    pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/account"
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Můj účet
              </Link>
              <Link
                href="/cart"
                className="text-sm font-medium text-muted-foreground hover:text-primary py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Košík ({cartItemCount})
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}