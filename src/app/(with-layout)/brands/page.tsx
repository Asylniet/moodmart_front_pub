import { tagsAPI } from '@/services/brand'
import { Suspense } from 'react'
import BrandsPage from './BrandsPage'

const BrandsPageServer = async () => {
  const brands = await tagsAPI.fetchAllBrands()

  return <BrandsPage brands={brands} />
}

export const revalidate = 3600

export default BrandsPageServer
