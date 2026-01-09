import { Suspense } from 'react'
import { productsAPI } from '@/services/product'
import Loading from '@/app/(with-layout)/(require-login)/profile/details/[id]/loading'
import ProductIdPage from '@/app/(with-layout)/product/[productId]/productIdPage'

type ProductIdPageWrapperProps = {
  params: { productId: string }
}

export async function generateStaticParams() {
  const allProductIds: { productId: string }[] = []

  let page = 1
  let next: string | undefined = undefined

  do {
    const res = await productsAPI.getAllProducts({ page })
    next = res.next

    const ids = res.results.map((p) => ({ productId: String(p.id) }))
    allProductIds.push(...ids)

    page++
  } while (next)

  return allProductIds
}

const ProductIdPageWrapper = async ({ params }: ProductIdPageWrapperProps) => {
  const product = await productsAPI.findProductById(
    parseInt(params.productId, 10),
  )

  if (!product) {
    return <div>Product not found</div>
  }

  const similarProducts = await productsAPI.getAllProducts({
    category_ids: [product.category.id],
  })

  const brand = product.tags?.find((tag) => tag.is_brand)

  return (
    <Suspense fallback={<Loading />}>
      <ProductIdPage
        product={product}
        brand={brand}
        similarProducts={similarProducts.results}
      />
    </Suspense>
  )
}

export default ProductIdPageWrapper

export const revalidate = 300
