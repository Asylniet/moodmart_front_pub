'use client'
import React from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link';

const StepSideBarGift: React.FC = () => {
    const router = useRouter();
    const pathname = usePathname();

    const steps = [
        { step: 1, label: 'дизайн', path: '/gift' },
        { step: 2, label: 'номинал', path: '/gift/nominal' },
        { step: 3, label: 'кому', path: '/gift/recipient' },
        { step: 4, label: 'время', path: '/gift/time' },
        { step: 5, label: 'оплата', path: '/gift/payment' }
    ];

    return (
        <div className="w-1/5 lg:p-4">
            <ul className="space-y-4 text-gray-400">
                {steps.map(({ step, label, path }) => (
                    <Link href={path} className={`cursor-pointer flex items-center space-x-2 ${pathname === path ? 'font-bold text-black' : ''}`} key={step}>
                            {pathname === path ? (
                                <svg width="4" height="40" viewBox="0 0 4 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="4" height="40" rx="2" fill="#0B0B0B"/>
                                </svg>
                            ) : (
                                <svg width="4" height="40" viewBox="0 0 4 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="4" height="40" rx="2" fill="#E0E0E0"/>
                                </svg>
                            )}
                            <span>{step}. {label}</span>
                    </Link>
                ))}
            </ul>
        </div>
    )
}

export default StepSideBarGift
