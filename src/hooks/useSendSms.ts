import { useMutation } from '@tanstack/react-query'
import { authAPI } from '@/services/auth'
import { SendSmsParams, SendSmsResponse } from '@/core/type/auth.type'

type UseSendSmsOptions = {
  onSuccess?: (data: SendSmsResponse, variables: SendSmsParams) => void
}

export const useSendSms = (options?: UseSendSmsOptions) => {
  return useMutation({
    mutationKey: ['sendSms'],
    mutationFn: authAPI.send_sms,
    onSuccess: options?.onSuccess,
  })
}
