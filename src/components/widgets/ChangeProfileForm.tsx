import InputMask from 'react-input-mask'
import Button from '@/components/shared/Button'
import React, { ChangeEvent, useState } from 'react'
import { useUpdateUser } from '@/hooks/useUpdateUser'
import validatePhoneNumber from '@/utils/validatePhoneNumber'
import { cleanPhoneNumber } from '@/utils/cleanPhoneNumber'
import { User } from '@/core/type/user.type'

type ChangeProfileFormProps = {
  user: User
}

const ChangeProfileForm: React.FC<ChangeProfileFormProps> = ({ user }) => {
  const { mutate: updateUser, status } = useUpdateUser()

  const [firstName, setFirstName] = useState(user.first_name)
  const [lastName, setLastName] = useState(user.last_name)
  const [phoneNumber, setPhoneNumber] = useState(user.phone_number)
  const [email, setEmail] = useState(user.email)
  const [isValid, setIsValid] = useState(true)

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setIsValid(validatePhoneNumber(value))
    setPhoneNumber(value)
  }

  const handleNameChange = (
    setName: React.Dispatch<React.SetStateAction<string>>,
    name: string,
  ) => {
    const _name = name.trim().replaceAll(/\s+/g, '').replaceAll(/[0-9]/g, '')
    setName(_name)
  }

  const handleSubmit = async () => {
    updateUser({
      first_name: firstName,
      last_name: lastName,
      phone_number: cleanPhoneNumber(phoneNumber!),
      email: email,
    })
  }

  return (
    <form className="space-y-6 max-w-lg mx-auto md:mx-0">
      <div>
        <label className="block text-sm mt-4 mb-2" htmlFor="firstName">
          Имя
        </label>
        <input
          type="text"
          id="firstName"
          value={firstName}
          placeholder="Имя"
          onChange={(e) => handleNameChange(setFirstName, e.target.value)}
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm mt-4 mb-2" htmlFor="lastName">
          Фамилия
        </label>
        <input
          type="text"
          id="lastName"
          value={lastName}
          placeholder="Фамилия"
          onChange={(e) => handleNameChange(setLastName, e.target.value)}
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm mt-4 mb-2" htmlFor="phoneNumber">
          Номер телефона
        </label>
        <InputMask
          type="tel"
          id="phoneNumber"
          placeholder="+7(___)___-__-__"
          mask="+7 (999) 999-99-99"
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm mt-4 mb-2" htmlFor="email">
          Email
        </label>
        <input
          type="text"
          id="email"
          value={email}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
        />
      </div>

      <Button
        disabled={
          !isValid ||
          !phoneNumber?.length ||
          (!firstName?.length && !lastName?.length)
        }
        isLoading={status === 'pending'}
        className="w-full mb-4 justify-center"
        onClick={handleSubmit}
      >
        Сохранить
      </Button>
    </form>
  )
}

export default ChangeProfileForm
