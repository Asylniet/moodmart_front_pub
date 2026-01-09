'use client'
import Image from 'next/image'
import logo from '../../../public/moodmart-primary.svg'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PrevArrowIcon } from '../shared/icons/prevArrowIcon'
import { CloseIcon } from '../shared/icons/closeIcon'

export default function OrderHeader() {
    const router = useRouter()
    const isTransparent = useState(true)

    return (
        <header
            className={`w-full fixed top-0 left-0 pt-4 pb-4 px-20 z-50 transition duration-300 ease-in-out ${isTransparent ? 'bg-transparent' : 'bg-white'
                }`}
        >
            <div className="flex justify-between items-center">
                <div className='flex gap-3 cursor-pointer' onClick={() => {router.back()}}>
                    <PrevArrowIcon color='black' />
                    <p>назад в корзину</p>
                </div>
                <Image
                    src={logo}
                    alt="MoodMart Logo"
                    width={100}
                    height={53}
                    onClick={() => {
                        router.push('/')
                    }}
                    className="cursor-pointer"
                />
                <div>
                    <CloseIcon color='black' />
                </div>
            </div>
        </header>
    )
}
