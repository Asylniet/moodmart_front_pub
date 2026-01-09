import HeroCarousel from '@/components/widgets/HeroCarousel'
import Carousel from '@/components/widgets/Carousel'
import { ProductCard } from '@/components/widgets/ProductCard'
import { StoriesComponent } from '@/components/widgets/StoriesComponent'
import { PromoCard } from '@/components/widgets/PromoCard'
import BrandSection from '@/components/widgets/BrandSection'
import Brands from '@/components/widgets/Brands'
import { salesAPI } from '@/services/sales'
import { productsAPI } from '@/services/product'
import { tagsAPI } from '@/services/brand'
import { wrapperAPI } from '@/services/slides'
import { storiesAPI } from '@/services/stories'
import Link from 'next/link'

export default async function Home() {
  const slides = await wrapperAPI.getWrapper()
  const promos = (await salesAPI.getAllSales()).results
  const brands = await tagsAPI.getAllBrands()
  const hits = await productsAPI.getHitProducts()
  const newProducts = await productsAPI.getNewProducts()
  const brandsSection = await tagsAPI.getDisplayedBrands()
  const brandsSectionIds = brandsSection.map((tag) => tag.id.toString())
  const brandProducts1 = (
    await productsAPI.getAllProducts({ tags_id: [brandsSectionIds[0]] })
  ).results
  const brandProducts2 = (
    await productsAPI.getAllProducts({ tags_id: [brandsSectionIds[1]] })
  ).results
  const circles = (await storiesAPI.getStories()).results

  return (
    <>
      <HeroCarousel
        slides={slides.filter((slide) => slide.is_active)}
        className="mt-16 mb-8 md:mb-14"
      />
      <StoriesComponent
        circles={circles.filter(
          (circle) => circle.fresh_contents && circle.fresh_contents.length > 0,
        )}
        className="mb-10 md:mb-16"
      />
      <div className="mx-4 md:mx-[80.5px] mb-16">
        <Carousel title="Новинки" slidesToShow={4} className="mb-16">
          {newProducts?.map((product) => (
            <div key={`new-carousel-${product.id}`} className="mr-2">
              <ProductCard
                product={product}
                type="horizontal"
                className="sm:gap-4 md:gap-6"
              />
            </div>
          ))}
        </Carousel>
        <Carousel title="Хиты" slidesToShow={4} className="mb-16">
          {hits?.map((product) => (
            <div key={`hits-carousel-${product.id}`}>
              <ProductCard product={product} type="horizontal" />
            </div>
          ))}
        </Carousel>
        {promos.length > 0 && (
          <Carousel title="Акции" slidesToShow={2} className="mb-16">
            {promos.map((promo) => (
              <Link
                key={`promo-carousel-${promo.id}`}
                href={`/promos/${promo.id}`}
              >
                <PromoCard promo={promo} />
              </Link>
            ))}
          </Carousel>
        )}
        {brandsSection[0] ? (
          <BrandSection
            brandId={brandsSectionIds[0]}
            brandName={brandsSection[0].name}
            poster={
              brandsSection[0].image
                ? brandsSection[0].image
                : ' /images/glossier.svg'
            }
            initialDirection="horizontal"
            products={brandProducts1.slice(0, 3)}
            className="mb-16"
          />
        ) : null}
        {brandsSection[1] ? (
          <BrandSection
            brandId={brandsSectionIds[1]}
            brandName={brandsSection[1].name}
            poster={
              brandsSection[1].image
                ? brandsSection[1].image
                : '/images/clinique.svg'
            }
            initialDirection="vertical"
            products={brandProducts2.slice(0, 3)}
            className="mb-10"
          />
        ) : null}
        <Brands brands={brands} />
      </div>
    </>
  )
}

export const revalidate = 3600
