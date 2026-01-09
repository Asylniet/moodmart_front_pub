import { Review, ReviewConfirmForm, ReviewResponse } from "@/core/type/product.type";
import { axiosInstance } from "./api";


class ReviewsAPI {
    private axios = axiosInstance('reviews', { withJWT: true, prefix: 'api' })
    addReview = async(review : ReviewConfirmForm): Promise<Review> =>{
        const response = await this.axios.post<Review>('/', review)
        return response.data

    }
    getReviewsById = async(itemId: number): Promise<ReviewResponse> =>{
        const  response = await this.axios.get<ReviewResponse>(`/${itemId}`)
        
        return response.data
    }
}

export const reviewsAPI = new ReviewsAPI()