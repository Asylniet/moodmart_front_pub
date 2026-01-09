'use client'

import React from 'react'
import CardRevealer from '@/components/widgets/CardRevealer'
import useOrderStore from '@/store/order'
import InputMask from 'react-input-mask'
import { useAuth } from '@/providers/AuthProvider'

const Recipient: React.FC = () => {
  const {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    phoneNumber,
    setPhoneNumber,
    email,
    setEmail,
  } = useOrderStore()
  const [isRecipientCardOpen, setIsRecipientCardOpen] = React.useState(true)

  const { user } = useAuth()

  React.useEffect(() => {
    if (!user) return

    setFirstName(user.first_name)
    setLastName(user.last_name)
    setPhoneNumber(user.phone_number)
  }, [user, setFirstName, setLastName, setPhoneNumber])

  return (
    <CardRevealer
      title="Получатель"
      step="2/3"
      isOpen={isRecipientCardOpen}
      onClose={() => setIsRecipientCardOpen(false)}
      onOpen={() => setIsRecipientCardOpen(true)}
    >
      <div className="mb-4">
        <label className="block" htmlFor="firstName">
          имя
        </label>
        <input
          type="text"
          id="firstName"
          placeholder="Ваше имя"
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block" htmlFor="lastName">
          фамилия
        </label>
        <input
          type="text"
          id="lastName"
          placeholder="Ваша фамилия"
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block" htmlFor="phoneNumber">
          номер телефона
        </label>
        <InputMask
          type="tel"
          id="phoneNumber"
          placeholder="+7 (700) 000 00 00"
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          mask={'+7 (999) 999-99-99'}
        />
      </div>
      {/*<div className="mb-4">*/}
      {/*  <label className="block" htmlFor="email">*/}
      {/*    email*/}
      {/*  </label>*/}
      {/*  <input*/}
      {/*    type="email"*/}
      {/*    id="email"*/}
      {/*    placeholder="Ваша почта"*/}
      {/*    className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"*/}
      {/*    value={email}*/}
      {/*    onChange={(e) => setEmail(e.target.value)}*/}
      {/*  />*/}
      {/*  <p className="text-xs text-gray-400">*/}
      {/*    ссылка на подарочную карту придёт в SMS*/}
      {/*  </p>*/}
      {/*</div>*/}
    </CardRevealer>
  )
}

export default Recipient
