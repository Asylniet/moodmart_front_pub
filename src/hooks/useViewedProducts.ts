import { Product } from '@/core/type/product.type'
import { productsAPI } from '@/services/product'
import { useEffect, useState } from 'react'

export const useViewedProducts = (): Product[] => {
  const { findProductById } = productsAPI;
  const [viewedProducts, setViewedProducts] = useState<Product[]>([])

  useEffect(() => {
    const fetchViewedProducts = async () => {
      // Get the previously viewed product IDs from sessionStorage
      const viewedProductIds: string[] =
        typeof sessionStorage !== 'undefined'
          ? JSON.parse(sessionStorage.getItem('viewedProducts') || '[]')
          : []

      // Retrieve product information using findProductById
      const products: Product[] = []

      for (const id of viewedProductIds) {
        const product = await findProductById(parseInt(id))
        if (product) {
          products.push(product)
        }
      }

      setViewedProducts(products)
    }

    fetchViewedProducts()
  }, [findProductById])

  return viewedProducts
}
