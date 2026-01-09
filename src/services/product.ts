import { Product, ProductResponse } from '@/core/type/product.type'
import { axiosInstance } from './api'

type GetAllProductsOptions = {
  product_id?: number
  category_ids?: number[]
  is_new?: boolean
  is_hit?: boolean
  tags_id?: string[]
  name?: string
  cost_start?: number
  cost_end?: number
  page?: number
  sortby?: string
  in_stock?: boolean
  with_discount?: boolean
  query?: Record<string, string | number | boolean | (string | number)[]>
}

class ProductsAPI {
  private axios = axiosInstance('items', { prefix: 'api' })

  getAllProducts = async ({
    product_id,
    category_ids,
    is_new,
    is_hit,
    tags_id,
    name,
    cost_start,
    cost_end,
    page,
    sortby,
    in_stock,
    with_discount,
    query = {},
  }: GetAllProductsOptions): Promise<ProductResponse> => {
    const searchParams = new URLSearchParams()

    if (category_ids && category_ids.length > 0) {
      searchParams.append('category_id', category_ids.join(',').toString())
    }
    if (product_id) searchParams.append('product_id', product_id.toString())
    if (is_new) searchParams.append('is_new', is_new.toString())
    if (is_hit) searchParams.append('is_hit', is_hit.toString())
    if (tags_id && tags_id.length > 0) {
      searchParams.append('tags_id', tags_id.join(','))
    }
    if (name) searchParams.append('name', name)
    if (cost_start) searchParams.append('cost_start', cost_start.toString())
    if (cost_end) searchParams.append('cost_end', cost_end.toString())
    if (sortby) searchParams.append('sortby', sortby)
    if (page) searchParams.append('page', page.toString())
    if (in_stock) searchParams.append('in_stock', '1')
    if (with_discount) searchParams.append('with_discount', '1')

    Object.entries(query).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        searchParams.append(key, value.join(','))
      } else {
        searchParams.append(key, value.toString())
      }
    })

    const response = await this.axios.get<ProductResponse>(
      `/?${searchParams.toString()}`,
    )

    return response.data
  }

  findProductById = async (product_id: Product['id']) => {
    const response = await this.axios.get<Product>(`/${product_id}/`)
    return response.data
  }
  getHitProducts = async (): Promise<Product[]> => {
    const response = await this.axios.get<ProductResponse>('?is_hit=1')
    return response.data.results
  }
  getNewProducts = async (): Promise<Product[]> => {
    const response = await this.axios.get<ProductResponse>('?is_new=1')
    return response.data.results
  }
}

export const productsAPI = new ProductsAPI()
