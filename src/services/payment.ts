import { Payment } from "@/core/type/payment";
import { axiosInstance } from "./api";

class PaymentAPI {
  private axios = axiosInstance('payment_details', {
    endWithSlash: true,
  })

  getPaymentInfo = async (order_id: number) => {
    const response = await this.axios.get<Payment>(`/${order_id}/`)

    return response.data
  }
}

export const paymentAPI = new PaymentAPI()