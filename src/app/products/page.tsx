import { getProducts, getCategories } from '@/lib/api-client'
import { ProductCard } from '@/components/Products/ProductCard'
import { CategoryFilter } from '@/components/Products/CategoryFilter'
import { PriceRangeFilter } from '@/components/Products/PriceRangeFilter'
import { SearchBar } from '@/components/Products/SearchBar'

export default async function ProductsPage() {
  const products = await getProducts()
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary mb-8">Naše produkty</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1 space-y-6">
          <SearchBar />
          <CategoryFilter categories={categories} />
          <PriceRangeFilter />
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Žádné produkty nenalezeny</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}