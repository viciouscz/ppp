"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Product } from '@/types'
import { formatCurrency } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="card-hover transition-all duration-300 h-full flex flex-col">
      <CardHeader className="p-0">
        <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
          <img
            src={product.images?.[0] || '/placeholder.svg?height=300&width=300'}
            alt={product.name}
            className="w-full h-full object-cover"
            width={300}
            height={300}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex flex-col flex-grow">
        <div className="flex-grow">
          <CardTitle className="text-lg mb-2 line-clamp-1">{product.name}</CardTitle>
          <CardDescription className="text-primary font-semibold mb-2">
            {formatCurrency(product.price_base)} / ks
          </CardDescription>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {product.short_description}
          </p>
        </div>
        <Button size="sm" className="w-full btn-hover" asChild>
          <Link href={`/products/${product.slug}`}>Více informací</Link>
        </Button>
      </CardContent>
    </Card>
  )
}