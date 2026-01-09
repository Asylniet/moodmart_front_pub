'use client'
import { ChangeEvent, FC, useState, useEffect } from 'react'
import EZDrawer from 'react-modern-drawer'
import 'react-modern-drawer/dist/index.css'
import Button from '../shared/Button'
import { CloseIcon } from '../shared/icons/closeIcon'
import Link from 'next/link'
import styles from '@/app/ui/StockNotificationDrawer.module.css'

interface StockDrawerProps {
  isOpen: boolean
  toggleDrawer: () => void
}

const StockNotificationDrawer: FC<StockDrawerProps> = ({
  isOpen,
  toggleDrawer,
}) => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isValid, setIsValid] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Regular expressions to validate phone numbers
    const phoneRegex1 = /^\+7\d{10}$/ // +7xxxxxxxxxx
    const phoneRegex2 = /^87\d{9}$/ // 87xxxxxxxxx

    const isValid = phoneRegex1.test(value) || phoneRegex2.test(value)
    setIsValid(isValid)
    setPhoneNumber(value)
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 715)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])

  return (
    <>
      <EZDrawer
        open={isOpen}
        onClose={toggleDrawer}
        direction="right"
        className="stock-drawer"
        size={isMobile ? '100%' : 720}
      >
        <div
          className={`${isMobile ? 'mx-8' : 'mx-32'} ${isMobile ? 'my-16' : 'my-52'}`}
        >
          <div
            onClick={toggleDrawer}
            className="absolute top-0 right-0 mt-8 mr-8"
          >
            <CloseIcon size={24} color="black" />
          </div>
          <h2
            className={`font-bold text-[40px] ${isMobile ? styles.title : ''}`}
          >
            Узнать о поступлении
          </h2>
          <p
            className={`mt-6 text-20px text-grey font-medium ${isMobile ? styles.paragraph : ''}`}
          >
            Оставьте свой номер, и оповестим вас, когда продукт появится
          </p>
          <input
            type="tel"
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            placeholder="номер телефона"
            name="phone"
            id="phone"
            className="mt-[34px] py-4 text-18px placeholder-light_grey border-b-2 border-light_grey focus:border-black outline-none w-full"
          />
          {!isValid && (
            <p className="text-red-500 text-16px w-fit">
              Номер телефона неправильный
            </p>
          )}
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="myCheckbox"
              className="w-4 h-4 border border-black rounded-none"
            />
            <p className="mt-6 text-16px text-grey font-medium">
              Я ознакомился и согласен{' '}
              <Link href={''} className="text-primary">
                с политикой обработки персональных данных и пользовательским
                соглашением
              </Link>
            </p>
          </div>
          <div>
            <Button
              onClick={toggleDrawer}
              variant="primary"
              className="mt-6 w-full justify-center"
            >
              Оставить номер
            </Button>
          </div>
        </div>
      </EZDrawer>
    </>
  )
}

export default StockNotificationDrawer
