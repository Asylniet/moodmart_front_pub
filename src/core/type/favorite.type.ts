import { InfinitList } from "./generic.type"
import { Product } from "./product.type"

export type Favorite = {
    id: number,
    item: Product
}

export type FavoriteResponse = InfinitList<Favorite>