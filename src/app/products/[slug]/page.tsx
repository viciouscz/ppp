import { getProductBySlug } from '@/lib/api-client'
import { PriceCalculator } from '@/components/Products/PriceCalculator'
import { ProductGallery } from '@/components/Products/ProductGallery'
import { ProductInfo } from '@/components/Products/ProductInfo'
import { RelatedProducts } from '@/components/Products/RelatedProducts'
import { ReviewsSection } from '@/components/Products/ReviewsSection'

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug)

  if (!product) {
    return <div className="text-center py-12">Produkt nebyl nalezen</div>
  }

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary mb-4">Kalkulace ceny</h2>
        <PriceCalculator product={product} />
      </div>

      <ProductInfo product={product} />

      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-primary mb-4">Popis produktu</h2>
        <div className="prose max-w-none text-muted-foreground">
          {product.description}
        </div>
      </div>

      <RelatedProducts categoryId={product.category_id} currentProductId={product.id} />
      <ReviewsSection productId={product.id} />
    </div>
  )
}