import {categoriesAPI} from '@/services/categories'
import Header from "./Header"

const HeaderWrapper = async () => {
    const categories = await categoriesAPI.getAllCategories()
    return (
        <Header categories={categories}/>
    )
}

export default HeaderWrapper