import { ReviewResponse } from "@/core/type/product.type";
import { reviewsAPI } from "@/services/review";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"


export const useAddReview = () =>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: reviewsAPI.addReview,
        onSuccess: () =>{
            queryClient.invalidateQueries({ queryKey: ['reviews'] })
        }
    })
}

export const useGetReviewById = (id: number) => {
    return useQuery<ReviewResponse, Error>({
      queryKey: ['reviews', id],
      queryFn: () => reviewsAPI.getReviewsById(id),
      enabled: !!id, // Выполнять запрос только если id не null или undefined
    });
  };