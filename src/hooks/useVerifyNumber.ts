import { useMutation } from '@tanstack/react-query'
import { authAPI } from '@/services/auth'
import { VerifyParams, VerifyResponse } from '@/core/type/auth.type'

type UseVerifyNumberOptions = {
  onSuccess?: (data: VerifyResponse, variables: VerifyParams) => void
  onError?: (data: VerifyResponse, variables: VerifyParams) => void
}

export const useVerifyNumber = (options?: UseVerifyNumberOptions) => {
  return useMutation({
    mutationKey: ['verifyNumber'],
    mutationFn: authAPI.verify_sms,
    onSuccess: options?.onSuccess,
    onError: options?.onError,
  })
}
