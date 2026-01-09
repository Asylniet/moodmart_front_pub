'use client'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import validatePhoneNumber from '@/utils/validatePhoneNumber'
import Button from '@/components/shared/Button'
import OtpInput from 'react-otp-input'
import { WhatsAppIcon } from '@/components/shared/icons/whatsappIcon'
import { useCountdown } from '@/hooks/useCountdown'
import { PenIcon } from '@/components/shared/icons/penIcon'
import { useSendSms } from '@/hooks/useSendSms'
import { useVerifyNumber } from '@/hooks/useVerifyNumber'
import { saveTokens } from '@/utils/tokens'

const CODE_LENGTH = 4
const WAIT_TIME = 60
const MAX_RETRIES_BEFORE_SUGGESTION = 3

type ConfirmPageProps = {
  phoneNumber: string
  uid: string
}

const ConfirmPage: React.FC<ConfirmPageProps> = ({ phoneNumber, uid }) => {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)

  const {
    mutate: sendSms,
    error: sendSmsError,
    status: sendSmsStatus,
  } = useSendSms({
    onSuccess: (data) => {
      startOver()
      setRetries((prev) => prev + 1)
      router.replace(`/confirm?p=${data.phone_number}&uid=${data.uid}`)
    },
  })

  const {
    mutate: verifyNumber,
    error: verifyNumberError,
    status: verifyNumberStatus,
  } = useVerifyNumber({
    onSuccess: (data) => {
      const { token, action } = data
      saveTokens(token)
      if (action === 'register') {
        router.push('/profile?tab=profile')
      } else {
        router.push('/')
      }
    },
  })

  const [retries, setRetries] = useState(1)
  const [otp, setOtp] = useState('')
  const { seconds, isEnded, startOver } = useCountdown({
    initialTime: WAIT_TIME,
  })

  const handleCodeChange = (otp: string) => {
    setOtp(otp)
  }

  useEffect(() => {
    if (otp.length === CODE_LENGTH) {
      formRef?.current?.requestSubmit()
    }
  }, [otp])

  if (!phoneNumber || !validatePhoneNumber(phoneNumber)) {
    router.push('/login')
  }

  const handleResend = () => {
    sendSms({
      phone_number: phoneNumber,
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    verifyNumber({
      uid,
      code: parseInt(otp),
    })
  }

  return (
    <form
      ref={formRef}
      className="flex flex-col justify-center items-center h-screen mx-auto w-[90%] max-w-[364px]"
      onSubmit={handleSubmit}
    >
      <p className="text-3xl mb-4 self-start font-medium">Потвердите номер</p>
      <p className="self-start text-16px mb-4 flex items-center gap-1">
        Код был отправлен на{' '}
        <WhatsAppIcon color={'green'} size={20} className="ml-2" /> WhatsApp
      </p>
      <div className="self-start flex items-center gap-2 mb-4 text-xl">
        <p>{phoneNumber}</p>
        <Link href="/login">
          <Button
            size="icon"
            variant="ghost"
            className="justify-center rounded"
            type="button"
          >
            <PenIcon color={'black'} size={18} />
          </Button>
        </Link>
      </div>
      <OtpInput
        value={otp}
        onChange={handleCodeChange}
        numInputs={4}
        shouldAutoFocus
        inputType="number"
        containerStyle="w-full gap-4 mb-4"
        renderInput={({ className, ...props }) => (
          <input
            className="border-transparent focus:border-black border min-w-10 h-10 border-b-black"
            {...props}
          />
        )}
      />
      <div className="text-black self-start text-[16px] mb-4 min-h-12 w-full">
        Не получили код?
        <div className="flex flex-col w-full gap-4">
          {retries > MAX_RETRIES_BEFORE_SUGGESTION && (
            <div>
              <div> Кажется у вас проблемы, попробуйте изменить номер</div>
              <Link href="/login">
                <Button size="small" variant="outline" className="mt-2">
                  Изменить номер
                </Button>
              </Link>
            </div>
          )}
          {isEnded ? (
            <div className="w-full">
              <Button
                isLoading={sendSmsStatus === 'pending'}
                variant="link"
                onClick={handleResend}
              >
                Отправить код еще раз
              </Button>
              {sendSmsError && (
                <p className="text-red-500 text-xs mt-2 min-h-4">
                  {sendSmsError.message}
                </p>
              )}
            </div>
          ) : (
            <div suppressHydrationWarning>
              {' '}
              Запросить еще через {seconds} секунд
            </div>
          )}
        </div>
      </div>
      {verifyNumberError && (
        <p className="text-red-500 my-2 min-h-4">Неверный код</p>
      )}
      <Button
        disabled={otp.length !== CODE_LENGTH}
        className="w-full justify-center mb-4"
        type="submit"
        isLoading={verifyNumberStatus === 'pending'}
      >
        Потвердите номер
      </Button>
      <p className="text-[#666666] text-center text-[14px] w-full">
        Нажимая на кнопку «Получить код», я соглашаюсь с политикой обработки{' '}
        <Link className="underline" href="#policy">
          персональных данных
        </Link>
      </p>
    </form>
  )
}

export default ConfirmPage
