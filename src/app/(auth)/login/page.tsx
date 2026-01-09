'use client'
import React, { useState, ChangeEvent } from 'react'
import validatePhoneNumber from '@/utils/validatePhoneNumber'
import InputMask from 'react-input-mask'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import { useSendSms } from '@/hooks/useSendSms'
import { useRouter } from 'next/navigation'

const LoginPage: React.FC = () => {
  const [inputError, setInputError] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isValid, setIsValid] = useState(true)
  const router = useRouter()
  const { mutate, status, error } = useSendSms({
    onSuccess: (data) => {
      const { uid, phone_number } = data
      router.push(`/confirm?p=${phone_number}&uid=${uid}`)
    },
  })

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const isValid = validatePhoneNumber(value)
    setIsValid(isValid)
    setPhoneNumber(value)
    if (value !== '+7 (___) ___-__-__' && !isValid) {
      setInputError('Неверный номер телефона')
    } else {
      setInputError('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isValid && phoneNumber) {
      mutate({ phone_number: phoneNumber })
    }
  }

  return (
    <form
      className="flex flex-col justify-center items-center h-screen mx-auto w-[90%] max-w-[364px]"
      onSubmit={handleSubmit}
    >
      <p className="text-3xl mb-8 font-medium">Войти или зарегистрироваться</p>
      <InputMask
        type="tel"
        value={phoneNumber}
        onChange={handlePhoneNumberChange}
        className={`text-lg leading-[18px] w-full bg-transparent border-b pb-3 mb-4 pt-2.5 focus:text-black ${!error ? 'border-grey' : 'border-red-500'}`}
        placeholder="+7(___)___-__-__"
        mask="+7 (999) 999-99-99"
      />
      <p className="mb-4 text-red-500 text-[14px] w-fit self-start h-4">
        {error?.message ? error.message : inputError}
      </p>
      <Button
        disabled={!isValid || !phoneNumber.length}
        type="submit"
        className="w-full justify-center mb-4"
        isLoading={status === 'pending'}
      >
        Получить код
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

export default LoginPage
