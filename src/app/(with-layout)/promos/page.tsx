import React from 'react'
import Link from 'next/link'
import { PromoCard } from '@/components/widgets/PromoCard'
import Breadcrumb from '@/components/shared/Breadcrumb'
import { salesAPI } from '@/services/sales'

const PromosPage: React.FC = async () => {
  const promos = (await salesAPI.getAllSales()).results
  return (
    <div className="w-full mt-40 mb-16 mx-4 md:mx-20">
      <Breadcrumb />
      <div className="flex items-center mt-10">
        <h1 className="text-5xl mb-4">Акции</h1>
        <span className="text-grey text-3xl ml-3">{promos.length}</span>
      </div>
      <div className="grid grid-cols-2 gap-8">
        {promos.map((promo) => (
          <Link key={promo.id} href={`/promos/${promo.id}/`}>
            <PromoCard promo={promo} />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default PromosPage
