'use client'
import { LogoSvg } from '../shared/LogoSvg'
import React, { useState, ChangeEvent } from 'react'
import { InstIcon } from '../shared/icons/instIcon'
import { YouTubeIcon } from '../shared/icons/youtubeIcon'
import { useRouter } from 'next/navigation'
import SupportBlock from '../shared/SupportBlock'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import AlertModal from './AlertModal'
import InputMask from 'react-input-mask'
import validatePhoneNumber from '@/utils/validatePhoneNumber'
import { TelegramIcon } from '@/components/shared/icons/telegramIcon'
import { TikTokIcon } from '@/components/shared/icons/tiktokIcon'
import { WhatsAppIcon } from '@/components/shared/icons/whatsappIcon'

const Footer: React.FC = () => {
  const router = useRouter()
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isValid, setIsValid] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState('')
  const [isNumberSent, setIsNumberSent] = useState(false)

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setIsValid(validatePhoneNumber(value))
    setPhoneNumber(value)
    setIsNumberSent(false)
  }

  const handleSubscribeClick = () => {
    if (isValid && phoneNumber) {
      if (isNumberSent) {
        setModalMessage('номер уже отправлен')
      } else {
        setModalMessage('номер отправлен успешно')
        setIsNumberSent(true)
      }
      setIsModalOpen(true)
    }
  }

  const thisYear = new Date().getFullYear()

  return (
    <footer className="bg-black mt-auto pb-12">
      <div className="max-w-screen-4xl mx-auto py-8 px-6 sm:py-10 sm:px-8 md:px-12 lg:px-20">
        <div className="grid gap-6 md:gap-8 xl:grid-cols-3 xl:gap-16">
          <div className="grid">
            <LogoSvg
              color="var(--white)"
              className="cursor-pointer"
              onClick={() => {
                router.push('/')
              }}
            />
            <SupportBlock className="mt-6 sm:mt-10" />
          </div>
          <div className="grid grid-cols-2 gap-6 md:gap-8 lg:gap-16">
            <div className="flex flex-col text-sm md:text-base lg:text-18px">
              <p className="text-white mb-4 md:mb-5 text-base md:text-lg lg:text-20px font-bold">
                о нас
              </p>
              <Link href={'/conf'} className="mb-2 a-white text-grey">
                политика конфиденциальности
              </Link>
              <Link href={'/offer'} className="mb-2 a-white text-grey">
                публичная оферта
              </Link>
              <Link href={''} className="a-white text-grey">
                вакансии
              </Link>
            </div>
            <div className="flex flex-col mb-5 text-sm md:text-base lg:text-18px">
              <p className="text-white mb-4 md:mb-5 text-base md:text-lg lg:text-20px font-bold">
                клиентам
              </p>
              <Link href={'/delivery'} className="mb-2 a-white text-grey">
                доставка
              </Link>
              <Link href={'/branches'} className="mb-2 a-white text-grey">
                магазины и контакты
              </Link>
              <Link href={'/paymentInfo'} className="mb-2 a-white text-grey">
                возврат товара
              </Link>
              <Link href={'/skin-diagnostics'} className="a-white text-grey">
                диагностика кожи
              </Link>
            </div>
          </div>
          <div className="text-md md:text-base lg:text-18px text-grey flex items-start">
            <div className="block">
              <InputMask
                type="tel"
                value={phoneNumber}
                onChange={handlePhoneNumberChange}
                className={`w-full md:w-[15rem] 2xl:w-[17.4375rem] bg-transparent border-b outline-none text-grey pb-2 pt-1 md:pb-2.5 md:pt-2.5 focus:text-white ${isValid ? 'border-grey' : 'border-red-500'}`}
                placeholder="номер телефона"
                mask="+7 (999) 999-99-99"
              />
            </div>
            <Button
              variant="outline"
              className="ml-2 md:ml-4 text-grey border border-grey px-3 py-2 md:px-4 md:py-3.5 hover:text-white hover:border-current transition duration-200 ease-in-out"
              onClick={handleSubscribeClick}
            >
              подписаться
            </Button>
          </div>
        </div>
        <div className="flex items-center justify-center mt-16 md:mt-24 lg:mt-32 gap-2">
          <hr className="w-full h-[0.05rem] bg-grey border-0 mr-4 md:mr-6 lg:mr-10" />
          <Link
            href={
              'https://www.instagram.com/moodmart.kz?igsh=MXRyY2FnbHViNnA5MA=='
            }
            target="_blank"
            rel="noreferrer noopener"
          >
            <Button
              variant="outline"
              className="border border-grey rounded-full p-1.5 md:p-2 hover:border-white cursor-pointer transition duration-200 ease-in-out"
            >
              <InstIcon color="white" />
            </Button>
          </Link>
          <Link
            href={'https://youtube.com/@moodmart?si=rd-FgyiErfFl_Pew'}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Button
              variant="outline"
              className="border border-grey rounded-full p-1.5 md:p-[0.46rem] hover:border-white cursor-pointer transition duration-200 ease-in-out"
            >
              <YouTubeIcon color="white" />
            </Button>
          </Link>
          <Link
            href={
              'https://wa.me/77078635362?text=Здравствуйте! Пишу с сайта moodmart.kz'
            }
            target="_blank"
            rel="noreferrer noopener"
          >
            <Button
              variant="outline"
              className="border border-grey rounded-full p-1.5 md:p-[0.46rem] hover:border-white cursor-pointer transition duration-200 ease-in-out"
            >
              <WhatsAppIcon
                className="relative left-px"
                size={19}
                color="white"
              />
            </Button>
          </Link>
          <Link
            href={'https://t.me/moodmarttg'}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Button
              variant="outline"
              className="border border-grey rounded-full p-1.5 md:p-[0.46rem]  hover:border-white cursor-pointer transition duration-200 ease-in-out"
            >
              <TelegramIcon color="white" className="w-5" />
            </Button>
          </Link>
          <Link
            href={'https://www.tiktok.com/@moodmart.kz'}
            target="_blank"
            rel="noreferrer noopener"
          >
            <Button
              variant="outline"
              className="border border-grey rounded-full p-1.5 md:p-[0.46rem] hover:border-white cursor-pointer transition duration-200 ease-in-out"
            >
              <TikTokIcon color="white" />
            </Button>
          </Link>
          <hr className="w-full h-[0.05rem] bg-grey border-0 ml-4 md:ml-6 lg:ml-10" />
        </div>
        <div className="mt-6 md:mt-8 lg:mt-12 text-xs md:text-sm lg:text-16px font-regular text-grey flex justify-center text-center">
          Copyright {thisYear} © MoodMart. Все права защищены. Разработка
          интернет-магазинов ShareX
        </div>
      </div>
      <AlertModal
        message={modalMessage}
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </footer>
  )
}

export default Footer
